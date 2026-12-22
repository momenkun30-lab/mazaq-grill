import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addCartItem,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartTotals,
  filterMenuItems,
  formatPriceSdg,
  removeCartItem,
  updateCartItemQuantity,
  validateOrderForm,
} from './orderUtils';
import { MENU_ITEMS, RESTAURANT_CONFIG } from '../data/restaurantData';

test('formatPriceSdg formats SDG amounts cleanly', () => {
  assert.equal(formatPriceSdg(24000), '24,000 ج.س');
  assert.equal(formatPriceSdg(85000), '85,000 ج.س');
  assert.equal(formatPriceSdg(0), '0 ج.س');
});

test('filterMenuItems filters by category and Arabic search query', () => {
  const all = filterMenuItems(MENU_ITEMS, 'all', '');
  assert.equal(all.length, MENU_ITEMS.length);

  const mandi = filterMenuItems(MENU_ITEMS, 'mandi', '');
  assert.equal(mandi.length, 3);
  assert.ok(mandi.every((item) => item.category === 'mandi'));

  // Normalization check (alef variants)
  const lambSearch = filterMenuItems(MENU_ITEMS, 'all', 'لحم');
  assert.ok(lambSearch.some((item) => item.id === 'mandi-lamb-portion'));

  const riceSearch = filterMenuItems(MENU_ITEMS, 'mandi', 'ارز');
  assert.ok(riceSearch.some((item) => item.id === 'whole-grill-chicken-mandi'));

  // Matches both شيش طاووق title and مشاوي مشكلة مذاق description
  const grillSearch = filterMenuItems(MENU_ITEMS, 'grill', 'طاووق');
  assert.equal(grillSearch.length, 2);
  assert.ok(grillSearch.some((item) => item.id === 'charcoal-shish-tawook'));
  assert.ok(grillSearch.some((item) => item.id === 'mazaq-mixed-grill'));

  const noMatch = filterMenuItems(MENU_ITEMS, 'sides', 'كباب');
  assert.equal(noMatch.length, 0);
});

test('cart add, update, remove, and totals behave accurately', () => {
  const halfMandi = MENU_ITEMS[0]; // 24,000
  const mixedGrill = MENU_ITEMS[3]; // 28,000

  let cart = addCartItem([], halfMandi);
  cart = addCartItem(cart, mixedGrill);
  cart = updateCartItemQuantity(cart, halfMandi.id, 1);

  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 2);

  const deliveryTotals = calculateCartTotals(cart, 'delivery', 3000);
  assert.equal(deliveryTotals.itemCount, 3);
  assert.equal(deliveryTotals.subtotalSdg, 76000);
  assert.equal(deliveryTotals.deliveryFeeSdg, 3000);
  assert.equal(deliveryTotals.totalSdg, 79000);

  const pickupTotals = calculateCartTotals(cart, 'pickup', 3000);
  assert.equal(pickupTotals.deliveryFeeSdg, 0);
  assert.equal(pickupTotals.totalSdg, 76000);

  // Decrementing to 0 removes item
  cart = updateCartItemQuantity(cart, mixedGrill.id, -1);
  assert.equal(cart.length, 1);

  // Remove remaining item
  cart = removeCartItem(cart, halfMandi.id);
  assert.equal(cart.length, 0);

  const emptyTotals = calculateCartTotals(cart, 'delivery', 3000);
  assert.equal(emptyTotals.deliveryFeeSdg, 0);
  assert.equal(emptyTotals.totalSdg, 0);
});

test('validateOrderForm enforces name and delivery address', () => {
  const emptyDelivery = validateOrderForm(
    { customerName: '  ', address: '', paymentMethod: 'cash', notes: '' },
    'delivery'
  );
  assert.ok(emptyDelivery.customerName);
  assert.ok(emptyDelivery.address);

  const pickupWithoutAddress = validateOrderForm(
    { customerName: 'أحمد محمد', address: '', paymentMethod: 'cash', notes: '' },
    'pickup'
  );
  assert.equal(pickupWithoutAddress.customerName, undefined);
  assert.equal(pickupWithoutAddress.address, undefined);

  const validDelivery = validateOrderForm(
    {
      customerName: 'أحمد محمد',
      address: 'حي الأميرية الأم - مربع 4',
      paymentMethod: 'bankak',
      notes: 'زيادة دقوس',
    },
    'delivery'
  );
  assert.deepEqual(validDelivery, {});
});

test('buildWhatsAppMessage and URL produce properly formatted Arabic order link', () => {
  const halfMandi = MENU_ITEMS[0];
  const cart = addCartItem([], halfMandi);

  const message = buildWhatsAppMessage({
    brandName: RESTAURANT_CONFIG.brandNameAr,
    cart,
    deliveryMethod: 'delivery',
    deliveryFeeSdg: RESTAURANT_CONFIG.deliveryFeeSdg,
    form: {
      customerName: 'خالد عثمان',
      address: 'حي الأميرية الأم',
      paymentMethod: 'bankak',
      notes: 'بدون شطة',
    },
    bankakNote: RESTAURANT_CONFIG.bankakAccountPlaceholder,
  });

  assert.match(message, /شواية مذاق/);
  assert.match(message, /نص مندي دجاج × 1 = 24,000 ج\.س/);
  assert.match(message, /27,000 ج\.س/);
  assert.match(message, /توصيل داخل القضارف/);
  assert.match(message, /بنكك/);
  assert.match(message, /يُحدَّث برقم حساب المطعم الفعلي/);
  assert.match(message, /بدون شطة/);

  const url = buildWhatsAppUrl(RESTAURANT_CONFIG.whatsappPhone, message);
  assert.ok(url.startsWith('https://wa.me/249915179589?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), message);
});
