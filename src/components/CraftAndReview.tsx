import { motion } from 'framer-motion';
import { ExternalLink, Quote, Star } from 'lucide-react';
import { SaffronRule } from './BrandCrest';
import { INGREDIENT_PILLARS, RESTAURANT, VERIFIED_REVIEW } from '../data/restaurant';

export function CraftAndReview() {
  return (
    <section
      id="craft"
      className="relative bg-[#0C1D16] surface-grain py-24 md:py-32 border-y border-[#D4A24C]/18"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Visual & Verified Review */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#D4A24C]/28 shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
              <img
                src="/images/over-rice-crispy.jpg"
                alt="Crispy halal chicken wings and spiced over-rice platter"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="rounded-2xl p-7 bg-[#07130E] border border-[#D4A24C]/30">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: VERIFIED_REVIEW.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#D4A24C] fill-[#D4A24C]" />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-[#D4A24C]/35" />
              </div>
              <p className="font-display italic text-[20px] leading-snug text-[#F2ECE1]">
                “{VERIFIED_REVIEW.quote}”
              </p>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#F6F1E7]">{VERIFIED_REVIEW.author}</p>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#D4A24C]">
                    Verified {VERIFIED_REVIEW.source}
                  </p>
                </div>
                <a
                  href={RESTAURANT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#E7C073] hover:text-[#F2ECE1]"
                >
                  Rate Us
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Story & Ingredients */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4A24C]">
              Our Craft & Promise
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-6xl font-medium text-[#F6F1E7] leading-[1.02]">
              We Are Your <span className="italic text-[#E7C073]">Favourite</span> Restaurant
            </h2>
            <SaffronRule className="mt-5 max-w-[180px]" />
            <p className="mt-5 text-[16px] leading-relaxed text-[#C9D3CD] font-light max-w-2xl">
              We are very proud of our extensive delicious menu for Breakfast, Lunch & Dinner. Where
              every meal is a masterpiece — creating memories and traditional spice innovation.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INGREDIENT_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="p-5 rounded-2xl bg-[#07130E]/75 border border-[#D4A24C]/18 hover:border-[#D4A24C]/45 transition-colors"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4A24C]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl text-[#F6F1E7] font-medium">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#9AA8A0] font-light">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
