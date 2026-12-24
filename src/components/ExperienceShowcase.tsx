import { useState } from 'react';
import { RESTAURANT } from '../data/restaurant';

const EXPERIENCES = [
  {
    id: 'karahi',
    title: 'Karahi & Lahori Khabay',
    description:
      'Authentic wok-cooked Chicken, Beef, and Goat (Mutton) Karahi by the pound alongside slow-simmered Beef Nihari, Beef Paye, and Goat Paye.',
    ctaLabel: 'Explore Full Menu',
    href: '#menu',
    image: '/images/karahi.jpg',
  },
  {
    id: 'buffet',
    title: 'Weekend Desi Ghee Buffet',
    description:
      'Every Saturday & Sunday from 11 AM to 3 PM — Pakistani food cooked in desi ghee for $16.99 per person: Lahori Payye, Lahori Channa, Beef Nihari, Halwa Puri, Chicken Haleem & Naan.',
    ctaLabel: 'See Buffet Menu',
    href: '#buffet',
    image: '/images/weekend-buffet.jpg',
  },
  {
    id: 'catering',
    title: 'Hospitality & Catering',
    description:
      'We Believe in Serving — Weddings, Nikah Ceremonies, Birthday Parties, Corporate Parties & Aftari across Columbus, OH. Just one call away.',
    ctaLabel: 'Request Catering',
    href: '#catering',
    image: '/images/bbq-platter.jpg',
  },
];

export function ExperienceShowcase() {
  const [activeId, setActiveId] = useState(EXPERIENCES[0].id);
  const current = EXPERIENCES.find((e) => e.id === activeId)!;

  return (
    <section
      id="experience"
      className="relative min-h-[640px] lg:min-h-[720px] flex items-center bg-black border-b border-[#C28A36] overflow-hidden inner-frame"
    >
      {/* Crossfading Full-Bleed Background */}
      <img
        key={current.id}
        src={current.image}
        alt={current.title}
        className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/62 to-black/28" />

      <div className="relative z-10 max-w-6xl mx-auto w-full px-5 py-16 md:py-24">
        <p className="font-ui text-[11px] uppercase tracking-[0.26em] text-[#D9A857] mb-7">
          The Lahori Texas Experience
        </p>

        <div className="max-w-md space-y-3">
          {EXPERIENCES.map((exp) => {
            const active = exp.id === activeId;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setActiveId(exp.id)}
                className={`w-full text-left transition-all cursor-pointer ${
                  active
                    ? 'relative bg-[#EFE8DB] text-[#141210] border border-[#C28A36] p-7 shadow-[0_20px_50px_rgba(0,0,0,0.55)]'
                    : 'bg-[#EFE8DB]/84 hover:bg-[#EFE8DB] text-[#141210] border border-[#C28A36]/50 px-6 py-4'
                }`}
              >
                {active ? (
                  <>
                    <span className="pointer-events-none absolute inset-[5px] border border-[#C28A36]/55" />
                    <span className="plaque-dot plaque-dot-tl" />
                    <span className="plaque-dot plaque-dot-tr" />
                    <span className="plaque-dot plaque-dot-bl" />
                    <span className="plaque-dot plaque-dot-br" />
                  </>
                ) : null}

                <span className="font-display text-xl md:text-2xl block leading-snug text-[#141210]">
                  {exp.title}
                </span>

                {active ? (
                  <div className="mt-3 relative z-10">
                    <p className="font-serif text-[16.5px] leading-relaxed text-[#2F2822]">
                      {exp.description}
                    </p>
                    <a
                      href={exp.href}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-block mt-4 font-display text-[11px] uppercase tracking-[0.18em] text-[#6E1420] border-b border-[#6E1420] pb-0.5 hover:text-[#141210]"
                    >
                      {exp.ctaLabel} →
                    </a>
                  </div>
                ) : null}
              </button>
            );
          })}
        </div>

        <p className="mt-8 font-display text-[11px] uppercase tracking-[0.18em] text-[#EFE8DB]/80">
          {RESTAURANT.address} · {RESTAURANT.phoneDisplay}
        </p>
      </div>
    </section>
  );
}
