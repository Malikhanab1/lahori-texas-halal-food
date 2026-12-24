import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { StarEmblem } from './BrandCrest';
import { RESTAURANT, getColumbusOpenStatus } from '../data/restaurant';

export function Hero() {
  const [motionPaused, setMotionPaused] = useState(false);
  const status = getColumbusOpenStatus();

  return (
    <section
      id="top"
      className={`relative mt-[74px] lg:mt-[128px] min-h-[calc(100svh-128px)] max-h-[820px] flex flex-col justify-center items-center overflow-hidden bg-black border-b border-[#C28A36] inner-frame ${
        motionPaused ? 'motion-paused' : ''
      }`}
    >
      {/* Full-bleed overhead charcoal feast with Ken Burns ambiance */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/hero-banquet.jpg"
          alt="Lahori Texas Halal Food spread with Mutton Karahi, Beef Nihari, Seekh Kababs, Biryani, and Garlic Naan"
          className="hero-bg-motion w-full h-full object-cover object-center opacity-80"
        />
        {/* Deep moody scrims */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/72 via-black/48 to-black/78" />
        <div className="absolute inset-0 hero-ember-glow pointer-events-none" />
        {/* Rising subtle grill smoke wisps */}
        <div
          className="smoke-wisp pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-10 w-[340px] h-[220px] rounded-full blur-3xl bg-[#EFE8DB]/15"
          style={{ animationDelay: '0s' }}
        />
        <div
          className="smoke-wisp pointer-events-none absolute left-[46%] bottom-14 w-[240px] h-[180px] rounded-full blur-3xl bg-[#D9A857]/12"
          style={{ animationDelay: '3.2s' }}
        />
      </div>

      {/* Centered Monumental Wordmark */}
      <div className="relative z-10 text-center px-6 py-20 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8"
        >
          <span className="font-display wordmark-outline text-[clamp(2.8rem,7vw,6.2rem)] leading-none uppercase">
            Lahori
          </span>
          <StarEmblem
            variant="white"
            className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 shrink-0 shadow-[0_0_48px_rgba(217,168,87,0.4)]"
          />
          <span className="font-display wordmark-outline text-[clamp(2.8rem,7vw,6.2rem)] leading-none uppercase">
            Texas
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14 }}
          className="mt-6 font-ui text-[11px] sm:text-[12.5px] uppercase tracking-[0.28em] text-[#EFE8DB]"
        >
          • Halal Restaurant & Catering · Columbus, OH •
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          <span className="font-urdu text-[22px] sm:text-[26px] text-[#EFE8DB] leading-relaxed">
            لاہوری ٹیکساس حلال فوڈ
          </span>
          <span className="w-1.5 h-1.5 rotate-45 bg-[#C28A36]" aria-hidden="true" />
          <a
            href={`tel:${RESTAURANT.phoneTel}`}
            className="font-display text-lg sm:text-xl tracking-[0.08em] text-[#D9A857] hover:text-[#ECC474] transition-colors"
          >
            {RESTAURANT.phoneDisplay}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.34 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#menu" className="btn-cream">
            Explore Menu
          </a>
          <a href="#buffet" className="btn-gold-outline">
            Weekend Buffet · $16.99
          </a>
        </motion.div>
      </div>

      {/* Bottom-Left Location Plaque (exact Dera Khyber motif) */}
      <div className="hidden sm:flex items-center gap-3 absolute bottom-6 left-[54px] z-20 px-4 py-2.5 bg-black/82 backdrop-blur-sm border border-[#C28A36]">
        <StarEmblem className="w-5 h-5 shrink-0" />
        <span className="font-display text-[11px] uppercase tracking-[0.16em] text-[#EFE8DB]">
          Lahori Texas · Columbus, OH
        </span>
        <span className="w-px h-3.5 bg-[#C28A36]/50" />
        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#D9A857]">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              status.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />
          {status.statusText}
        </span>
      </div>

      {/* Bottom-Right Circular Gold Ambiance Toggle */}
      <button
        type="button"
        onClick={() => setMotionPaused((prev) => !prev)}
        aria-label={motionPaused ? 'Play grill ambiance animation' : 'Pause grill ambiance animation'}
        title={motionPaused ? 'Play ambiance' : 'Pause ambiance'}
        className="absolute bottom-6 right-6 lg:right-[54px] z-20 w-10 h-10 rounded-full bg-[#D9A857] hover:bg-[#ECC474] text-[#050203] inline-flex items-center justify-center shadow-[0_0_24px_rgba(217,168,87,0.4)] transition-colors cursor-pointer"
      >
        {motionPaused ? <Play className="w-4 h-4 ml-0.5" /> : <Pause className="w-4 h-4" />}
      </button>
    </section>
  );
}
