import { ExternalLink, Facebook, MessageCircle, Quote, Star } from 'lucide-react';
import { CornerFretwork, MedallionDivider } from './BrandCrest';
import { INGREDIENT_PILLARS, RESTAURANT, VERIFIED_REVIEW } from '../data/restaurant';

export function CraftAndReview() {
  return (
    <section
      id="craft"
      className="bg-crimson-glow border-b border-[#C28A36] py-20 md:py-28 px-5 inner-frame"
    >
      <div className="max-w-6xl mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-ui text-[11px] uppercase tracking-[0.26em] text-[#D9A857]">
            Beyond the Plate — A Journey of Flavors
          </p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-[#EFE8DB] leading-tight">
            Fresh Ingredients & Guest Praise
          </h2>
          <MedallionDivider className="max-w-xs mx-auto mt-6" />
        </div>

        {/* 3x2 Sharp Gold-Bordered Ingredient Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {INGREDIENT_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="relative p-7 bg-[#050203]/90 border border-[#C28A36]/75 hover:border-[#ECC474] transition-colors"
            >
              <CornerFretwork className="absolute bottom-0 right-0 w-5 h-5 opacity-60" flipX flipY />
              <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#D9A857]">
                0{idx + 1} · Quality Promise
              </span>
              <h3 className="mt-2 font-display text-2xl text-[#EFE8DB]">{pillar.title}</h3>
              <p className="mt-2 font-serif text-[16.5px] leading-relaxed text-[#EFE8DB]/78">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Verified Google Review + Official Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 relative border border-[#C28A36] p-1.5 bg-[#050203]">
            <div className="border border-[#C28A36]/55 p-8 md:p-10 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: VERIFIED_REVIEW.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#D9A857] fill-[#D9A857]" />
                    ))}
                  </div>
                  <Quote className="w-7 h-7 text-[#C28A36]/45" />
                </div>
                <p className="font-serif italic text-[21px] md:text-[23px] leading-snug text-[#EFE8DB]">
                  “{VERIFIED_REVIEW.quote}”
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-[#C28A36]/35 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display text-lg text-[#EFE8DB]">{VERIFIED_REVIEW.author}</p>
                  <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#D9A857]">
                    Verified {VERIFIED_REVIEW.source}
                  </p>
                </div>
                <a
                  href={RESTAURANT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold-outline !py-2.5 !px-5 text-xs uppercase tracking-[0.12em]"
                >
                  Rate Us on Google
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-rows-2 gap-6">
            <div className="relative border border-[#C28A36] bg-[#050203] p-7 flex flex-col justify-between">
              <CornerFretwork className="absolute bottom-0 right-0 w-5 h-5 opacity-60" flipX flipY />
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#D9A857]">
                    Official Page
                  </span>
                  <Facebook className="w-4 h-4 text-[#D9A857]" />
                </div>
                <h3 className="mt-2 font-display text-2xl text-[#EFE8DB]">Follow on Facebook</h3>
                <p className="mt-1 font-serif italic text-[16px] text-[#EFE8DB]/78">
                  Daily dishes, buffet hours & community moments.
                </p>
              </div>
              <a
                href={RESTAURANT.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ochre mt-5 w-full uppercase tracking-[0.12em] text-xs"
              >
                Visit Facebook ↗
              </a>
            </div>

            <div className="relative border border-[#C28A36] bg-[#050203] p-7 flex flex-col justify-between">
              <CornerFretwork className="absolute bottom-0 right-0 w-5 h-5 opacity-60" flipX flipY />
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#D9A857]">
                    WhatsApp Group
                  </span>
                  <MessageCircle className="w-4 h-4 text-[#D9A857]" />
                </div>
                <h3 className="mt-2 font-display text-2xl text-[#EFE8DB]">Join the Community</h3>
                <p className="mt-1 font-serif italic text-[16px] text-[#EFE8DB]/78">
                  Direct buffet announcements & Iftaar box bookings.
                </p>
              </div>
              <a
                href={RESTAURANT.whatsappCommunityUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-cream mt-5 w-full uppercase tracking-[0.12em] text-xs"
              >
                Join WhatsApp ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
