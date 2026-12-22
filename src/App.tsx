import { useEffect, useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  MENU_ITEMS,
  RESTAURANT_CONFIG,
  type MenuCategoryId,
  type MenuItem,
} from './data/restaurantData';
import {
  addCartItem,
  calculateCartTotals,
  filterMenuItems,
  formatPriceSdg,
  removeCartItem,
  updateCartItemQuantity,
  type CartItem,
  type DeliveryMethod,
  type OrderFormState,
} from './utils/orderUtils';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';

const CART_STORAGE_KEY = 'mazaq_grill_cart_v1';

function loadSavedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{ id: string; quantity: number }>;
    if (!Array.isArray(parsed)) return [];
    const itemById = new Map(MENU_ITEMS.map((item) => [item.id, item]));
    return parsed
      .map((entry) => {
        const found = itemById.get(entry.id);
        if (!found || typeof entry.quantity !== 'number' || entry.quantity < 1) {
          return null;
        }
        return { item: found, quantity: Math.floor(entry.quantity) };
      })
      .filter((entry): entry is CartItem => entry !== null);
  } catch {
    return [];
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>(() => loadSavedCart());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>('delivery');
  const [form, setForm] = useState<OrderFormState>({
    customerName: '',
    address: '',
    paymentMethod: 'cash',
    notes: '',
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist cart cleanly using item ids & quantities so owner price updates always stay fresh
  useEffect(() => {
    try {
      const compact = cart.map((entry) => ({
        id: entry.item.id,
        quantity: entry.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  // Auto-dismiss brief add-to-cart confirmation
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 1900);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredItems = useMemo(
    () => filterMenuItems(MENU_ITEMS, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  const totals = useMemo(
    () =>
      calculateCartTotals(
        cart,
        deliveryMethod,
        RESTAURANT_CONFIG.deliveryFeeSdg
      ),
    [cart, deliveryMethod]
  );

  const handleAddItem = (item: MenuItem) => {
    setCart((prev) => addCartItem(prev, item));
    setToastMessage(`تمت إضافة "${item.name}" إلى السلة`);
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) => updateCartItemQuantity(prev, itemId, delta));
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => removeCartItem(prev, itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleFormChange = (patch: Partial<OrderFormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#1A1412] text-white flex flex-col"
    >
      <Navbar
        itemCount={totals.itemCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1 pb-20 sm:pb-8">
        <Hero />

        <MenuSection
          items={filteredItems}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          cart={cart}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onAddItem={handleAddItem}
          onUpdateQuantity={handleUpdateQuantity}
        />
      </main>

      <Footer />

      {/* Subtle add-to-cart feedback toast */}
      {toastMessage && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-in fixed bottom-20 left-1/2 z-30 -translate-x-1/2 rounded-lg border border-[#D97706]/40 bg-[#261D1A] px-4 py-2 text-xs sm:text-sm font-medium text-white shadow-xl whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}

      {/* Sleek floating cart button when items exist (compact height for mobile sticky cap) */}
      {totals.itemCount > 0 && !isCartOpen && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          aria-label={`عرض سلة الطلب، ${totals.itemCount} أصناف بقيمة ${formatPriceSdg(
            totals.totalSdg,
            RESTAURANT_CONFIG.currency
          )}`}
          className="fixed bottom-4 left-4 z-30 inline-flex h-12 items-center gap-2.5 rounded-xl border border-[#F59E0B]/45 bg-[#EA580C] px-4 text-sm font-bold text-white shadow-xl shadow-black/45 transition-transform duration-150 hover:scale-[1.02] hover:bg-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">{totals.itemCount}</span>
          <span aria-hidden="true" className="h-4 w-px bg-white/35" />
          <span className="tabular-nums whitespace-nowrap">
            {formatPriceSdg(totals.totalSdg, RESTAURANT_CONFIG.currency)}
          </span>
        </button>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        deliveryMethod={deliveryMethod}
        form={form}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onDeliveryMethodChange={setDeliveryMethod}
        onFormChange={handleFormChange}
      />
    </div>
  );
}
