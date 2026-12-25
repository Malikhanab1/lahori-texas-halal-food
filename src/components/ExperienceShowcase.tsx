import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CHAPTERS = [
  {
    id: 'khabay',
    label: 'Karahi & Khabay',
    eyebrow: '01 · Wok & Slow Simmer',
    title: 'Heirloom Lahori Spice Craft',
    description:
      'From Chicken, Beef, and Goat (Mutton) Karahi seared by the pound to overnight Beef Nihari, Beef Paye, and Goat Paye — every pot carries the bold warmth of traditional Lahore.',
    cta: 'Explore the Menu',
    href: '/menu',
    image: '/images/karahi.webp',
  },
  {
    id: 'bbq',
    label: 'Charcoal BBQ',
    eyebrow: '02 · Live Fire Grill',
    title: 'Smoky Skewers & Tandoor',
    description:
      'Flame-roasted Malai Boti [6Pcs], Chicken Boti [6Pcs], Beef Kabab [2Pcs], Chicken Kabab [2Pcs], and tandoori leg & chest quarters served piping hot off glowing coals.',
    cta: 'Order BBQ & Grill',
    href: '/menu',
    image: '/images/bbq-platter.webp',
  },
  {
    id: 'buffet',
    label: 'Desi Ghee Buffet',
    eyebrow: '03 · Weekend Tradition',
    title: 'Saturday & Sunday Nashta',
    description:
      'Pakistani food cooked in desi ghee for $16.99 per person from 11 AM to 3 PM — Lahori Payye, Lahori Channa, Beef Nihari, Halwa Puri, Chicken Haleem, and fresh Naan.',
    cta: 'See Buffet Spread',
    href: '/buffet',
    image: '/images/weekend-buffet.webp',
  },
];

export function ExperienceShowcase() {
  const [activeId, setActiveId] = useState(CHAPTERS[0].id);
  const current = CHAPTERS.find((c) => c.id === activeId)!;

  return (
    <section
      id="experience"
      className="relative min-h-[620px] lg:min-h-[700px] flex items-center overflow-hidden bg-[#07130E] border-b border-[#D4A24C]/20"
    >
      {/* Crossfading Full-Bleed Backdrop */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={current.image}
            alt={current.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07130E]/94 via-[#07130E]/68 to-[#07130E]/25" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-8 py-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4A24C] mb-8">
          The Lahori Texas Experience
        </p>

        {/* Animated Shared-Element Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10 border-b border-white/15 pb-4 max-w-xl">
          {CHAPTERS.map((chap) => {
            const active = chap.id === activeId;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => setActiveId(chap.id)}
                className={`relative px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                  active ? 'text-[#07130E]' : 'text-[#D7E0DA] hover:text-[#E7C073]'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="experienceTabPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#D4A24C]"
                  />
                ) : null}
                <span className="relative z-10">{chap.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Chapter Copy */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[#E7C073] font-medium">
              {current.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-6xl font-medium text-[#F6F1E7] leading-[1.02]">
              {current.title}
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-[#D7E0DA]/90 font-light">
              {current.description}
            </p>
            <Link
              to={current.href}
              className="group inline-flex items-center gap-2.5 mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#E7C073] border-b border-[#D4A24C]/60 pb-1.5 hover:border-[#E7C073]"
            >
              <span>{current.cta}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
