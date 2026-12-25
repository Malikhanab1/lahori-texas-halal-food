import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { SaffronRule } from './BrandCrest';
import { MENU_ITEMS, SIGNATURE_DISHES, type MenuItem } from '../data/menu';

interface SignatureShowcaseProps {
  onAddToCart: (item: MenuItem) => void;
}

export function SignatureShowcase({ onAddToCart }: SignatureShowcaseProps) {
  const slides = SIGNATURE_DISHES.map((sig) => ({
    ...sig,
    item: MENU_ITEMS.find((m) => m.id === sig.menuId)!,
  }));

  const [activeIndex, setActiveIndex] = useState(0);
  const total = slides.length;
  const prevIdx = (activeIndex - 1 + total) % total;
  const nextIdx = (activeIndex + 1) % total;

  const active = slides[activeIndex];
  const prev = slides[prevIdx];
  const next = slides[nextIdx];

  return (
    <section
      id="featured"
      className="relative bg-[#0C1D16] py-24 md:py-32 px-5 border-b border-[#D4A24C]/18 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4A24C]">
              House Signatures
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-6xl font-medium text-[#F6F1E7] leading-[0.98]">
              Featured <span className="italic text-[#E7C073]">Selections</span>
            </h2>
            <SaffronRule className="mt-5 max-w-[160px]" />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveIndex(prevIdx)}
              aria-label="Previous dish"
              className="w-11 h-11 rounded-full border border-[#D4A24C]/40 hover:bg-[#D4A24C] text-[#E7C073] hover:text-[#07130E] inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-medium tabular-nums text-[#C6D1CA] min-w-[42px] text-center">
              0{activeIndex + 1} / 0{total}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(nextIdx)}
              aria-label="Next dish"
              className="w-11 h-11 rounded-full border border-[#D4A24C]/40 hover:bg-[#D4A24C] text-[#E7C073] hover:text-[#07130E] inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Animated 3-Card Editorial Spotlight Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Preview Card */}
          <button
            type="button"
            onClick={() => setActiveIndex(prevIdx)}
            className="hidden lg:block lg:col-span-3 text-left opacity-45 hover:opacity-80 transition-opacity cursor-pointer group"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10">
              <img
                src={prev.image}
                alt={prev.item.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-[#D4A24C]">
              {prev.eyebrow}
            </p>
            <p className="font-display text-xl text-[#F2ECE1]">{prev.item.name}</p>
          </button>

          {/* Center Animated Hero Card */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.item.id}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl overflow-hidden bg-[#07130E] border border-[#D4A24C]/35 shadow-[0_28px_70px_rgba(0,0,0,0.45)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={active.image}
                    alt={active.item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07130E] via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#07130E]/80 backdrop-blur-md border border-[#D4A24C]/40 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E7C073]">
                    {active.eyebrow}
                  </span>
                </div>

                <div className="p-7 md:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                  <div>
                    <h3 className="font-display text-3xl md:text-4xl font-medium text-[#F6F1E7] leading-tight">
                      {active.item.name}
                    </h3>
                    {active.item.description ? (
                      <p className="mt-2 text-sm text-[#B7C4BC] font-light max-w-md">
                        {active.item.description}
                      </p>
                    ) : null}
                    <p className="mt-2 font-display text-2xl text-[#E7C073] tabular-nums">
                      ${active.item.price.toFixed(2)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(active.item)}
                    className="btn-saffron inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Bag
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Right Preview Card */}
          <button
            type="button"
            onClick={() => setActiveIndex(nextIdx)}
            className="hidden lg:block lg:col-span-3 text-left opacity-45 hover:opacity-80 transition-opacity cursor-pointer group"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10">
              <img
                src={next.image}
                alt={next.item.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-[#D4A24C]">
              {next.eyebrow}
            </p>
            <p className="font-display text-xl text-[#F2ECE1]">{next.item.name}</p>
          </button>
        </div>

        {/* Minimal Sliding Indicator Dots */}
        <div className="mt-10 flex items-center justify-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${s.item.name}`}
              className="relative py-2 px-1 cursor-pointer"
            >
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  idx === activeIndex ? 'w-10 bg-[#D4A24C]' : 'w-4 bg-white/25 hover:bg-white/45'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
