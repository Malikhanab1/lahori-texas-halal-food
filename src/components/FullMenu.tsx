import { useMemo, useState } from 'react';
import { Minus, Plus, Search, X } from 'lucide-react';
import { BrassDivider } from './BrandCrest';
import {
  MENU_CATEGORIES,
  getCategoryItems,
  type MenuCategoryId,
  type MenuItem,
} from '../data/menu';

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
    <section
      id="menu"
      className="relative py-24 md:py-32 bg-parchment-grain text-[#1B140F] border-b border-[#1B140F]/10"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E2A2B]">
            Full Restaurant Menu
          </p>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-semibold text-[#1B140F] leading-[0.98]">
            The <span className="italic font-medium text-[#8C6118]">Lahori Texas</span> Menu
          </h2>
          <BrassDivider tone="light" className="mt-5 justify-center" />
          <p className="mt-4 text-[15px] text-[#564A3E] leading-relaxed">
            All 63 menu items, categories, and prices kept exactly as offered at{' '}
            <strong className="text-[#1B140F]">lahoridesihalalfood.com</strong>. Add dishes to your
            order bag to send your pickup order via WhatsApp.
          </p>
        </div>

        {/* Category Preview Banner */}
        {activeCategory !== 'all' ? (
          <div className="mb-8 rounded-2xl overflow-hidden border border-[#1B140F]/12 bg-[#16100C] text-[#F5EFE4] grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-4 aspect-[16/9] md:aspect-auto md:h-36 overflow-hidden">
              <img
                src={activeCategoryMeta.image}
                alt={activeCategoryMeta.label}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-8 p-6 md:px-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#EBC47A]">
                {totalVisible} {totalVisible === 1 ? 'Item' : 'Items'}
              </p>
              <h3 className="mt-1 font-display text-3xl text-[#FBF6EC]">
                {activeCategoryMeta.label}
              </h3>
            </div>
          </div>
        ) : null}

        {/* Search + Category Pills */}
        <div className="bg-[#EFE6D4]/90 backdrop-blur-md border border-[#1B140F]/12 rounded-2xl p-4 md:p-5 mb-10 sticky top-[68px] md:top-[74px] z-30 shadow-[0_10px_30px_rgba(27,20,15,0.08)]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="w-4 h-4 text-[#6B5D4F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any dish (e.g. Karahi, Naan, Biryani)..."
                aria-label="Search menu items"
                className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#FBF7EE] border border-[#1B140F]/15 text-sm text-[#1B140F] placeholder:text-[#7A6C5E] focus:outline-none focus:border-[#9E6E1E] focus:ring-2 focus:ring-[#D49B3E]/25"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B5D4F] hover:text-[#1B140F]"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}
            </div>
            <p className="text-xs text-[#635649] tabular-nums shrink-0 sm:ml-auto">
              {activeCategory === 'all' && !searchQuery.trim()
                ? '63 unique items across 11 categories'
                : `Showing ${totalVisible} ${totalVisible === 1 ? 'listing' : 'listings'}`}
            </p>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#1B140F]/10 flex items-center gap-2 overflow-x-auto md:overflow-visible md:flex-wrap no-scrollbar">
            {MENU_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer whitespace-nowrap border ${
                    active
                      ? 'bg-[#9E2A2B] text-[#FBF6EC] border-[#9E2A2B] shadow-sm'
                      : 'bg-transparent text-[#4B3F34] border-[#1B140F]/15 hover:border-[#9E2A2B]/50 hover:text-[#9E2A2B]'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Exact Categories & Items */}
        {grouped.length === 0 ? (
          <div className="py-20 text-center rounded-2xl border border-dashed border-[#1B140F]/20 bg-[#FBF7EE]/60">
            <p className="font-display text-3xl text-[#1B140F]">No matching items found</p>
            <p className="mt-2 text-sm text-[#635649]">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-5 px-5 py-2.5 rounded-full bg-[#1B140F] text-[#F7F1E5] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
            >
              Reset Menu
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {grouped.map(({ category, items }) => (
              <div key={category.id}>
                <div className="flex items-center gap-4 mb-5">
                  <h3 className="font-display text-3xl md:text-[34px] font-semibold text-[#1B140F] leading-none">
                    {category.label}
                  </h3>
                  <span className="h-px flex-1 bg-[#1B140F]/15" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C6118] tabular-nums">
                    {items.length} {items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  {items.map((item) => {
                    const qtyInCart = cart[item.id]?.quantity ?? 0;
                    const outOfStock = item.inStock === false;
                    return (
                      <div
                        key={`${category.id}-${item.id}`}
                        className={`rounded-2xl px-5 py-4 border transition-all flex items-center justify-between gap-4 ${
                          outOfStock
                            ? 'bg-[#EDE5D6]/50 border-[#1B140F]/8 opacity-75'
                            : 'bg-[#FBF7EE]/90 border-[#1B140F]/10 hover:border-[#A67322]/45 hover:shadow-[0_6px_20px_rgba(27,20,15,0.06)]'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2.5">
                            <h4 className="font-display text-[21px] font-semibold text-[#1B140F] leading-tight">
                              {item.name}
                            </h4>
                            {outOfStock ? (
                              <span className="px-2 py-0.5 rounded-full bg-[#9E2A2B]/12 text-[#9E2A2B] text-[10px] font-semibold uppercase tracking-[0.1em] shrink-0">
                                Out of stock
                              </span>
                            ) : null}
                            <span className="hidden sm:block flex-1 h-3 menu-leader min-w-[14px]" />
                          </div>
                          {item.description ? (
                            <p className="mt-1 text-[13px] leading-snug text-[#5B4F42]">
                              {item.description}
                            </p>
                          ) : null}
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-sans text-[15.5px] font-bold text-[#1B140F] tabular-nums">
                            ${item.price.toFixed(2)}
                          </span>

                          {outOfStock ? (
                            <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#7D7062] w-[62px] text-center">
                              Unavailable
                            </span>
                          ) : qtyInCart > 0 ? (
                            <div className="inline-flex items-center gap-1 rounded-full bg-[#1B140F] text-[#FBF6EC] p-0.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="w-6 h-6 rounded-full hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="min-w-[16px] text-center text-xs font-semibold tabular-nums">
                                {qtyInCart}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-6 h-6 rounded-full bg-[#D49B3E] text-[#0E0A08] hover:bg-[#EBC47A] inline-flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onAddToCart(item)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#1B140F]/22 hover:border-[#9E2A2B] hover:bg-[#9E2A2B] text-[#1B140F] hover:text-[#FBF6EC] text-[11px] font-semibold uppercase tracking-[0.1em] transition-all cursor-pointer"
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
