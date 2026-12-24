import { ArrowRight, Plus } from 'lucide-react';
import { SpiceRule } from './BrandCrest';
import { MENU_ITEMS, SIGNATURE_DISHES, type MenuItem } from '../data/menu';

interface SignatureShowcaseProps {
  onAddToCart: (item: MenuItem) => void;
}

export function SignatureShowcase({ onAddToCart }: SignatureShowcaseProps) {
  const dishes = SIGNATURE_DISHES.map((sig) => ({
    ...sig,
    item: MENU_ITEMS.find((m) => m.id === sig.menuId)!,
  }));

  return (
    <section id="featured" className="py-20 md:py-28 bg-[#FAF4E8] border-b border-[#0F3B2A]/10">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B8292F]">
              From Our Kitchen
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl font-bold text-[#0F3B2A] leading-tight">
              Crowd-Favorite <span className="italic font-semibold text-[#B8292F]">Dishes</span>
            </h2>
            <SpiceRule className="mt-4" />
          </div>

          <a
            href="#menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F3B2A] hover:text-[#B8292F] transition-colors"
          >
            See All 63 Menu Items
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Distinct Mughal Arch-Crowned 3x2 Dish Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {dishes.map((entry) => (
            <article
              key={entry.item.id}
              className="group bg-[#FFFDF9] rounded-2xl border border-[#0F3B2A]/10 overflow-hidden shadow-[0_8px_28px_rgba(15,59,42,0.06)] hover:shadow-[0_16px_38px_rgba(15,59,42,0.12)] transition-all flex flex-col"
            >
              <div className="p-3.5 pb-0">
                <div className="relative aspect-[4/3.1] mughal-arch-sm overflow-hidden bg-[#0F3B2A]">
                  <img
                    src={entry.image}
                    alt={entry.item.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#0F3B2A]/90 text-[#F4B94A] text-[10.5px] font-semibold uppercase tracking-[0.14em]">
                    {entry.eyebrow}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-[#0F3B2A] leading-snug">
                      {entry.item.name}
                    </h3>
                    <span className="text-[16px] font-bold text-[#B8292F] tabular-nums shrink-0">
                      ${entry.item.price.toFixed(2)}
                    </span>
                  </div>
                  {entry.item.description ? (
                    <p className="mt-1.5 text-[13.5px] text-[#5C5347] leading-relaxed">
                      {entry.item.description}
                    </p>
                  ) : null}
                </div>

                <div className="mt-5 pt-4 border-t border-[#0F3B2A]/8 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#5C5347]">{entry.eyebrow}</span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(entry.item)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0F3B2A] hover:bg-[#B8292F] text-[#FAF4E8] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Bag
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
