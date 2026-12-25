import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Phone, Plus, Printer, Search, ShoppingBag, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  getCategoryItems,
  type MenuCategoryId,
  type MenuItem,
} from '../data/menu';
import { RESTAURANT } from '../data/restaurant';
import type { CartMap } from '../components/FullMenu';

interface MenuPageProps {
  cart: CartMap;
  cartCount: number;
  cartTotal: number;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onOpenCart: () => void;
}

const VISUAL_CATEGORY_CARDS: {
  id: Exclude<MenuCategoryId, 'all'>;
  image: string;
  count: string;
}[] = [
  { id: 'karahi', image: '/images/karahi.jpg', count: '3 items' },
  { id: 'lahori-khabay', image: '/images/beef-nihari.jpg', count: '3 items' },
  { id: 'bbq', image: '/images/bbq-platter.jpg', count: '6 items' },
  { id: 'appetizer', image: '/images/appetizers-chaat.jpg', count: '7 items' },
  { id: 'fast-food-menu', image: '/images/over-rice-crispy.jpg', count: '8 items' },
  { id: 'drinks-and-desserts', image: '/images/chai-desserts.jpg', count: '12 items' },
];

export function MenuPage({
  cart,
  cartCount,
  cartTotal,
  onAddToCart,
  onUpdateQty,
  onOpenCart,
}: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activeMeta = MENU_CATEGORIES.find((c) => c.id === activeCategory)!;

  const grouped = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const cats =
      activeCategory === 'all' ? MENU_CATEGORIES.filter((c) => c.id !== 'all') : [activeMeta];

    return cats
      .map((cat) => ({
        category: cat,
        items: getCategoryItems(cat.id).filter((item) => {
          if (!q) return true;
          return (
            item.name.toLowerCase().includes(q) ||
            (item.description ?? '').toLowerCase().includes(q) ||
            cat.label.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((g) => g.items.length > 0);
  }, [activeCategory, activeMeta, searchQuery]);

  const totalVisible = grouped.reduce((sum, g) => sum + g.items.length, 0);
  const houseFavorites = MENU_ITEMS.filter(
    (m) => m.id === 'beef-nihari' || m.id === 'chicken-biryani'
  );

  const jumpToCategory = (id: MenuCategoryId) => {
    setActiveCategory(id);
    const el = document.getElementById('menu-sheet');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#07130E]">
      <PageHeader
        breadcrumb="Menu"
        eyebrow="Columbus, OH · Complete Kitchen Catalog"
        title={
          <>
            The <span className="italic text-[#E7C073]">Lahori Texas</span> Menu
          </>
        }
        subtitle="All 63 original dishes across 11 categories kept verbatim from lahoridesihalalfood.com — tap + Add on any dish to send a pickup order on WhatsApp."
        image="/images/karahi.jpg"
        actions={
          <>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D4A24C]/45 hover:border-[#E7C073] text-[#E7C073] text-xs font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Menu
            </button>
            <a
              href={`tel:${RESTAURANT.phoneTel}`}
              className="btn-saffron inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.15em]"
            >
              <Phone className="w-3.5 h-3.5" />
              Call to Order
            </a>
          </>
        }
      />

      {/* Visual Category Showcase Strip */}
      <section className="py-12 bg-[#0C1D16] border-b border-[#D4A24C]/20 no-print">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex items-center justify-between mb-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#D4A24C]">
              Quick Category Preview
            </p>
            {activeCategory !== 'all' ? (
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E7C073] hover:underline cursor-pointer"
              >
                Show All 63 →
              </button>
            ) : null}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {VISUAL_CATEGORY_CARDS.map((card, i) => {
              const meta = MENU_CATEGORIES.find((c) => c.id === card.id)!;
              const isActive = activeCategory === card.id;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.45 }}
                  onClick={() => jumpToCategory(card.id)}
                  className={`group relative text-left rounded-2xl overflow-hidden border transition-all cursor-pointer ${
                    isActive
                      ? 'border-[#D4A24C] ring-2 ring-[#D4A24C]/35 scale-[1.02]'
                      : 'border-white/12 hover:border-[#D4A24C]/55'
                  }`}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={card.image}
                      alt={meta.label}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07130E]/92 via-[#07130E]/25 to-transparent" />
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="font-display text-lg text-[#F6F1E7] leading-tight">
                      {meta.label}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#E7C073] mt-0.5">
                      {card.count}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Alabaster Editorial Menu Sheet */}
      <section id="menu-sheet" className="surface-alabaster text-[#161B18] py-16 md:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          {/* Sticky Frosted Search & Category Tabs */}
          <div className="sticky top-[68px] z-30 bg-[#F3ECE0]/94 backdrop-blur-lg rounded-2xl border border-[#161B18]/12 shadow-[0_10px_30px_rgba(7,19,14,0.08)] p-4 md:p-5 mb-12 no-print">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
              <div className="relative flex-1 sm:max-w-md">
                <Search className="w-4 h-4 text-[#696259] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search any dish (Karahi, Nihari, Naan, Chai)..."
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

              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C554C] tabular-nums sm:ml-auto">
                {activeCategory === 'all' && !searchQuery.trim()
                  ? '63 unique items · 11 categories'
                  : `${totalVisible} ${totalVisible === 1 ? 'listing' : 'listings'}`}
              </span>
            </div>

            <div className="flex items-center gap-x-5 gap-y-2 overflow-x-auto md:overflow-visible md:flex-wrap no-scrollbar border-t border-[#161B18]/10 pt-3">
              {MENU_CATEGORIES.map((cat) => {
                const active = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`relative py-2 text-[11px] font-semibold uppercase tracking-[0.13em] transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'text-[#9C2F2B]' : 'text-[#4D473F] hover:text-[#161B18]'
                    }`}
                  >
                    {cat.shortLabel}
                    {active ? (
                      <motion.span
                        layoutId="menuPageCatUnderline"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#9C2F2B]"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* House Favorite Visual Spotlights */}
          {activeCategory === 'all' && !searchQuery.trim() ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
              {houseFavorites.map((fav) => {
                const qty = cart[fav.id]?.quantity ?? 0;
                return (
                  <motion.div
                    key={fav.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55 }}
                    className="rounded-2xl overflow-hidden bg-[#0C1D16] text-[#F2ECE1] border border-[#D4A24C]/35 grid grid-cols-1 sm:grid-cols-12 shadow-[0_18px_45px_rgba(7,19,14,0.16)]"
                  >
                    <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden">
                      <img
                        src={fav.image}
                        alt={fav.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4A24C]">
                          Signature Dish
                        </p>
                        <div className="mt-1 flex items-baseline justify-between gap-2">
                          <h3 className="font-display text-3xl text-[#F6F1E7] leading-tight">
                            {fav.name}
                          </h3>
                          <span className="font-display text-xl text-[#E7C073] tabular-nums">
                            ${fav.price.toFixed(2)}
                          </span>
                        </div>
                        {fav.description ? (
                          <p className="mt-2 text-sm text-[#C6D1CA] font-light">{fav.description}</p>
                        ) : null}
                      </div>

                      <div className="mt-5">
                        {qty > 0 ? (
                          <div className="inline-flex items-center gap-2 rounded-full bg-[#D4A24C] text-[#07130E] px-2 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(fav.id, -1)}
                              className="w-6 h-6 rounded-full hover:bg-black/10 inline-flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold tabular-nums min-w-[16px] text-center">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(fav.id, 1)}
                              className="w-6 h-6 rounded-full hover:bg-black/10 inline-flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onAddToCart(fav)}
                            className="btn-saffron inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add to Bag
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : null}

          {/* Animated Category Sections */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${searchQuery}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              {grouped.length === 0 ? (
                <div className="py-20 text-center rounded-2xl border border-dashed border-[#161B18]/20">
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
                <div className="space-y-16">
                  {grouped.map(({ category, items }) => (
                    <div key={category.id}>
                      <div className="flex items-baseline gap-4 mb-6">
                        <h2 className="font-display text-3xl md:text-[42px] font-medium text-[#0C1D16] leading-none">
                          {category.label}
                        </h2>
                        <span className="h-px flex-1 bg-[#161B18]/18" />
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9C2F2B] tabular-nums">
                          {items.length} {items.length === 1 ? 'item' : 'items'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
                        {items.map((item) => {
                          const qty = cart[item.id]?.quantity ?? 0;
                          const outOfStock = item.inStock === false;
                          return (
                            <div
                              key={`${category.id}-${item.id}`}
                              className={`py-4 px-3 -mx-3 rounded-xl border-b border-[#161B18]/10 hover:bg-[#FAF6EF] flex items-center justify-between gap-4 transition-colors ${
                                outOfStock ? 'opacity-60' : ''
                              }`}
                            >
                              <div className="min-w-0 flex-1 flex items-center gap-3.5">
                                {item.image ? (
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    loading="lazy"
                                    className="hidden sm:block w-14 h-14 rounded-xl object-cover border border-[#161B18]/10 shrink-0"
                                  />
                                ) : null}
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-baseline gap-2.5">
                                    <h3 className="font-display text-[22px] font-medium text-[#161B18] leading-snug">
                                      {item.name}
                                    </h3>
                                    {outOfStock ? (
                                      <span className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#9C2F2B] border border-[#9C2F2B]/40 px-2 py-0.5 rounded-full shrink-0">
                                        Out of stock
                                      </span>
                                    ) : null}
                                    <span className="hidden lg:block flex-1 h-3 menu-leader min-w-[14px]" />
                                  </div>
                                  {item.description ? (
                                    <p className="mt-0.5 text-[13px] text-[#5C554C] font-light">
                                      {item.description}
                                    </p>
                                  ) : null}
                                </div>
                              </div>

                              <div className="flex items-center gap-3 shrink-0">
                                <span className="text-[15.5px] font-semibold text-[#9C2F2B] tabular-nums">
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
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Floating Bottom Order Bar when bag has items */}
      <AnimatePresence>
        {cartCount > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 28 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 no-print"
          >
            <button
              type="button"
              onClick={onOpenCart}
              className="btn-saffron inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] shadow-[0_18px_45px_rgba(0,0,0,0.45)] cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>View Order Bag ({cartCount})</span>
              <span className="pl-3 border-l border-[#07130E]/25 tabular-nums">
                ${cartTotal.toFixed(2)}
              </span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
