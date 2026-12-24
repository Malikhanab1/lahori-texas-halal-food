import { motion } from 'framer-motion';
import { Award, Quote, Star } from 'lucide-react';
import { BrassDivider } from './BrandCrest';
import { INGREDIENT_PILLARS, RESTAURANT, VERIFIED_REVIEW } from '../data/restaurant';

export function CraftAndReview() {
  return (
    <section id="craft" className="relative py-24 md:py-32 bg-[#0E0A08] bg-jali-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Story & Craft Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D49B3E]">
              <Award className="w-3.5 h-3.5" />
              Our Craft & Promise
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-6xl font-medium text-[#FBF6EC] leading-[0.98]">
              Beyond the Plate — <span className="italic text-[#EBC47A]">A Journey of Flavor</span>
            </h2>
            <BrassDivider className="mt-5 max-w-[190px]" />

            <p className="mt-6 text-[16px] leading-relaxed text-[#E3D8C6]/88 font-light max-w-2xl">
              From early-morning nashta to late-evening karahi over shared naan, we are proud to
              serve Columbus an expansive menu for breakfast, lunch, and dinner. We don’t just serve
              meals — we craft memories rooted in Lahore’s timeless spice heritage and warm family
              hospitality.
            </p>

            {/* 6 Fresh Ingredient Pillars */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INGREDIENT_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="p-5 rounded-2xl bg-[#16100C] border border-[#D49B3E]/16 hover:border-[#D49B3E]/40 transition-colors"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D49B3E] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl text-[#FBF6EC] font-medium">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#B2A594] font-light">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Verified Google Review + Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-3xl overflow-hidden border border-[#D49B3E]/25 bg-[#16100C]">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src="/images/over-rice-crispy.jpg"
                  alt="Crispy golden halal fried chicken wings alongside spiced lamb and chicken over rice"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16100C] via-transparent to-transparent" />
                <p className="absolute bottom-4 left-5 text-[11px] uppercase tracking-[0.2em] text-[#EBC47A]">
                  Crispy Halal Favorites & Rice Platters
                </p>
              </div>
            </div>

            {/* Real Verified Guest Quote */}
            <div className="relative rounded-3xl p-7 md:p-8 bg-gradient-to-br from-[#1C140F] to-[#130E0A] border border-[#D49B3E]/30 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
              <Quote className="w-8 h-8 text-[#D49B3E]/35 mb-3" />
              <div className="flex items-center gap-1 mb-4" aria-label="5 out of 5 stars">
                {Array.from({ length: VERIFIED_REVIEW.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#EBC47A] fill-[#EBC47A]" />
                ))}
              </div>
              <p className="font-display italic text-[20px] md:text-[22px] leading-snug text-[#F5EFE4]">
                “{VERIFIED_REVIEW.quote}”
              </p>
              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#FBF6EC]">{VERIFIED_REVIEW.author}</p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#D49B3E]">
                    Verified {VERIFIED_REVIEW.source}
                  </p>
                </div>
                <a
                  href={RESTAURANT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EBC47A] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Rate Us on Google →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
