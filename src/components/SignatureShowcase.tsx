import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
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

  const ordered = [
    { ...slides[prevIdx], role: 'side' as const, idx: prevIdx },
    { ...slides[activeIndex], role: 'center' as const, idx: activeIndex },
    { ...slides[nextIdx], role: 'side' as const, idx: nextIdx },
  ];

  return (
    <section
      id="featured"
      className="bg-black border-b border-[#C28A36] py-20 md:py-28 px-5 inner-frame overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-ui text-[11px] uppercase tracking-[0.26em] text-[#D9A857]">
            Featured Dishes
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl text-[#EFE8DB] leading-tight">
            From slow-cooked Lahori khabay to sizzling charcoal BBQ and chai.
          </h2>
        </div>

        {/* Exact Dera Khyber 3-Card Stage flanked by < and > gold chevrons */}
        <div className="relative flex items-center justify-center gap-4 md:gap-6">
          <button
            type="button"
            onClick={() => setActiveIndex(prevIdx)}
            aria-label="Previous dish"
            className="shrink-0 w-10 h-10 md:w-12 md:h-12 border border-[#C28A36] bg-black hover:bg-[#C28A36]/15 text-[#D9A857] inline-flex items-center justify-center transition-colors cursor-pointer z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 grid grid-cols-1 md:grid-cols-12 items-center gap-5 md:gap-6 max-w-5xl">
            {ordered.map((slide) => {
              const isCenter = slide.role === 'center';
              return (
                <article
                  key={`${slide.role}-${slide.item.id}`}
                  onClick={() => !isCenter && setActiveIndex(slide.idx)}
                  className={`transition-all duration-500 border ${
                    isCenter
                      ? 'md:col-span-6 border-[#C28A36] bg-[#EFE8DB] text-[#141210] shadow-[0_24px_60px_rgba(0,0,0,0.6)] z-10'
                      : 'hidden md:block md:col-span-3 border-[#C28A36]/35 bg-[#0F0708] text-[#EFE8DB] opacity-55 hover:opacity-85 cursor-pointer'
                  }`}
                >
                  <div className={`overflow-hidden ${isCenter ? 'aspect-[4/3]' : 'aspect-[4/3]'}`}>
                    <img
                      src={slide.image}
                      alt={slide.item.name}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>

                  <div className={`${isCenter ? 'p-7 text-center' : 'p-4 text-center'}`}>
                    <p
                      className={`font-ui text-[10px] uppercase tracking-[0.22em] ${
                        isCenter ? 'text-[#6E1420]' : 'text-[#D9A857]'
                      }`}
                    >
                      {slide.eyebrow}
                    </p>
                    <h3
                      className={`mt-2 font-display leading-tight ${
                        isCenter ? 'text-2xl md:text-3xl text-[#141210]' : 'text-lg text-[#EFE8DB]'
                      }`}
                    >
                      {slide.item.name}
                    </h3>
                    <p
                      className={`mt-1.5 font-display tabular-nums ${
                        isCenter ? 'text-lg text-[#9E6E1E]' : 'text-sm text-[#D9A857]'
                      }`}
                    >
                      ${slide.item.price.toFixed(2)}
                    </p>

                    {isCenter ? (
                      <>
                        {slide.item.description ? (
                          <p className="mt-2 font-serif text-[16px] text-[#3B332C]">
                            {slide.item.description}
                          </p>
                        ) : null}
                        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onAddToCart(slide.item);
                            }}
                            className="btn-ochre"
                          >
                            <Plus className="w-4 h-4" />
                            Add to Bag
                          </button>
                          <a
                            href="#menu"
                            className="font-display text-xs uppercase tracking-[0.14em] text-[#6E1420] border-b border-[#6E1420] pb-0.5 hover:text-[#141210]"
                          >
                            Full Menu
                          </a>
                        </div>
                      </>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex(nextIdx)}
            aria-label="Next dish"
            className="shrink-0 w-10 h-10 md:w-12 md:h-12 border border-[#C28A36] bg-black hover:bg-[#C28A36]/15 text-[#D9A857] inline-flex items-center justify-center transition-colors cursor-pointer z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {slides.map((s, idx) => (
            <button
              key={s.item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${s.item.name}`}
              className={`h-1.5 transition-all cursor-pointer ${
                idx === activeIndex ? 'w-8 bg-[#D9A857]' : 'w-2 bg-[#C28A36]/40 hover:bg-[#C28A36]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
