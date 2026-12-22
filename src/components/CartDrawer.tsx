import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurantData';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartTotals,
  formatPriceSdg,
  validateOrderForm,
  type CartItem,
  type DeliveryMethod,
  type OrderFormState,
  type OrderValidationErrors,
} from '../utils/orderUtils';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  deliveryMethod: DeliveryMethod;
  form: OrderFormState;
  onClose: () => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onDeliveryMethodChange: (method: DeliveryMethod) => void;
  onFormChange: (patch: Partial<OrderFormState>) => void;
}

export function CartDrawer({
  isOpen,
  cart,
  deliveryMethod,
  form,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onDeliveryMethodChange,
  onFormChange,
}: CartDrawerProps) {
  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [copied, setCopied] = useState(false);

  // Close on Escape and lock background scroll when open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const totals = calculateCartTotals(
    cart,
    deliveryMethod,
    RESTAURANT_CONFIG.deliveryFeeSdg
  );

  const validationErrors = validateOrderForm(form, deliveryMethod);
  const isFormValid =
    cart.length > 0 && Object.keys(validationErrors).length === 0;

  const orderMessage = buildWhatsAppMessage({
    brandName: RESTAURANT_CONFIG.brandNameAr,
    cart,
    deliveryMethod,
    deliveryFeeSdg: RESTAURANT_CONFIG.deliveryFeeSdg,
    form,
    bankakNote: RESTAURANT_CONFIG.bankakAccountPlaceholder,
    currency: RESTAURANT_CONFIG.currency,
  });

  const whatsappUrl = buildWhatsAppUrl(
    RESTAURANT_CONFIG.whatsappPhone,
    orderMessage
  );

  const handleSendAttempt = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const nextErrors = validateOrderForm(form, deliveryMethod);
    if (Object.keys(nextErrors).length > 0) {
      event.preventDefault();
      setErrors(nextErrors);
      const firstErrorField = nextErrors.customerName
        ? 'order-customer-name'
        : 'order-customer-address';
      document.getElementById(firstErrorField)?.focus();
      return;
    }
    setErrors({});
  };

  const handleCopyMessage = async () => {
    const nextErrors = validateOrderForm(form, deliveryMethod);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be restricted in some environments; ignore gracefully
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="إغلاق سلة الطلب"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-black/72 backdrop-blur-[2px] cursor-default"
      />

      {/* Drawer panel (in RTL flex justify-end anchors cleanly on the left side) */}
      <aside className="animate-drawer-rtl relative z-10 flex h-full w-full max-w-md flex-col border-r border-[#D97706]/30 bg-[#1A1412] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#D97706]/20 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag
              className="h-5 w-5 text-[#D97706]"
              aria-hidden="true"
            />
            <h2
              id="cart-drawer-title"
              className="font-display text-lg font-bold text-white"
            >
              سلة الطلب
            </h2>
            {totals.itemCount > 0 && (
              <span className="text-xs text-[#A89E94] tabular-nums">
                ({totals.itemCount})
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق السلة"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#261D1A] text-[#D6CFC7] transition-colors hover:border-[#D97706]/50 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <ShoppingBag
              className="h-12 w-12 text-[#D97706]/45"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-lg font-bold text-white">
              سلتك فارغة حالياً
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#D6CFC7]">
              اختر من قائمة المندي والمشويات على الفحم لإضافة أطباقك وإرسال
              الطلب فوراً عبر واتساب.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 h-11 rounded-lg bg-[#EA580C] px-6 text-sm font-bold text-white transition-colors hover:bg-[#C2410C] cursor-pointer"
            >
              تصفح القائمة
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
            {/* Cart Items */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-[#D6CFC7]">
                  الأصناف المختارة
                </span>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs text-[#A89E94] underline underline-offset-4 transition-colors hover:text-[#EA580C] cursor-pointer"
                >
                  إفراغ السلة
                </button>
              </div>

              <ul className="divide-y divide-white/8 rounded-xl border border-[#D97706]/20 bg-[#261D1A]">
                {cart.map(({ item, quantity }) => (
                  <li key={item.id} className="flex items-start gap-3 p-3.5">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-sm font-bold text-white truncate">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#F59E0B] tabular-nums">
                        {formatPriceSdg(
                          item.priceSdg * quantity,
                          RESTAURANT_CONFIG.currency
                        )}
                        {quantity > 1 && (
                          <span className="mr-1.5 text-[#A89E94]">
                            ({formatPriceSdg(item.priceSdg, RESTAURANT_CONFIG.currency)} للواحد)
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="inline-flex h-9 items-center rounded-lg border border-[#D97706]/30 bg-[#1A1412]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`إنقاص كمية ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#D6CFC7] transition-colors hover:text-white cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[24px] text-center text-xs font-bold text-white tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={`زيادة كمية ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#D6CFC7] transition-colors hover:text-white cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`حذف ${item.name} من السلة`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[#A89E94] transition-colors hover:bg-[#1A1412] hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pickup vs Delivery Toggle */}
            <div>
              <span className="mb-2 block text-xs font-bold text-[#D6CFC7]">
                طريقة استلام الطلب
              </span>
              <div
                className="grid grid-cols-2 gap-1.5 rounded-lg border border-[#D97706]/25 bg-[#261D1A] p-1"
                role="radiogroup"
                aria-label="طريقة استلام الطلب"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={deliveryMethod === 'delivery'}
                  onClick={() => {
                    onDeliveryMethodChange('delivery');
                  }}
                  className={`h-10 rounded-md px-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    deliveryMethod === 'delivery'
                      ? 'bg-[#EA580C] text-white'
                      : 'text-[#D6CFC7] hover:text-white'
                  }`}
                >
                  توصيل داخل القضارف
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={deliveryMethod === 'pickup'}
                  onClick={() => {
                    onDeliveryMethodChange('pickup');
                    setErrors((prev) => ({ ...prev, address: undefined }));
                  }}
                  className={`h-10 rounded-md px-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    deliveryMethod === 'pickup'
                      ? 'bg-[#EA580C] text-white'
                      : 'text-[#D6CFC7] hover:text-white'
                  }`}
                >
                  استلام من المطعم
                </button>
              </div>
            </div>

            {/* Customer Details Form */}
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="order-customer-name"
                  className="mb-1.5 block text-xs font-bold text-[#D6CFC7]"
                >
                  الاسم <span className="text-[#EA580C]">*</span>
                </label>
                <input
                  id="order-customer-name"
                  type="text"
                  value={form.customerName}
                  onChange={(e) => {
                    onFormChange({ customerName: e.target.value });
                    if (errors.customerName) {
                      setErrors((prev) => ({ ...prev, customerName: undefined }));
                    }
                  }}
                  placeholder="الاسم الكامل"
                  className={`h-11 w-full rounded-lg border bg-[#261D1A] px-3.5 text-sm text-white placeholder:text-[#A89E94] focus:outline-none focus:ring-2 focus:ring-[#D97706]/35 ${
                    errors.customerName
                      ? 'border-red-400'
                      : 'border-[#D97706]/25 focus:border-[#D97706]'
                  }`}
                />
                {errors.customerName && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.customerName}
                  </p>
                )}
              </div>

              {deliveryMethod === 'delivery' && (
                <div>
                  <label
                    htmlFor="order-customer-address"
                    className="mb-1.5 block text-xs font-bold text-[#D6CFC7]"
                  >
                    الحي / العنوان في القضارف{' '}
                    <span className="text-[#EA580C]">*</span>
                  </label>
                  <input
                    id="order-customer-address"
                    type="text"
                    value={form.address}
                    onChange={(e) => {
                      onFormChange({ address: e.target.value });
                      if (errors.address) {
                        setErrors((prev) => ({ ...prev, address: undefined }));
                      }
                    }}
                    placeholder="مثال: حي الأميرية الأم، بالقرب من..."
                    className={`h-11 w-full rounded-lg border bg-[#261D1A] px-3.5 text-sm text-white placeholder:text-[#A89E94] focus:outline-none focus:ring-2 focus:ring-[#D97706]/35 ${
                      errors.address
                        ? 'border-red-400'
                        : 'border-[#D97706]/25 focus:border-[#D97706]'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.address}
                    </p>
                  )}
                </div>
              )}

              {/* Payment Method */}
              <div>
                <span className="mb-1.5 block text-xs font-bold text-[#D6CFC7]">
                  طريقة الدفع
                </span>
                <div
                  className="grid grid-cols-2 gap-2"
                  role="radiogroup"
                  aria-label="طريقة الدفع"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={form.paymentMethod === 'cash'}
                    onClick={() => onFormChange({ paymentMethod: 'cash' })}
                    className={`h-10 rounded-lg border text-sm font-bold transition-colors cursor-pointer ${
                      form.paymentMethod === 'cash'
                        ? 'border-[#D97706] bg-[#D97706]/18 text-white'
                        : 'border-[#D97706]/25 bg-[#261D1A] text-[#D6CFC7] hover:text-white'
                    }`}
                  >
                    كاش
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={form.paymentMethod === 'bankak'}
                    onClick={() => onFormChange({ paymentMethod: 'bankak' })}
                    className={`h-10 rounded-lg border text-sm font-bold transition-colors cursor-pointer ${
                      form.paymentMethod === 'bankak'
                        ? 'border-[#D97706] bg-[#D97706]/18 text-white'
                        : 'border-[#D97706]/25 bg-[#261D1A] text-[#D6CFC7] hover:text-white'
                    }`}
                  >
                    بنكك
                  </button>
                </div>

                {form.paymentMethod === 'bankak' && (
                  <p className="mt-2 rounded-lg border border-[#D97706]/25 bg-[#261D1A] px-3 py-2 text-xs text-[#D6CFC7]">
                    حساب بنكك:{' '}
                    <span className="font-bold text-[#F59E0B]">
                      {RESTAURANT_CONFIG.bankakAccountPlaceholder}
                    </span>
                  </p>
                )}
              </div>

              {/* Notes */}
              <div>
                <label
                  htmlFor="order-notes"
                  className="mb-1.5 block text-xs font-bold text-[#D6CFC7]"
                >
                  ملاحظات (اختياري)
                </label>
                <textarea
                  id="order-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => onFormChange({ notes: e.target.value })}
                  placeholder="مثلاً: بدون شطة / زيادة دقوس"
                  className="w-full rounded-lg border border-[#D97706]/25 bg-[#261D1A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A89E94] focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/35 resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Drawer Footer Summary & WhatsApp Action */}
        {cart.length > 0 && (
          <div className="border-t border-[#D97706]/25 bg-[#140F0E] px-5 py-4 space-y-3">
            <dl className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#D6CFC7]">
                <dt>المجموع الفرعي</dt>
                <dd className="tabular-nums">
                  {formatPriceSdg(
                    totals.subtotalSdg,
                    RESTAURANT_CONFIG.currency
                  )}
                </dd>
              </div>
              {deliveryMethod === 'delivery' && (
                <div className="flex items-center justify-between text-[#D6CFC7]">
                  <dt>رسوم التوصيل (تقديرية)</dt>
                  <dd className="tabular-nums">
                    {formatPriceSdg(
                      totals.deliveryFeeSdg,
                      RESTAURANT_CONFIG.currency
                    )}
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between border-t border-white/10 pt-2 text-base font-bold text-white">
                <dt>الإجمالي</dt>
                <dd
                  data-testid="drawer-total"
                  className="font-display text-lg text-[#F59E0B] tabular-nums"
                >
                  {formatPriceSdg(totals.totalSdg, RESTAURANT_CONFIG.currency)}
                </dd>
              </div>
            </dl>

            <div className="flex items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSendAttempt}
                data-valid={isFormValid ? 'true' : 'false'}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-4 text-sm sm:text-[15px] font-bold text-white transition-colors duration-150 hover:bg-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>إرسال الطلب عبر واتساب</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                aria-label="نسخ نص الطلب"
                title="نسخ نص الطلب"
                className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#D97706]/35 bg-[#261D1A] text-[#D6CFC7] transition-colors hover:border-[#D97706] hover:text-white shrink-0 cursor-pointer"
              >
                {copied ? (
                  <Check
                    className="h-4 w-4 text-[#F59E0B]"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
