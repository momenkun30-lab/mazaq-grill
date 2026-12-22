import type { MenuCategoryId, MenuItem } from '../data/restaurantData';

export type DeliveryMethod = 'delivery' | 'pickup';
export type PaymentMethod = 'cash' | 'bankak';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface OrderFormState {
  customerName: string;
  address: string;
  paymentMethod: PaymentMethod;
  notes: string;
}

export interface OrderValidationErrors {
  customerName?: string;
  address?: string;
}

export interface CartTotals {
  itemCount: number;
  subtotalSdg: number;
  deliveryFeeSdg: number;
  totalSdg: number;
}

/**
 * تنسيق المبلغ بالجنيه السوداني بأرقام واضحة ومفصولة
 */
export function formatNumber(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(amount)));
}

export function formatPriceSdg(amount: number, currency = 'ج.س'): string {
  return `${formatNumber(amount)} ${currency}`;
}

/**
 * تطبيع النص العربي لتسهيل البحث الحي (إزالة التشكيل وتوحيد الهمزات والألف المقصورة)
 */
export function normalizeArabicText(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');
}

/**
 * تصفية القائمة حسب التصنيف وكلمة البحث
 */
export function filterMenuItems(
  items: MenuItem[],
  activeCategory: MenuCategoryId,
  searchQuery: string
): MenuItem[] {
  const normalizedQuery = normalizeArabicText(searchQuery);

  return items.filter((item) => {
    const matchesCategory =
      activeCategory === 'all' || item.category === activeCategory;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchable = normalizeArabicText(
      `${item.name} ${item.description} ${item.categoryLabel}`
    );
    return searchable.includes(normalizedQuery);
  });
}

/**
 * إضافة صنف للسلة أو زيادة كميته
 */
export function addCartItem(cart: CartItem[], item: MenuItem): CartItem[] {
  const existingIndex = cart.findIndex((entry) => entry.item.id === item.id);
  if (existingIndex === -1) {
    return [...cart, { item, quantity: 1 }];
  }

  return cart.map((entry, idx) =>
    idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry
  );
}

/**
 * تحديث كمية صنف في السلة وإزالته عند الوصول إلى الصفر
 */
export function updateCartItemQuantity(
  cart: CartItem[],
  itemId: string,
  delta: number
): CartItem[] {
  return cart
    .map((entry) =>
      entry.item.id === itemId
        ? { ...entry, quantity: entry.quantity + delta }
        : entry
    )
    .filter((entry) => entry.quantity > 0);
}

/**
 * حذف صنف نهائياً من السلة
 */
export function removeCartItem(cart: CartItem[], itemId: string): CartItem[] {
  return cart.filter((entry) => entry.item.id !== itemId);
}

/**
 * حساب إجماليات السلة تلقائياً
 */
export function calculateCartTotals(
  cart: CartItem[],
  deliveryMethod: DeliveryMethod,
  deliveryFeeSdg: number
): CartTotals {
  const itemCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotalSdg = cart.reduce(
    (sum, entry) => sum + entry.item.priceSdg * entry.quantity,
    0
  );
  const appliedDeliveryFee =
    deliveryMethod === 'delivery' && itemCount > 0 ? deliveryFeeSdg : 0;

  return {
    itemCount,
    subtotalSdg,
    deliveryFeeSdg: appliedDeliveryFee,
    totalSdg: subtotalSdg + appliedDeliveryFee,
  };
}

/**
 * التحقق من صحة بيانات نموذج الطلب
 */
export function validateOrderForm(
  form: OrderFormState,
  deliveryMethod: DeliveryMethod
): OrderValidationErrors {
  const errors: OrderValidationErrors = {};

  if (!form.customerName.trim()) {
    errors.customerName = 'يرجى كتابة الاسم لإرسال الطلب.';
  }

  if (deliveryMethod === 'delivery' && !form.address.trim()) {
    errors.address = 'يرجى تحديد الحي أو العنوان داخل القضارف للتوصيل.';
  }

  return errors;
}

/**
 * إنشاء رسالة واتساب منظمة ومفصلة باللغة العربية
 */
export function buildWhatsAppMessage(params: {
  brandName: string;
  cart: CartItem[];
  deliveryMethod: DeliveryMethod;
  deliveryFeeSdg: number;
  form: OrderFormState;
  bankakNote: string;
  currency?: string;
}): string {
  const {
    brandName,
    cart,
    deliveryMethod,
    deliveryFeeSdg,
    form,
    bankakNote,
    currency = 'ج.س',
  } = params;

  const totals = calculateCartTotals(cart, deliveryMethod, deliveryFeeSdg);
  const deliveryLabel =
    deliveryMethod === 'delivery' ? 'توصيل داخل القضارف' : 'استلام من المطعم';
  const paymentLabel = form.paymentMethod === 'cash' ? 'كاش' : 'بنكك';

  const lines: string[] = [
    `مرحباً ${brandName}، أرغب في تقديم طلب جديد:`,
    '',
    `نوع الطلب: ${deliveryLabel}`,
    'الأصناف المطلوبة:',
  ];

  cart.forEach((entry, index) => {
    const lineTotal = entry.item.priceSdg * entry.quantity;
    lines.push(
      `${index + 1}. ${entry.item.name} × ${entry.quantity} = ${formatPriceSdg(lineTotal, currency)}`
    );
  });

  lines.push('');
  lines.push(`المجموع الفرعي: ${formatPriceSdg(totals.subtotalSdg, currency)}`);

  if (deliveryMethod === 'delivery') {
    lines.push(
      `رسوم التوصيل (تقديرية): ${formatPriceSdg(totals.deliveryFeeSdg, currency)}`
    );
  }

  lines.push(`الإجمالي المتوقع: ${formatPriceSdg(totals.totalSdg, currency)}`);
  lines.push('');
  lines.push(`الاسم: ${form.customerName.trim()}`);

  if (deliveryMethod === 'delivery') {
    lines.push(`الحي / العنوان: ${form.address.trim()}`);
  }

  lines.push(`طريقة الدفع: ${paymentLabel}`);
  if (form.paymentMethod === 'bankak') {
    lines.push(`بيانات بنكك: ${bankakNote}`);
  }

  if (form.notes.trim()) {
    lines.push(`ملاحظات: ${form.notes.trim()}`);
  }

  lines.push('');
  lines.push('يرجى تأكيد التوفر والسعر النهائي، وشكراً لكم.');

  return lines.join('\n');
}

/**
 * بناء رابط واتساب الكامل
 */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
