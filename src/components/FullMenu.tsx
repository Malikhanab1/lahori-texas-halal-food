import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, Printer, Search, X } from 'lucide-react';
import { SaffronRule } from './BrandCrest';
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
    <section id="menu" className="py-24 md:py-32 surface-alabaster text-[#161B18]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9C2F2B]">
            Complete Menu
          </p>
          <h2 className="mt-2 font-display text-4xl md:text-6xl font-medium text-[#161B18] leading-[1.02]">
            The <span className="italic text-[#0C1D16]">Lahori Texas</span> Table
          </h2>
          <SaffronRule tone="light" className="justify-center mt-5" />
          <p className="mt-4 text-[15px] text-[#555049] font-light">
            All 63 menu items, categories, and prices kept verbatim from{' '}
            <strong className="font-medium text-[#161B18]">lahoridesihalalfood.com</strong>.
          </p>
        </motion.div>

        {/* Sleek Search & Category Navigation */}
        <div className="mb-12 border-y border-[#161B18]/12 py-5 no-print">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-5">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="w-4 h-4 text-[#696259] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Karahi, Biryani, Naan, Chai..."
                aria-label="Search menu items"
                className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#FAF6EF] border border-[#161B18]/15 text-sm text-[#161B18] placeholder:text-[#7D756B] focus:outline-none focus:border-[#0C1D16]"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#696259] hover:text-[#9C2F2B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-5 sm:ml-auto text-xs font-medium uppercase tracking-[0.12em]">
              <span className="text-[#5C554C] tabular-nums">
                {activeCategory === 'all' && !searchQuery.trim()
                  ? '63 items · 11 categories'
                  : `${totalVisible} ${totalVisible === 1 ? 'listing' : 'listings'}`}
              </span>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 text-[#0C1D16] hover:text-[#9C2F2B] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print
              </button>
              <a href={`tel:${RESTAURANT.phoneTel}`} className="text-[#9C2F2B] hover:underline">
                Call to Order
              </a>
            </div>
          </div>

          <div className="flex items-center gap-x-5 gap-y-2 overflow-x-auto md:overflow-visible md:flex-wrap no-scrollbar">
            {MENU_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative py-2 text-[11.5px] font-semibold uppercase tracking-[0.13em] transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'text-[#9C2F2B]' : 'text-[#4D473F] hover:text-[#161B18]'
                  }`}
                >
                  {cat.shortLabel}
                  {active ? (
                    <motion.span
                      layoutId="menuCatUnderline"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#9C2F2B]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fine-Dining 2-Column Editorial Printed Menu */}
        {grouped.length === 0 ? (
          <div className="py-16 text-center rounded-2xl border border-dashed border-[#161B18]/20">
            <p className="font-display text-3xl text-[#161B18]">No matching dishes found</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 px-6 py-2.5 rounded-full bg-[#0C1D16] text-[#F2ECE1] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
            >
              Reset Menu
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {grouped.map(({ category, items }) => (
              <div key={category.id}>
                <div className="flex items-baseline gap-4 mb-6">
                  <h3 className="font-display text-3xl md:text-[38px] font-medium text-[#0C1D16] leading-none">
                    {category.label}
                  </h3>
                  <span className="h-px flex-1 bg-[#161B18]/15" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9C2F2B] tabular-nums">
                    {items.length} {items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-1">
                  {items.map((item) => {
                    const qty = cart[item.id]?.quantity ?? 0;
                    const outOfStock = item.inStock === false;
                    return (
                      <div
                        key={`${category.id}-${item.id}`}
                        className={`py-4 border-b border-[#161B18]/10 flex items-start justify-between gap-4 transition-colors hover:border-[#9C2F2B]/35 ${
                          outOfStock ? 'opacity-60' : ''
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2.5">
                            <h4 className="font-display text-[22px] font-medium text-[#161B18] leading-snug">
                              {item.name}
                            </h4>
                            {outOfStock ? (
                              <span className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#9C2F2B] border border-[#9C2F2B]/40 px-2 py-0.5 rounded-full shrink-0">
                                Out of stock
                              </span>
                            ) : null}
                            <span className="hidden sm:block flex-1 h-3 menu-leader min-w-[14px]" />
                          </div>
                          {item.description ? (
                            <p className="mt-1 text-[13px] text-[#5C554C] font-light">
                              {item.description}
                            </p>
                          ) : null}
                        </div>

                        <div className="flex items-center gap-3 shrink-0 pt-0.5">
                          <span className="text-[15px] font-semibold text-[#9C2F2B] tabular-nums">
                            ${item.price.toFixed(2)}
                          </span>

                          {outOfStock ? (
                            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7D756B] w-[54px] text-center">
                              N/A
                            </span>
                          ) : qty > 0 ? (
                            <div className="inline-flex items-center gap-1 rounded-full bg-[#0C1D16] text-[#F2ECE1] p-0.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="w-6 h-6 rounded-full hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="min-w-[16px] text-center text-xs font-semibold tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-6 h-6 rounded-full bg-[#D4A24C] text-[#07130E] inline-flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onAddToCart(item)}
                              aria-label={`Add ${item.name}`}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#161B18]/20 hover:bg-[#0C1D16] hover:border-[#0C1D16] text-[#161B18] hover:text-[#F2ECE1] text-[10.5px] font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer"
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
