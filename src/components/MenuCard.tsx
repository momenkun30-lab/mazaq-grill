import { useState } from 'react';
import { Flame, Minus, Plus } from 'lucide-react';
import type { MenuItem } from '../data/restaurantData';
import { RESTAURANT_CONFIG } from '../data/restaurantData';
import { formatPriceSdg } from '../utils/orderUtils';

interface MenuCardProps {
  item: MenuItem;
  quantityInCart: number;
  onAdd: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

function CulinaryArtwork({
  kind,
}: {
  kind: 'salad' | 'juice';
}) {
  const artworkLabel =
    kind === 'salad' ? 'سلطة خضراء ودقوس' : 'عصائر موسمية طازجة';
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,rgba(217,119,6,0.2),rgba(38,29,26,0.95)_62%,#1A1412_100%)] p-6 text-center">
      {/* Delicate hairline geometric frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-md border border-[#D97706]/20"
      />
      {kind === 'salad' ? (
        <svg
          width="76"
          height="76"
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
          className="text-[#D97706]"
        >
          {/* Stylized salad bowl & fresh herb leaf + spicy dakous chili */}
          <path
            d="M14 42H66C66 56.3594 54.3594 66 40 66C25.6406 66 14 56.3594 14 42Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
            fill="rgba(217,119,6,0.08)"
          />
          <path
            d="M28 42C25 32 31 24 39 22C39 30 35 37 28 42Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="rgba(234,88,12,0.12)"
          />
          <path
            d="M44 41C44 30 52 24 60 24C58 33 52 39 44 41Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="rgba(217,119,6,0.14)"
          />
          <circle
            cx="40"
            cy="35"
            r="5"
            stroke="#EA580C"
            strokeWidth="2"
            fill="rgba(234,88,12,0.22)"
          />
          <path
            d="M26 70H54"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg
          width="76"
          height="76"
          viewBox="0 0 80 80"
          fill="none"
          aria-hidden="true"
          className="text-[#D97706]"
        >
          {/* Stylized chilled juice glass with citrus slice */}
          <circle
            cx="50"
            cy="24"
            r="9"
            stroke="#EA580C"
            strokeWidth="2"
            fill="rgba(234,88,12,0.14)"
          />
          <path
            d="M50 15V33M41 24H59"
            stroke="#EA580C"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          <path
            d="M26 26H52L47.5 64C47.2 66.3 45.2 68 42.9 68H35.1C32.8 68 30.8 66.3 30.5 64L26 26Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
            fill="rgba(217,119,6,0.1)"
          />
          <path
            d="M28.5 39H49.5"
            stroke="currentColor"
            strokeOpacity="0.7"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M39 39L32 14L24 14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="33"
            y="46"
            width="8"
            height="8"
            rx="1.5"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
        </svg>
      )}
      <span className="mt-3 text-xs font-medium text-[#D6CFC7]/85">
        {artworkLabel}
      </span>
    </div>
  );
}

export function MenuCard({
  item,
  quantityInCart,
  onAdd,
  onUpdateQuantity,
}: MenuCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#D97706]/25 bg-[#261D1A] transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#D97706]/55">
      {/* Uniform 4:3 visual slot */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1412]">
        {item.imageUrl && !imageError ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
              item.imageClassName ?? 'object-center'
            }`}
          />
        ) : item.visualKind ? (
          <CulinaryArtwork kind={item.visualKind} />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(234,88,12,0.18),#1A1412_70%)] p-6 text-center">
            <Flame className="h-9 w-9 text-[#D97706]/80" aria-hidden="true" />
            <span className="mt-2 text-xs text-[#D6CFC7]">{item.name}</span>
          </div>
        )}

        {/* Measured bottom fade into card surface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#261D1A]/70 to-transparent"
        />
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Quiet unboxed metadata line */}
        <div className="flex items-center gap-2 text-xs text-[#A89E94]">
          <span>{item.categoryLabel}</span>
          {item.featuredNote && (
            <>
              <span aria-hidden="true" className="text-[#D97706]/60">
                ·
              </span>
              <span className="text-[#D97706] font-medium">
                {item.featuredNote}
              </span>
            </>
          )}
        </div>

        <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-white">
          {item.name}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#D6CFC7]">
          {item.description}
        </p>

        {/* Bottom aligned price + action */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/8 pt-4">
          <div className="flex flex-col">
            <span className="text-[11px] text-[#A89E94]">سعر تقديري</span>
            <span className="font-display text-lg font-bold text-[#F59E0B] tabular-nums whitespace-nowrap">
              {formatPriceSdg(item.priceSdg, RESTAURANT_CONFIG.currency)}
            </span>
          </div>

          {quantityInCart === 0 ? (
            <button
              type="button"
              onClick={() => onAdd(item)}
              aria-label={`أضف ${item.name} للسلة`}
              className="inline-flex h-10 sm:h-11 items-center justify-center gap-1.5 rounded-lg bg-[#EA580C] px-4 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>+ أضف للسلة</span>
            </button>
          ) : (
            <div
              className="inline-flex h-10 sm:h-11 items-center rounded-lg border border-[#D97706]/50 bg-[#1A1412] px-1 shrink-0"
              aria-label={`كمية ${item.name} في السلة`}
            >
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.id, -1)}
                aria-label={`إنقاص كمية ${item.name}`}
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-md text-[#D6CFC7] transition-colors hover:bg-[#261D1A] hover:text-white cursor-pointer"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-[28px] text-center text-sm font-bold text-white tabular-nums">
                {quantityInCart}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQuantity(item.id, 1)}
                aria-label={`زيادة كمية ${item.name}`}
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-md bg-[#EA580C] text-white transition-colors hover:bg-[#C2410C] cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
