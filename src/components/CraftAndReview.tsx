import { ExternalLink, Quote, Star } from 'lucide-react';
import { SpiceRule } from './BrandCrest';
import { INGREDIENT_PILLARS, RESTAURANT, VERIFIED_REVIEW } from '../data/restaurant';

export function CraftAndReview() {
  return (
    <section id="craft" className="py-20 md:py-28 bg-[#F2E8D5] border-b border-[#0F3B2A]/10">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Overlapping Arch Photo Collage */}
          <div className="lg:col-span-5 relative flex flex-col gap-5">
            <div className="aspect-[4/3] mughal-arch-sm overflow-hidden border-4 border-[#FFFDF9] shadow-[0_18px_40px_rgba(15,59,42,0.16)] bg-[#0F3B2A]">
              <img
                src="/images/over-rice-crispy.jpg"
                alt="Crispy halal fried chicken wings and spiced over-rice platter"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Verified Guest Review Card */}
            <div className="rounded-2xl p-6 bg-[#FFFDF9] border border-[#0F3B2A]/12 shadow-[0_14px_34px_rgba(15,59,42,0.1)]">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: VERIFIED_REVIEW.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#E8A028] fill-[#E8A028]" />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-[#B8292F]/35" />
              </div>
              <p className="font-display italic text-[18px] leading-snug text-[#1D1B18]">
                “{VERIFIED_REVIEW.quote}”
              </p>
              <div className="mt-5 pt-4 border-t border-[#0F3B2A]/10 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[#0F3B2A]">{VERIFIED_REVIEW.author}</p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8292F]">
                    Verified {VERIFIED_REVIEW.source}
                  </p>
                </div>
                <a
                  href={RESTAURANT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F3B2A] hover:text-[#B8292F]"
                >
                  Rate Us
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Story & Real Ingredient Pillars */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#B8292F]">
              About Lahori Texas
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl font-bold text-[#0F3B2A] leading-tight">
              We Are Your <span className="italic font-semibold text-[#B8292F]">Favourite</span>{' '}
              Restaurant
            </h2>
            <SpiceRule className="mt-4" />
            <p className="mt-5 text-[16px] leading-relaxed text-[#4B4339] max-w-2xl">
              We are very proud of our extensive delicious menu for Breakfast, Lunch & Dinner. Where
              every meal is a masterpiece — creating memories and traditional spice innovation. We
              don’t just serve meals, we craft experiences beyond the plate.
            </p>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INGREDIENT_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#0F3B2A]/10"
                >
                  <span className="inline-block px-2 py-0.5 rounded-full bg-[#E8A028]/20 text-[#8E5B08] text-[10px] font-bold">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0F3B2A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#5C5347]">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
