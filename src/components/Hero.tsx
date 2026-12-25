import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MapPin, Pause, Play } from 'lucide-react';
import { SaffronRule } from './BrandCrest';
import { RESTAURANT, getColumbusOpenStatus } from '../data/restaurant';

const SPICE_DUST = [
  { left: '14%', bottom: '22%', delay: '0s', size: 3 },
  { left: '28%', bottom: '18%', delay: '2.1s', size: 2 },
  { left: '52%', bottom: '25%', delay: '1.2s', size: 3.5 },
  { left: '68%', bottom: '16%', delay: '3.4s', size: 2.5 },
  { left: '82%', bottom: '28%', delay: '0.6s', size: 3 },
  { left: '42%', bottom: '12%', delay: '4.2s', size: 2 },
];

export function Hero() {
  const [motionPaused, setMotionPaused] = useState(false);
  const status = getColumbusOpenStatus();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className={`relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#07130E] ${
        motionPaused ? 'motion-paused' : ''
      }`}
    >
      {/* Opening Curtain Silk Reveal (fast, non-blocking, pure elegance) */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
        className="pointer-events-none fixed inset-0 z-50 bg-[#07130E] origin-top"
        aria-hidden="true"
      />

      {/* Parallax Full-Bleed Atmospheric Banquet Photo */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <img
          src="/images/hero-banquet.jpg"
          alt="Lahori Texas Halal Food spread with Mutton Karahi, Beef Nihari, Seekh Kababs, Biryani, and Garlic Naan"
          className="hero-ken-burns w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07130E]/94 via-[#07130E]/68 to-[#07130E]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07130E] via-transparent to-[#07130E]/55" />
        <div className="absolute inset-0 hearth-pulse pointer-events-none" />

        {/* Subtle Rising Steam Wisps */}
        <div
          className="steam-drift pointer-events-none absolute left-[62%] bottom-[16%] w-[320px] h-[200px] rounded-full blur-3xl bg-[#F2ECE1]/14"
          style={{ animationDelay: '0s' }}
        />
        <div
          className="steam-drift pointer-events-none absolute left-[48%] bottom-[22%] w-[260px] h-[180px] rounded-full blur-3xl bg-[#D4A24C]/12"
          style={{ animationDelay: '3.6s' }}
        />

        {/* Floating Golden Saffron Dust */}
        {SPICE_DUST.map((p, i) => (
          <span
            key={i}
            style={{
              left: p.left,
              bottom: p.bottom,
              animationDelay: p.delay,
              width: p.size,
              height: p.size,
            }}
            className="dust-particle pointer-events-none absolute rounded-full bg-[#E7C073]/80 blur-[0.5px]"
            aria-hidden="true"
          />
        ))}
      </motion.div>

      {/* Main Editorial Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-8 pt-32 md:pt-40 pb-12 flex-1 flex items-center"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-wrap items-center gap-4 mb-6"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#E7C073]">
              <span
                className={`w-2 h-2 rounded-full ${
                  status.isOpen
                    ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]'
                    : 'bg-[#D4A24C]'
                }`}
              />
              {status.statusText} · {status.detailText}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#C6D1CA]">
              <MapPin className="w-3 h-3 text-[#D4A24C]" />
              Sullivant Ave · Columbus
            </span>
          </motion.div>

          {/* Staggered Masked Editorial Headline */}
          <h1 className="font-display font-medium text-[#F6F1E7] text-[clamp(3.3rem,7.2vw,6.3rem)] leading-[0.93] tracking-[-0.015em]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                The Soul of
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
                className="block italic text-[#E7C073] font-normal"
              >
                Lahore, Crafted
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                for Columbus.
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.82 }}
            className="mt-6 flex flex-wrap items-center gap-4"
          >
            <SaffronRule />
            <span className="font-urdu text-[21px] text-[#F2ECE1]/90 leading-relaxed">
              لاہوری ٹیکساس حلال فوڈ
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.92 }}
            className="mt-4 text-[15.5px] md:text-[17px] leading-relaxed text-[#D7E0DA]/88 max-w-xl font-light"
          >
            Warmth in every bite, love in every dish. Slow-simmered Beef Nihari, iron-wok Karahi,
            live charcoal BBQ, and our <span className="text-[#E7C073] font-medium">Weekend Desi Ghee Buffet</span>{' '}
            — freshly prepared daily with 100% halal ingredients.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.02 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/menu"
              className="btn-saffron group inline-flex items-center gap-3 px-7 py-4 rounded-full text-[12px] font-semibold uppercase tracking-[0.16em]"
            >
              <span>Explore Full Menu</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/buffet"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-[#F2ECE1]/30 hover:border-[#D4A24C] text-[#F2ECE1] hover:text-[#E7C073] backdrop-blur-sm bg-[#07130E]/45 text-[12px] font-medium uppercase tracking-[0.16em] transition-all"
            >
              Weekend Buffet · $16.99
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Whisper-Thin Bar + Ambiance Toggle */}
      <div className="relative z-10 border-t border-[#D4A24C]/20 bg-[#07130E]/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-[#C6D1CA]">
            <span><strong className="text-[#E7C073]">63</strong> Original Dishes</span>
            <span><strong className="text-[#E7C073]">100%</strong> Zabiha Halal</span>
            <span className="hidden sm:inline"><strong className="text-[#E7C073]">Tue–Sun</strong> From 11 AM</span>
            <a href={`tel:${RESTAURANT.phoneTel}`} className="text-[#E7C073] hover:text-[#F2ECE1]">
              {RESTAURANT.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMotionPaused((prev) => !prev)}
            aria-label={motionPaused ? 'Play ambiance animation' : 'Pause ambiance animation'}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4A24C]/35 text-[10.5px] uppercase tracking-[0.16em] text-[#E7C073] hover:bg-[#D4A24C]/12 transition-colors cursor-pointer"
          >
            {motionPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            <span>{motionPaused ? 'Play' : 'Ambiance'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
