import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { SpiceRule } from './BrandCrest';
import { RESTAURANT, VERIFIED_REVIEW, getColumbusOpenStatus } from '../data/restaurant';

export function Hero() {
  const status = getColumbusOpenStatus();

  return (
    <section id="top" className="relative bg-sandstone-soft overflow-hidden border-b border-[#0F3B2A]/10">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-8 pb-12 md:pt-10 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Bright, Warm, Bold Lahori Editorial Story */}
          <div className="lg:col-span-6 relative z-10">
            {/* Official Logo Eyebrow Lockup */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-3 mb-4"
            >
              <img
                src="/images/lahori-emblem.png"
                alt="Lahori Texas Halal Food"
                className="w-12 h-12 rounded-full object-cover ring-2 ring-[#F6B948] shadow-md shrink-0"
              />
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#165A2B] text-[#FAF4E8] text-[11.5px] font-semibold tracking-wide">
                <span
                  className={`w-2 h-2 rounded-full ${
                    status.isOpen ? 'bg-[#6EE7B7]' : 'bg-[#F6B948]'
                  }`}
                />
                {status.statusText} · {status.detailText}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DC3D38]">
                Columbus, Ohio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06 }}
              className="font-display font-bold text-[#0F3B2A] text-[clamp(2.8rem,5.4vw,4.9rem)] leading-[1.02] tracking-[-0.02em]"
            >
              True <span className="italic text-[#B8292F] font-semibold">Lahori</span> Flavor,
              <span className="block mt-1">Served Like Home.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="mt-5 flex flex-wrap items-center gap-4"
            >
              <SpiceRule />
              <span className="font-urdu text-[20px] text-[#0F3B2A]/85 leading-relaxed">
                لاہوری ٹیکساس حلال فوڈ
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="mt-5 text-[16px] md:text-[17.5px] leading-relaxed text-[#4B4339] max-w-xl"
            >
              Warmth in every bite, love in every dish — enjoy authentic Breakfast, Lunch, Dinner,
              our <strong className="text-[#0F3B2A]">Weekend Desi Ghee Buffet</strong>, and full
              event catering right on Sullivant Ave.
            </motion.p>

            {/* Primary Bold CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-6 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#menu"
                className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#B8292F] hover:bg-[#8E1E23] text-[#FAF4E8] text-sm font-semibold transition-all shadow-[0_10px_28px_rgba(184,41,47,0.28)]"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#buffet"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border-2 border-[#0F3B2A] text-[#0F3B2A] hover:bg-[#0F3B2A] hover:text-[#FAF4E8] text-sm font-semibold transition-all"
              >
                Weekend Buffet · $16.99
              </a>
            </motion.div>

            {/* Quick Facts Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-7 pt-5 border-t border-[#0F3B2A]/12 grid grid-cols-3 gap-4 max-w-lg"
            >
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0F3B2A] leading-none">
                  63
                </p>
                <p className="mt-1 text-xs font-medium text-[#5C5347]">Original Dishes</p>
              </div>
              <div className="border-l border-[#0F3B2A]/12 pl-4">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#B8292F] leading-none">
                  100%
                </p>
                <p className="mt-1 text-xs font-medium text-[#5C5347]">Halal Certified</p>
              </div>
              <div className="border-l border-[#0F3B2A]/12 pl-4">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0F3B2A] leading-none">
                  Tue–Sun
                </p>
                <p className="mt-1 text-xs font-medium text-[#5C5347]">From 11:00 AM</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Badshahi Arch-Framed Banquet Photography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="lg:col-span-6 relative flex justify-center"
          >
            {/* Decorative Offset Marigold Arch Rim */}
            <div
              className="hidden sm:block absolute -top-3 right-6 lg:right-8 w-[84%] max-w-[450px] h-full mughal-arch border-2 border-[#E8A028] pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative w-full max-w-[465px] aspect-[4/4.35] mughal-arch overflow-hidden shadow-[0_24px_60px_rgba(15,59,42,0.22)] border-4 border-[#FFFDF9] bg-[#0F3B2A]">
              <img
                src="/images/hero-banquet.jpg"
                alt="Lahori Texas Halal Food spread with Mutton Karahi, Beef Nihari, Seekh Kababs, Biryani, and Garlic Naan"
                className="w-full h-full object-cover object-right"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F3B2A]/70 to-transparent" />
            </div>

            {/* Floating Marigold Buffet Stamp */}
            <a
              href="#buffet"
              className="absolute top-6 right-0 sm:right-2 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#E8A028] hover:bg-[#F4B94A] text-[#0F3B2A] shadow-[0_14px_30px_rgba(15,59,42,0.22)] border-4 border-[#FAF4E8] flex flex-col items-center justify-center text-center leading-tight transition-transform hover:scale-105"
            >
              <span className="text-[9.5px] font-bold uppercase tracking-[0.12em]">Sat & Sun</span>
              <span className="font-display text-2xl font-extrabold leading-none my-0.5">
                $16.99
              </span>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.1em]">Desi Buffet</span>
            </a>

            {/* Floating Verified Review Micro-Card */}
            <a
              href={RESTAURANT.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex absolute bottom-6 -left-2 lg:-left-6 items-center gap-3 px-4 py-3 rounded-2xl bg-[#FFFDF9] border border-[#0F3B2A]/12 shadow-[0_14px_34px_rgba(15,59,42,0.16)] max-w-[260px]"
            >
              <div className="w-10 h-10 rounded-full bg-[#0F3B2A] text-[#F4B94A] flex items-center justify-center shrink-0 font-display font-bold text-sm">
                5.0
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-[#E8A028] fill-[#E8A028]" />
                  ))}
                </div>
                <p className="text-xs font-semibold text-[#1D1B18] truncate mt-0.5">
                  {VERIFIED_REVIEW.author}
                </p>
                <p className="text-[10.5px] text-[#5C5347]">Verified {VERIFIED_REVIEW.source}</p>
              </div>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Marigold Heritage Ticker Ribbon */}
      <div className="bg-[#E8A028] text-[#0F3B2A] py-3 border-y border-[#0F3B2A]/15 overflow-hidden select-none">
        <div className="flex w-max animate-marquee items-center gap-8 font-display font-semibold text-[15px] tracking-wide whitespace-nowrap">
          {[...Array(2)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8">
              {[
                'Beef Nihari',
                'Goat (Mutton) Karahi',
                'Weekend Desi Ghee Buffet',
                'Halwa Puri',
                'Malai Boti [6Pcs]',
                'Chicken Biryani',
                'Gol Guppy Plate',
                'Special Lahori Chai',
                'Wedding & Nikah Catering',
              ].map((phrase) => (
                <span key={`${loopIdx}-${phrase}`} className="inline-flex items-center gap-8">
                  <span>{phrase}</span>
                  <span className="text-[#B8292F]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
