import { motion } from 'framer-motion';
import { ArrowRight, Flame, Plus } from 'lucide-react';
import { BrassDivider } from './BrandCrest';
import { MENU_ITEMS, SIGNATURE_DISHES, type MenuItem } from '../data/menu';

interface SignatureShowcaseProps {
  onAddToCart: (item: MenuItem) => void;
}

export function SignatureShowcase({ onAddToCart }: SignatureShowcaseProps) {
  const signatures = SIGNATURE_DISHES.map((sig) => {
    const item = MENU_ITEMS.find((m) => m.id === sig.menuId)!;
    return { ...sig, item };
  });

  return (
    <section id="signatures" className="relative py-24 md:py-32 bg-[#0E0A08] bg-jali-dark">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-18">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D49B3E]">
              House Signatures
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-6xl font-medium text-[#FBF6EC] leading-[0.98]">
              Dishes Worth <span className="italic text-[#EBC47A]">Crossing Town</span> For
            </h2>
            <BrassDivider className="mt-5 max-w-[180px]" />
          </div>

          <a
            href="#menu"
            className="group inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.18em] text-[#EBC47A] hover:text-[#F5EFE4] transition-colors self-start md:self-auto"
          >
            <span>View All 63 Menu Items</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Editorial Asymmetric Grid — zero orphans across all breakpoints */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {signatures.slice(0, 5).map((sig, idx) => (
            <motion.article
              key={sig.item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative flex flex-col rounded-2xl overflow-hidden bg-[#16100C] border border-[#D49B3E]/18 hover:border-[#D49B3E]/50 transition-all duration-500 ${
                sig.featured ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  sig.featured ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={sig.image}
                  alt={sig.item.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16100C] via-[#16100C]/20 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#0E0A08]/80 backdrop-blur-md border border-[#D49B3E]/35 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#EBC47A]">
                    {sig.eyebrow}
                  </span>
                  {sig.item.spiceLevel && sig.item.spiceLevel > 0 ? (
                    <span
                      className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full bg-[#0E0A08]/75 backdrop-blur-md border border-white/10"
                      title={`Spice level: ${sig.item.spiceLevel} of 3`}
                    >
                      {Array.from({ length: sig.item.spiceLevel }).map((_, i) => (
                        <Flame key={i} className="w-3 h-3 text-[#C13B35] fill-[#C13B35]" />
                      ))}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl md:text-[28px] font-medium text-[#FBF6EC] leading-tight">
                      {sig.item.name}
                    </h3>
                    <span className="font-sans text-[15px] font-semibold text-[#EBC47A] tabular-nums shrink-0">
                      ${sig.item.price.toFixed(2)}
                      {sig.item.unit ? (
                        <span className="text-[11px] font-normal text-[#A99C8B] ml-1">
                          / {sig.item.unit}
                        </span>
                      ) : null}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#B9AC9A] font-light">
                    {sig.note}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between gap-3">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#A99C8B]">
                    {sig.item.subGroup}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(sig.item)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D49B3E]/12 hover:bg-[#D49B3E] text-[#EBC47A] hover:text-[#0E0A08] border border-[#D49B3E]/35 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Bag
                  </button>
                </div>
              </div>
            </motion.article>
          ))}

          {/* Full-width horizontal Sweet Finale strip (6th card) */}
          {(() => {
            const finale = signatures[5];
            return (
              <motion.article
                key={finale.item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group md:col-span-2 lg:col-span-3 rounded-2xl overflow-hidden bg-[#16100C] border border-[#D49B3E]/22 hover:border-[#D49B3E]/55 transition-all duration-500 grid grid-cols-1 md:grid-cols-12"
              >
                <div className="relative md:col-span-6 aspect-[16/10] md:aspect-auto md:min-h-[290px] overflow-hidden">
                  <img
                    src={finale.image}
                    alt="Special Lahori Chai, Gulab Jamun, Ras Malai, and Mango Lassi"
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#16100C]/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#16100C]" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0E0A08]/80 backdrop-blur-md border border-[#D49B3E]/35 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#EBC47A]">
                    {finale.eyebrow}
                  </span>
                </div>

                <div className="md:col-span-6 p-7 md:p-10 flex flex-col justify-center">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D49B3E]">
                    Chai, Lassi & Royal Sweets
                  </span>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-display text-3xl md:text-4xl font-medium text-[#FBF6EC] leading-tight">
                      {finale.item.name} & Desserts
                    </h3>
                    <span className="font-sans text-lg font-semibold text-[#EBC47A] tabular-nums">
                      From $3.99
                    </span>
                  </div>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#C2B6A5] font-light max-w-lg">
                    {finale.note}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onAddToCart(finale.item)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D49B3E] hover:bg-[#EBC47A] text-[#0E0A08] text-[11px] font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Lahori Chai (${finale.item.price.toFixed(2)})
                    </button>
                    <a
                      href="#menu"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#D49B3E]/35 hover:border-[#EBC47A] text-[#EBC47A] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors"
                    >
                      Explore All Drinks & Sweets →
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
