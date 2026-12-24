import { useMemo, useState } from 'react';
import { Flame, Leaf, Minus, Plus, Search, Star, X } from 'lucide-react';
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
  const [filterMode, setFilterMode] = useState<'all' | 'popular' | 'veg'>('all');

  const activeCategoryMeta = MENU_CATEGORIES.find((c) => c.id === activeCategory)!;

  const filteredItems = useMemo(() => {
    const base = getCategoryItems(activeCategory);
    const q = searchQuery.trim().toLowerCase();

    return base.filter((item) => {
      if (filterMode === 'popular' && !item.popular) return false;
      if (filterMode === 'veg' && !item.vegetarian) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.subGroup.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery, filterMode]);

  const grouped = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const item of filteredItems) {
      const list = map.get(item.subGroup) ?? [];
      list.push(item);
      map.set(item.subGroup, list);
    }
    return Array.from(map.entries());
  }, [filteredItems]);

  return (
    <section
      id="menu"
      className="relative py-24 md:py-32 bg-parchment-grain text-[#1B140F] border-b border-[#1B140F]/10"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E2A2B]">
            Kitchen Menu · Cooked to Order
          </p>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-semibold text-[#1B140F] leading-[0.98]">
            The <span className="italic font-medium text-[#8C6118]">Lahori Texas</span> Table
          </h2>
          <BrassDivider tone="light" className="mt-5 justify-center" />
          <p className="mt-4 text-[15px] text-[#564A3E] leading-relaxed">
            Every price matches our Columbus kitchen menu. Add dishes to your order bag and send
            your pickup order straight to our WhatsApp counter in one tap.
          </p>
        </div>

        {/* Visual Category Preview Banner (changes when browsing a specific category) */}
        {activeCategory !== 'all' ? (
          <div className="mb-8 rounded-2xl overflow-hidden border border-[#1B140F]/12 bg-[#16100C] text-[#F5EFE4] grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-4 aspect-[16/9] md:aspect-auto md:h-40 overflow-hidden">
              <img
                src={activeCategoryMeta.image}
                alt={activeCategoryMeta.label}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-8 p-6 md:px-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#EBC47A]">
                {filteredItems.length} {filteredItems.length === 1 ? 'Dish' : 'Dishes'} Available
              </p>
              <h3 className="mt-1 font-display text-3xl text-[#FBF6EC]">
                {activeCategoryMeta.label}
              </h3>
              <p className="mt-1 text-sm text-[#CBBFAB]">{activeCategoryMeta.description}</p>
            </div>
          </div>
        ) : null}

        {/* Search + Filter Controls */}
        <div className="bg-[#EFE6D4]/85 backdrop-blur-md border border-[#1B140F]/12 rounded-2xl p-4 md:p-5 mb-10 sticky top-[68px] md:top-[74px] z-30 shadow-[0_10px_30px_rgba(27,20,15,0.08)]">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            {/* Search Input */}
            <div className="relative flex-1 lg:max-w-xs">
              <Search className="w-4 h-4 text-[#6B5D4F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search karahi, naan, biryani..."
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

            {/* Filter Toggle Chips */}
            <div className="flex items-center gap-2 shrink-0">
              {[
                { id: 'all' as const, label: 'All Dishes' },
                { id: 'popular' as const, label: 'Most Loved', icon: Star },
                { id: 'veg' as const, label: 'Vegetarian', icon: Leaf },
              ].map(({ id, label, icon: Icon }) => {
                const active = filterMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFilterMode(id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border whitespace-nowrap ${
                      active
                        ? 'bg-[#1B140F] text-[#F7F1E5] border-[#1B140F]'
                        : 'bg-[#FBF7EE] text-[#4E4237] border-[#1B140F]/14 hover:border-[#8C6118]'
                    }`}
                  >
                    {Icon ? <Icon className="w-3.5 h-3.5" /> : null}
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal Category Pills */}
          <div className="mt-4 pt-3.5 border-t border-[#1B140F]/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {MENU_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.13em] transition-all cursor-pointer whitespace-nowrap border ${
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

        {/* Printed Menu Grid */}
        {grouped.length === 0 ? (
          <div className="py-20 text-center rounded-2xl border border-dashed border-[#1B140F]/20 bg-[#FBF7EE]/60">
            <p className="font-display text-3xl text-[#1B140F]">No matching dishes found</p>
            <p className="mt-2 text-sm text-[#635649]">
              Try clearing your search or switching back to all dishes.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setFilterMode('all');
                setActiveCategory('all');
              }}
              className="mt-5 px-5 py-2.5 rounded-full bg-[#1B140F] text-[#F7F1E5] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {grouped.map(([subGroup, items]) => (
              <div key={subGroup}>
                <div className="flex items-center gap-4 mb-6">
                  <h3 className="font-display text-3xl md:text-[34px] font-semibold text-[#1B140F] leading-none">
                    {subGroup}
                  </h3>
                  <span className="h-px flex-1 bg-[#1B140F]/15" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C6118] tabular-nums">
                    {items.length} {items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
                  {items.map((item) => {
                    const qtyInCart = cart[item.id]?.quantity ?? 0;
                    const outOfStock = item.inStock === false;
                    return (
                      <div
                        key={`${subGroup}-${item.id}`}
                        className={`group rounded-2xl p-4 sm:p-5 border transition-all ${
                          outOfStock
                            ? 'bg-[#EDE5D6]/50 border-[#1B140F]/8 opacity-70'
                            : 'bg-[#FBF7EE]/85 border-[#1B140F]/10 hover:border-[#A67322]/45 hover:shadow-[0_8px_24px_rgba(27,20,15,0.06)]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline gap-2">
                              <h4 className="font-display text-[22px] font-semibold text-[#1B140F] leading-tight">
                                {item.name}
                              </h4>
                              {item.unit ? (
                                <span className="text-[11px] font-medium text-[#7A6B5C] shrink-0">
                                  ({item.unit})
                                </span>
                              ) : null}
                              <span className="hidden sm:block flex-1 h-3 menu-leader min-w-[16px]" />
                            </div>

                            <div className="mt-1.5 flex flex-wrap items-center gap-2">
                              {item.popular ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D49B3E]/18 text-[#7C5312] text-[10px] font-semibold uppercase tracking-[0.12em]">
                                  <Star className="w-2.5 h-2.5 fill-current" />
                                  Popular
                                </span>
                              ) : null}
                              {item.vegetarian ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1E4D3B]/12 text-[#1E4D3B] text-[10px] font-semibold uppercase tracking-[0.12em]">
                                  <Leaf className="w-2.5 h-2.5" />
                                  Veg
                                </span>
                              ) : null}
                              {item.spiceLevel && item.spiceLevel > 0 ? (
                                <span
                                  className="inline-flex items-center gap-0.5"
                                  title={`Spice level ${item.spiceLevel}/3`}
                                >
                                  {Array.from({ length: item.spiceLevel }).map((_, i) => (
                                    <Flame
                                      key={i}
                                      className="w-3 h-3 text-[#9E2A2B] fill-[#9E2A2B]"
                                    />
                                  ))}
                                </span>
                              ) : null}
                              {outOfStock ? (
                                <span className="px-2 py-0.5 rounded-full bg-[#9E2A2B]/12 text-[#9E2A2B] text-[10px] font-semibold uppercase tracking-[0.12em]">
                                  Temporarily Out
                                </span>
                              ) : null}
                            </div>

                            <p className="mt-2 text-[13px] leading-relaxed text-[#5B4F42]">
                              {item.description}
                            </p>
                          </div>

                          <div className="flex flex-col items-end justify-between gap-3 shrink-0">
                            <span className="font-sans text-[16px] font-bold text-[#1B140F] tabular-nums">
                              ${item.price.toFixed(2)}
                            </span>

                            {outOfStock ? (
                              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7D7062]">
                                Ask Kitchen
                              </span>
                            ) : qtyInCart > 0 ? (
                              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1B140F] text-[#FBF6EC] p-1">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.id, -1)}
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  className="w-6 h-6 rounded-full hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="min-w-[18px] text-center text-xs font-semibold tabular-nums">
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
                                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-[#1B140F]/22 hover:border-[#9E2A2B] hover:bg-[#9E2A2B] text-[#1B140F] hover:text-[#FBF6EC] text-[11px] font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                                Add
                              </button>
                            )}
                          </div>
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
