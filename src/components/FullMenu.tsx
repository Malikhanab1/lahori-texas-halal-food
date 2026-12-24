import { useMemo, useState } from 'react';
import { Minus, Plus, Printer, Search, X } from 'lucide-react';
import { MedallionDivider, StarEmblem } from './BrandCrest';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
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
  const featuredCallouts = MENU_ITEMS.filter(
    (m) => m.id === 'beef-nihari' || m.id === 'chicken-biryani'
  );

  return (
    <section id="menu" className="bg-black border-b border-[#C28A36] py-20 md:py-28 px-4 sm:px-6 inner-frame">
      {/* Dark Header Hero above Parchment Sheet (exact Dera Khyber /menu rhythm) */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <div className="flex items-center justify-center gap-4 sm:gap-5 mb-4">
          <span className="font-display text-2xl sm:text-4xl tracking-[0.18em] uppercase text-[#EFE8DB]">
            Lahori
          </span>
          <StarEmblem variant="white" className="w-11 h-11 sm:w-14 sm:h-14 shrink-0" />
          <span className="font-display text-2xl sm:text-4xl tracking-[0.18em] uppercase text-[#EFE8DB]">
            Texas
          </span>
        </div>
        <p className="font-ui text-[11px] uppercase tracking-[0.26em] text-[#D9A857]">
          Columbus, OH · Complete Menu
        </p>
        <p className="mt-2 font-serif italic text-[17px] text-[#EFE8DB]/80">
          {RESTAURANT.address} ·{' '}
          <a href={`tel:${RESTAURANT.phoneTel}`} className="text-[#D9A857] underline underline-offset-4">
            {RESTAURANT.phoneDisplay}
          </a>
        </p>
      </div>

      {/* Signature Double-Bordered Emerald & Cream Parchment Sheet */}
      <div className="max-w-6xl mx-auto menu-parchment shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
        <div className="menu-parchment-inner">
          {/* Corner Dots */}
          <span className="plaque-dot plaque-dot-tl !bg-[#1E4D2E]" />
          <span className="plaque-dot plaque-dot-tr !bg-[#1E4D2E]" />
          <span className="plaque-dot plaque-dot-bl !bg-[#1E4D2E]" />
          <span className="plaque-dot plaque-dot-br !bg-[#1E4D2E]" />

          {/* Top Verbatim Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5">
            {MENU_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`font-display text-[11.5px] uppercase tracking-[0.14em] pb-1 transition-colors cursor-pointer whitespace-nowrap border-b-2 ${
                    active
                      ? 'text-[#6E1420] border-[#6E1420]'
                      : 'text-[#3A322A] border-transparent hover:text-[#6E1420]'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>

          <MedallionDivider variant="white" className="my-7 max-w-3xl mx-auto" />

          {/* Search & Utility Bar */}
          <div className="max-w-2xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#8C6118] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes (e.g., Nihari, Biryani, Naan, Karahi)..."
                aria-label="Search menu items"
                className="w-full pl-10 pr-9 py-2.5 bg-[#F6F1E7] border border-[#C28A36] text-sm font-serif text-[#141210] placeholder:text-[#7A6C5E] focus:outline-none focus:border-[#6E1420]"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E1420] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}
            </div>
            <div className="flex items-center justify-center gap-4 text-[11px] font-display uppercase tracking-[0.14em] text-[#6E1420] shrink-0">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 hover:text-[#141210] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Menu
              </button>
              <span className="text-[#C28A36]">|</span>
              <a href={`tel:${RESTAURANT.phoneTel}`} className="hover:text-[#141210]">
                Call to Order
              </a>
            </div>
          </div>

          <p className="text-center font-serif italic text-[14.5px] text-[#5B4E40] mb-10">
            {activeCategory === 'all' && !searchQuery.trim()
              ? 'All 63 menu items across 11 original categories kept exactly as offered at lahoridesihalalfood.com.'
              : `Showing ${totalVisible} ${totalVisible === 1 ? 'listing' : 'listings'}`}
          </p>

          {/* Featured Double-Gold Callout Boxes (only when viewing All with no search) */}
          {activeCategory === 'all' && !searchQuery.trim() ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
              {featuredCallouts.map((item) => {
                const qty = cart[item.id]?.quantity ?? 0;
                return (
                  <div key={item.id} className="menu-callout-box">
                    <div className="menu-callout-box-inner text-center">
                      <p className="font-ui text-[9.5px] uppercase tracking-[0.24em] text-[#9E6E1E]">
                        House Favorite
                      </p>
                      <h4 className="mt-1.5 font-display text-2xl text-[#6E1420]">
                        {item.name}
                        <span className="mx-2 text-[#C28A36]">|</span>
                        <span className="text-[#A67322]">${item.price.toFixed(2)}</span>
                      </h4>
                      {item.description ? (
                        <p className="mt-1.5 font-serif text-[16px] text-[#3B332C]">
                          {item.description}
                        </p>
                      ) : null}
                      <div className="mt-4">
                        {qty > 0 ? (
                          <div className="inline-flex items-center gap-2 border border-[#141210] bg-[#141210] text-[#EFE8DB] px-2 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="cursor-pointer px-1"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-display tabular-nums min-w-[16px]">{qty}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="cursor-pointer px-1 text-[#D9A857]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onAddToCart(item)}
                            className="font-display text-[11px] uppercase tracking-[0.16em] px-5 py-1.5 border border-[#6E1420] text-[#6E1420] hover:bg-[#6E1420] hover:text-[#EFE8DB] transition-colors cursor-pointer"
                          >
                            + Add to Bag
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}

          {/* Exact Verbatim Categories & 2-Column Editorial Rows */}
          {grouped.length === 0 ? (
            <div className="py-16 text-center border border-dashed border-[#C28A36]">
              <p className="font-display text-2xl text-[#6E1420]">No matching dishes found</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="mt-4 btn-ochre"
              >
                Reset Menu
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {grouped.map(({ category, items }) => (
                <div key={category.id}>
                  {/* Centered Crimson Category Heading Flanking Dotted Gold Rules */}
                  <div className="flex items-center gap-4 mb-6">
                    <span className="dotted-gold-rule flex-1" />
                    <div className="text-center px-2">
                      <h3 className="font-display text-2xl md:text-3xl text-[#6E1420] leading-none">
                        {category.label}
                      </h3>
                      <p className="mt-1 font-ui text-[9px] uppercase tracking-[0.22em] text-[#9E6E1E]">
                        {items.length} {items.length === 1 ? 'item' : 'items'}
                      </p>
                    </div>
                    <span className="dotted-gold-rule flex-1" />
                  </div>

                  {/* Clean 2-Column Fine-Dining Menu Rows */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0">
                    {items.map((item) => {
                      const qty = cart[item.id]?.quantity ?? 0;
                      const outOfStock = item.inStock === false;
                      return (
                        <div
                          key={`${category.id}-${item.id}`}
                          className={`py-4 border-b border-[#C28A36]/35 flex items-start justify-between gap-4 ${
                            outOfStock ? 'opacity-65' : ''
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline flex-wrap gap-2">
                              <h4 className="font-display text-[17.5px] text-[#141210] leading-snug">
                                {item.name}
                              </h4>
                              {outOfStock ? (
                                <span className="font-ui text-[9.5px] uppercase tracking-[0.14em] text-[#6E1420] border border-[#6E1420]/40 px-1.5 py-0.5">
                                  Out of stock
                                </span>
                              ) : null}
                            </div>
                            {item.description ? (
                              <p className="mt-0.5 font-serif text-[15.5px] text-[#4C4238] leading-snug">
                                {item.description}
                              </p>
                            ) : null}
                          </div>

                          <div className="flex items-center gap-3 shrink-0 pt-0.5">
                            <span className="font-display text-[16px] text-[#9E6E1E] tabular-nums">
                              ${item.price.toFixed(2)}
                            </span>

                            {outOfStock ? (
                              <span className="font-ui text-[9.5px] uppercase tracking-[0.1em] text-[#7D7062] w-[54px] text-center">
                                N/A
                              </span>
                            ) : qty > 0 ? (
                              <div className="inline-flex items-center gap-1 bg-[#141210] text-[#EFE8DB] px-1.5 py-0.5">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.id, -1)}
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  className="cursor-pointer px-0.5"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-[11px] font-display tabular-nums min-w-[14px] text-center">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.id, 1)}
                                  aria-label={`Increase quantity of ${item.name}`}
                                  className="cursor-pointer px-0.5 text-[#D9A857]"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onAddToCart(item)}
                                aria-label={`Add ${item.name}`}
                                className="inline-flex items-center gap-0.5 px-2.5 py-1 border border-[#C28A36] hover:bg-[#6E1420] hover:border-[#6E1420] text-[#6E1420] hover:text-[#EFE8DB] font-display text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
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
      </div>
    </section>
  );
}
