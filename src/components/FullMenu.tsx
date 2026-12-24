import { useMemo, useState } from 'react';
import { Minus, Plus, Printer, Search, X } from 'lucide-react';
import { SpiceRule } from './BrandCrest';
import {
  MENU_CATEGORIES,
  getCategoryItems,
  type MenuCategoryId,
  type MenuItem,
} from '../data/menu';
import { RESTAURANT } from '../data/restaurant';

export interface CartMap {
  [id: string]: {
    item: MenuItem;
    quantity: number;
  };
}

interface FullMenuProps {
  cart: CartMap;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

export function FullMenu({ cart, onAddToCart, onUpdateQty }: FullMenuProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activeCategoryMeta = MENU_CATEGORIES.find((c) => c.id === activeCategory)!;

  const grouped = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const categoriesToShow =
      activeCategory === 'all'
        ? MENU_CATEGORIES.filter((c) => c.id !== 'all')
        : [activeCategoryMeta];

    return categoriesToShow
      .map((cat) => {
        const items = getCategoryItems(cat.id).filter((item) => {
          if (!q) return true;
          return (
            item.name.toLowerCase().includes(q) ||
            (item.description ?? '').toLowerCase().includes(q) ||
            cat.label.toLowerCase().includes(q)
          );
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [activeCategory, activeCategoryMeta, searchQuery]);

  const totalVisible = grouped.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <section id="menu" className="py-20 md:py-28 bg-[#FAF4E8] border-b border-[#0F3B2A]/10">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#B8292F]">
            Complete Menu
          </p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl font-bold text-[#0F3B2A] leading-tight">
            Explore All <span className="italic font-semibold text-[#B8292F]">63 Dishes</span>
          </h2>
          <SpiceRule className="justify-center mt-4" />
          <p className="mt-4 text-[15px] text-[#5C5347] leading-relaxed">
            Every category, item name, and price kept verbatim from{' '}
            <strong className="text-[#0F3B2A]">lahoridesihalalfood.com</strong>. Tap{' '}
            <strong className="text-[#B8292F]">+ Add</strong> to build a pickup order for WhatsApp.
          </p>
        </div>

        {/* Clean Sunlit Filter Card */}
        <div className="rounded-2xl bg-[#FFFDF9] border border-[#0F3B2A]/12 shadow-[0_10px_30px_rgba(15,59,42,0.06)] p-4 md:p-5 mb-10 no-print">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="relative flex-1 sm:max-w-md">
              <Search className="w-4 h-4 text-[#5C5347] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Karahi, Biryani, Naan, Chai..."
                aria-label="Search menu items"
                className="w-full pl-11 pr-9 py-2.5 rounded-full bg-[#FAF4E8] border border-[#0F3B2A]/15 text-sm text-[#1D1B18] placeholder:text-[#7A6F62] focus:outline-none focus:border-[#0F3B2A] focus:ring-2 focus:ring-[#E8A028]/30"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5C5347] hover:text-[#B8292F] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:ml-auto text-xs font-semibold">
              <span className="text-[#5C5347] tabular-nums">
                {activeCategory === 'all' && !searchQuery.trim()
                  ? '63 unique items · 11 categories'
                  : `${totalVisible} ${totalVisible === 1 ? 'listing' : 'listings'}`}
              </span>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 text-[#0F3B2A] hover:text-[#B8292F] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print
              </button>
              <a href={`tel:${RESTAURANT.phoneTel}`} className="text-[#B8292F] hover:underline">
                Call to Order
              </a>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#0F3B2A]/10 flex items-center gap-2 overflow-x-auto md:overflow-visible md:flex-wrap no-scrollbar">
            {MENU_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap border ${
                    active
                      ? 'bg-[#0F3B2A] text-[#FAF4E8] border-[#0F3B2A] shadow-sm'
                      : 'bg-[#FAF4E8] text-[#2A2621] border-[#0F3B2A]/14 hover:border-[#B8292F] hover:text-[#B8292F]'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Menu Cards */}
        {grouped.length === 0 ? (
          <div className="py-16 text-center rounded-2xl bg-[#FFFDF9] border border-dashed border-[#0F3B2A]/20">
            <p className="font-display text-2xl font-bold text-[#0F3B2A]">No matching items found</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-[#B8292F] text-[#FAF4E8] text-xs font-semibold cursor-pointer"
            >
              Reset Menu
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {grouped.map(({ category, items }) => (
              <div key={category.id}>
                <div className="flex items-center gap-4 mb-5">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F3B2A]">
                    {category.label}
                  </h3>
                  <span className="h-[2px] flex-1 rounded-full bg-gradient-to-r from-[#E8A028]/70 to-transparent" />
                  <span className="px-3 py-1 rounded-full bg-[#E8A028]/18 text-[#8E5B08] text-xs font-bold tabular-nums">
                    {items.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((item) => {
                    const qty = cart[item.id]?.quantity ?? 0;
                    const outOfStock = item.inStock === false;
                    return (
                      <div
                        key={`${category.id}-${item.id}`}
                        className={`rounded-2xl p-4 sm:p-5 border transition-all flex items-start justify-between gap-3 ${
                          outOfStock
                            ? 'bg-[#F2E8D5]/70 border-[#0F3B2A]/8 opacity-75'
                            : 'bg-[#FFFDF9] border-[#0F3B2A]/10 hover:border-[#E8A028] hover:shadow-[0_8px_22px_rgba(15,59,42,0.08)]'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <h4 className="font-display text-[19px] font-bold text-[#0F3B2A] leading-snug">
                            {item.name}
                          </h4>
                          {item.description ? (
                            <p className="mt-1 text-[13px] text-[#5C5347] leading-snug">
                              {item.description}
                            </p>
                          ) : null}
                          {outOfStock ? (
                            <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-[#B8292F]/12 text-[#B8292F] text-[10.5px] font-bold uppercase tracking-wide">
                              Out of stock
                            </span>
                          ) : null}
                        </div>

                        <div className="flex flex-col items-end justify-between gap-2.5 shrink-0">
                          <span className="text-[15.5px] font-bold text-[#B8292F] tabular-nums">
                            ${item.price.toFixed(2)}
                          </span>

                          {outOfStock ? (
                            <span className="text-[10.5px] font-semibold text-[#7A6F62]">
                              Unavailable
                            </span>
                          ) : qty > 0 ? (
                            <div className="inline-flex items-center gap-1 rounded-full bg-[#0F3B2A] text-[#FAF4E8] p-0.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="w-6 h-6 rounded-full hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="min-w-[16px] text-center text-xs font-bold tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-6 h-6 rounded-full bg-[#E8A028] text-[#0F3B2A] inline-flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onAddToCart(item)}
                              aria-label={`Add ${item.name}`}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF4E8] hover:bg-[#0F3B2A] text-[#0F3B2A] hover:text-[#FAF4E8] border border-[#0F3B2A]/20 text-xs font-semibold transition-colors cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                              Add
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
