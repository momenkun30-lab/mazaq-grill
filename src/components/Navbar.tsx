import { Clock, ShoppingBag, Star } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurantData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  itemCount: number;
  onOpenCart: () => void;
}

export function Navbar({ itemCount, onOpenCart }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#D97706]/20 bg-[#1A1412]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[68px] sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#top"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] rounded-lg"
          aria-label="العودة إلى أعلى الصفحة - شواية مذاق"
        >
          <BrandLogo compact />
        </a>

        {/* Rating & Hours — clean single-line inline metadata */}
        <div className="flex items-center gap-3 sm:gap-5 text-xs sm:text-[13px] text-[#D6CFC7] min-w-0">
          <div
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            title="تقييم خرائط جوجل"
          >
            <Star
              className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]"
              aria-hidden="true"
            />
            <span className="font-bold text-white tabular-nums">
              {RESTAURANT_CONFIG.googleRating}
            </span>
            <span className="text-[#A89E94]">خرائط جوجل</span>
          </div>

          <span
            className="hidden sm:block h-4 w-px bg-[#D97706]/25 shrink-0"
            aria-hidden="true"
          />

          <div
            className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            title="ساعات العمل اليومية"
          >
            <Clock className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
            <span className="tabular-nums">{RESTAURANT_CONFIG.hoursShort}</span>
          </div>

          {/* Mobile compact rating indicator */}
          <div
            className="inline-flex sm:hidden items-center gap-1 text-[12px] whitespace-nowrap shrink-0"
            aria-label={`التقييم ${RESTAURANT_CONFIG.googleRating} من 5`}
          >
            <Star
              className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]"
              aria-hidden="true"
            />
            <span className="font-bold text-white tabular-nums">
              {RESTAURANT_CONFIG.googleRating}
            </span>
          </div>
        </div>

        {/* Cart button with live badge */}
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`فتح سلة الطلب، عدد الأصناف ${itemCount}`}
          className="relative inline-flex h-10 sm:h-11 items-center gap-2 rounded-lg border border-[#D97706]/35 bg-[#261D1A] px-3 sm:px-4 text-sm font-bold text-white transition-colors duration-150 hover:border-[#D97706]/70 hover:bg-[#2F2420] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
          <span className="hidden sm:inline">السلة</span>
          <span
            data-testid="navbar-cart-count"
            className={`inline-flex min-w-[22px] h-[22px] items-center justify-center rounded-md px-1.5 text-xs font-bold tabular-nums transition-colors duration-150 ${
              itemCount > 0
                ? 'bg-[#EA580C] text-white'
                : 'bg-[#1A1412] text-[#D6CFC7]'
            }`}
          >
            {itemCount}
          </span>
        </button>
      </div>
    </header>
  );
}
