import { Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  RESTAURANT_CONFIG,
  type MenuCategoryId,
  type MenuItem,
} from '../data/restaurantData';
import type { CartItem } from '../utils/orderUtils';
import { MenuCard } from './MenuCard';

interface MenuSectionProps {
  items: MenuItem[];
  activeCategory: MenuCategoryId;
  searchQuery: string;
  cart: CartItem[];
  onCategoryChange: (category: MenuCategoryId) => void;
  onSearchChange: (query: string) => void;
  onAddItem: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

export function MenuSection({
  items,
  activeCategory,
  searchQuery,
  cart,
  onCategoryChange,
  onSearchChange,
  onAddItem,
  onUpdateQuantity,
}: MenuSectionProps) {
  const quantityById = new Map(
    cart.map((entry) => [entry.item.id, entry.quantity])
  );

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="menu-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold text-white"
          >
            قائمة الطعام
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#D6CFC7]">
            اختر أطباقك المفضلة من المندي والمشويات على الفحم وأرسل طلبك مباشرة
            عبر واتساب.
          </p>
        </div>

        <p className="text-xs sm:text-sm text-[#A89E94] tabular-nums shrink-0">
          {items.length}{' '}
          {items.length === 1
            ? 'صنف'
            : items.length === 2
              ? 'صنفان'
              : items.length <= 10
                ? 'أصناف'
                : 'صنف'}
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="تصنيفات القائمة"
          className="no-scrollbar -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0 lg:flex-wrap"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category.id)}
                className={`h-10 sm:h-11 rounded-lg px-4 text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] ${
                  isActive
                    ? 'bg-[#EA580C] text-white'
                    : 'border border-[#D97706]/25 bg-[#261D1A] text-[#D6CFC7] hover:border-[#D97706]/55 hover:text-white'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Live Search Input */}
        <div className="relative w-full lg:w-72 shrink-0">
          <label htmlFor="menu-search" className="sr-only">
            ابحث في قائمة الطعام
          </label>
          <Search
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A89E94]"
            aria-hidden="true"
          />
          <input
            id="menu-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ابحث عن مندي، كباب، شيش..."
            className="h-11 w-full rounded-lg border border-[#D97706]/25 bg-[#261D1A] pr-10 pl-9 text-sm text-white placeholder:text-[#A89E94] transition-colors focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="مسح البحث"
              className="absolute left-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#A89E94] transition-colors hover:bg-[#2F2420] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Menu Grid or Empty State */}
      {items.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              quantityInCart={quantityById.get(item.id) ?? 0}
              onAdd={onAddItem}
              onUpdateQuantity={onUpdateQuantity}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center justify-center rounded-xl border border-[#D97706]/20 bg-[#261D1A] px-6 py-14 text-center">
          <Search className="h-8 w-8 text-[#D97706]/70" aria-hidden="true" />
          <h3 className="mt-4 font-display text-lg font-bold text-white">
            لم نجد أصنافاً مطابقة لبحثك
          </h3>
          <p className="mt-1.5 max-w-sm text-sm text-[#D6CFC7]">
            جرّب البحث بكلمة أخرى أو تصفح جميع أقسام القائمة.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('all');
            }}
            className="mt-5 h-10 rounded-lg border border-[#D97706]/45 bg-[#1A1412] px-5 text-sm font-bold text-white transition-colors hover:border-[#D97706] hover:bg-[#2F2420] cursor-pointer"
          >
            عرض كامل القائمة
          </button>
        </div>
      )}

      {/* Required subtle pricing footnote */}
      <p className="mt-10 border-t border-[#D97706]/15 pt-5 text-center text-xs sm:text-[13px] text-[#A89E94]">
        {RESTAURANT_CONFIG.samplePricesFootnote}
      </p>
    </section>
  );
}
