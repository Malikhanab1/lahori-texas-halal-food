import { Flame, MapPin, ShieldCheck, Utensils } from 'lucide-react';
import { CornerFretwork } from './BrandCrest';
import { RESTAURANT } from '../data/restaurant';

export function IntroAndPillars() {
  return (
    <>
      {/* Band 1: Notched Architectural Strip (replaces newsletter box with real WhatsApp Community & Booking) */}
      <section className="bg-black border-b border-[#C28A36] py-14 px-5 inner-frame">
        <div className="max-w-3xl mx-auto notched-box px-6 sm:px-10 py-9 text-center">
          <span className="notched-box-corner notched-box-tl" />
          <span className="notched-box-corner notched-box-tr" />
          <span className="notched-box-corner notched-box-bl" />
          <span className="notched-box-corner notched-box-br" />

          <p className="font-serif text-[19px] sm:text-[22px] text-[#EFE8DB] leading-snug">
            Join our WhatsApp Community for weekend buffet updates, daily specials & catering.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-stretch justify-center max-w-xl mx-auto">
            <div className="flex-1 px-4 py-3 border border-[#C28A36] bg-[#080405] text-left flex items-center justify-between gap-2">
              <span className="font-display text-xs uppercase tracking-[0.14em] text-[#EFE8DB]/80">
                Lahori Texas Columbus
              </span>
              <span className="font-ui text-[10px] uppercase tracking-[0.14em] text-[#D9A857]">
                Official Updates
              </span>
            </div>
            <a
              href={RESTAURANT.whatsappCommunityUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ochre sm:border-l-0 whitespace-nowrap"
            >
              Join WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Band 2: Editorial Intro Statement */}
      <section className="bg-black border-b border-[#C28A36] py-20 md:py-28 px-5 inner-frame">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-ui text-[11px] uppercase tracking-[0.26em] text-[#D9A857] mb-5">
            • Authentic Desi Halal Dining •
          </p>

          <p className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.35] text-[#EFE8DB] font-normal">
            Warmth in every bite, love in every dish — proud to serve Columbus an extensive menu
            for <span className="italic text-[#D9A857]">Breakfast, Lunch & Dinner</span>: slow-cooked
            Beef Nihari, sizzling Karahi, charcoal BBQ, weekend Desi Ghee Buffet, and freshly baked
            tandoori naan.
          </p>

          <div className="mt-8 w-20 h-px bg-[#C28A36] mx-auto" />

          <p className="mt-6 font-serif italic text-[18px] text-[#EFE8DB]/80">
            Dine In • Takeout • Buffet • Catering
          </p>
          <p className="mt-2 font-display text-[12px] uppercase tracking-[0.16em] text-[#D9A857]">
            {RESTAURANT.address} · {RESTAURANT.phoneDisplay}
          </p>
        </div>
      </section>

      {/* Band 3: 4-Column Quick Pillars Bar with Corner Fretwork at Intersections */}
      <section className="bg-black border-b border-[#C28A36] inner-frame">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {[
            { icon: MapPin, label: 'COLUMBUS, OH', sub: '2432 Sullivant Ave' },
            { icon: ShieldCheck, label: '100% HALAL', sub: 'Fresh Meat Daily' },
            { icon: Flame, label: 'WEEKEND BUFFET', sub: 'Sat & Sun · $16.99' },
            { icon: Utensils, label: 'CATERING', sub: '63 Menu Items' },
          ].map(({ icon: Icon, label, sub }, idx) => (
            <div
              key={label}
              className={`relative py-10 px-6 text-center flex flex-col items-center justify-center ${
                idx < 3 ? 'lg:border-r border-[#C28A36]' : ''
              } ${idx % 2 === 0 ? 'border-r lg:border-r border-[#C28A36]' : ''} ${
                idx < 2 ? 'border-b lg:border-b-0 border-[#C28A36]' : ''
              }`}
            >
              <CornerFretwork className="absolute top-0 left-0 w-5 h-5 opacity-75" />
              <CornerFretwork className="absolute top-0 right-0 w-5 h-5 opacity-75" flipX />
              <Icon className="w-5 h-5 text-[#D9A857] mb-3" strokeWidth={1.5} />
              <p className="font-display text-[13px] uppercase tracking-[0.18em] text-[#EFE8DB]">
                {label}
              </p>
              <p className="mt-1 font-serif italic text-[14px] text-[#EFE8DB]/68">{sub}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
