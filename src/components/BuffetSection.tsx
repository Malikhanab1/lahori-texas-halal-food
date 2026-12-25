import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Check, Clock, MessageCircle } from 'lucide-react';
import { BrandLogoMark, SaffronRule } from './BrandCrest';
import {
  IFTAAR_BOX,
  RESTAURANT,
  WEEKEND_BUFFET,
  WEEKLY_LUNCH_SPECIALS,
  getColumbusOpenStatus,
} from '../data/restaurant';

export function BuffetSection() {
  const { todayIndex } = getColumbusOpenStatus();
  const initialDayIdx = todayIndex === 0 ? 6 : todayIndex - 1;
  const [selectedDay, setSelectedDay] = useState(initialDayIdx);
  const currentSpecial = WEEKLY_LUNCH_SPECIALS[selectedDay] ?? WEEKLY_LUNCH_SPECIALS[1];

  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <section
      id="buffet"
      className="relative bg-[#07130E] surface-grain py-24 md:py-32 border-b border-[#D4A24C]/18 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4A24C]">
            Lahori Texas Halal Food Columbus
          </p>
          <h2 className="mt-2 font-display text-4xl md:text-6xl font-medium text-[#F6F1E7] leading-[1.02]">
            Weekend Buffet & <span className="italic text-[#E7C073]">Daily Specials</span>
          </h2>
          <SaffronRule className="justify-center mt-5" />
        </motion.div>

        {/* Main Parallax Weekend Buffet Split Card */}
        <div
          ref={cardRef}
          className="rounded-3xl overflow-hidden bg-[#0C1D16] border border-[#D4A24C]/30 shadow-[0_28px_80px_rgba(0,0,0,0.45)] grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="relative lg:col-span-6 min-h-[300px] lg:min-h-[460px] overflow-hidden">
            <motion.img
              style={{ scale: imgScale }}
              src="/images/weekend-buffet.webp"
              alt="Weekend Buffet — Halwa Puri, Lahori Payye, Lahori Channa, Beef Nihari, Chicken Haleem, and Naan"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C1D16]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0C1D16]/75" />
            <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#07130E]/82 backdrop-blur-md border border-[#D4A24C]/40 text-xs font-medium text-[#E7C073]">
              <Clock className="w-3.5 h-3.5" />
              {WEEKEND_BUFFET.schedule}
            </div>
          </div>

          <div className="lg:col-span-6 p-7 md:p-11 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <BrandLogoMark className="w-12 h-12 shrink-0" />
                  <div>
                    <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#D4A24C]">
                      {WEEKEND_BUFFET.subtitle}
                    </p>
                    <h3 className="font-display text-3xl md:text-4xl font-medium text-[#F6F1E7] leading-tight">
                      {WEEKEND_BUFFET.title}
                    </h3>
                  </div>
                </div>
                <div className="text-right pl-4 border-l border-[#D4A24C]/25">
                  <span className="block font-display text-4xl font-semibold text-[#E7C073] leading-none">
                    ${WEEKEND_BUFFET.price.toFixed(2)}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#9AA8A0]">
                    Per Person
                  </span>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WEEKEND_BUFFET.items.map((dish) => (
                  <div
                    key={dish}
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/[0.03] border border-[#D4A24C]/18 text-[#F2ECE1] text-[14px]"
                  >
                    <Check className="w-4 h-4 text-[#D4A24C] shrink-0" />
                    <span>{dish}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9 pt-6 border-t border-white/10 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${RESTAURANT.whatsappNumber}?text=Assalam-o-Alaikum!%20I%20would%20like%20to%20reserve%20seats%20for%20the%20Weekend%20Buffet.`}
                target="_blank"
                rel="noreferrer"
                className="btn-saffron flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em] whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Reserve on WhatsApp
              </a>
              <a
                href={`tel:${RESTAURANT.phoneTel}`}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-[#D4A24C]/40 hover:border-[#E7C073] text-[#E7C073] text-xs font-semibold uppercase tracking-[0.15em] transition-colors whitespace-nowrap"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>

        {/* Weekly Food Menu + One Box Iftaar Deal */}
        <div id="weekly-menu" className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
          <div className="lg:col-span-7 rounded-3xl p-7 md:p-9 bg-[#0C1D16] border border-[#D4A24C]/22 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#D4A24C]">
                    Employees Food Menu
                  </p>
                  <h3 className="mt-1 font-display text-3xl text-[#F6F1E7] font-medium">
                    Weekly Food Menu
                  </h3>
                  <p className="text-xs text-[#9AA8A0] mt-1">
                    Our Food is not so spicy so everyone can have it · Every Meal is served with{' '}
                    <strong className="text-[#F2ECE1]">two Naans Chutney and Sauces</strong>
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-display text-3xl font-semibold text-[#E7C073] leading-none">
                    $11.99
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#9AA8A0] mt-0.5">
                    Per Meal
                  </span>
                </div>
              </div>

              {/* Sliding LayoutId Day Selector */}
              <div className="mt-6 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 border-b border-white/10">
                {WEEKLY_LUNCH_SPECIALS.map((item, idx) => {
                  const active = idx === selectedDay;
                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => setSelectedDay(idx)}
                      className={`relative px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                        active ? 'text-[#07130E]' : 'text-[#C6D1CA] hover:text-[#E7C073]'
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="weeklyDayPill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-t-lg bg-[#D4A24C]"
                        />
                      ) : null}
                      <span className="relative z-10">{item.short}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSpecial.day}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6 rounded-2xl overflow-hidden bg-[#07130E] border border-[#D4A24C]/25 grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="relative sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:min-h-[210px] overflow-hidden">
                    <img
                      src={currentSpecial.image}
                      alt={`${currentSpecial.day} — ${currentSpecial.dish}`}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07130E]/60 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#07130E]/50" />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-center">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#D4A24C]">
                      {currentSpecial.day}
                    </p>
                    <h4 className="mt-1.5 font-display text-3xl text-[#F6F1E7] font-medium">
                      {currentSpecial.dish}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#C6D1CA] font-light">
                      {currentSpecial.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-gradient-to-br from-[#2C1010] to-[#170909] border border-[#D4A24C]/28 flex flex-col justify-between">
            <div className="relative aspect-[16/9] overflow-hidden border-b border-[#D4A24C]/20">
              <img
                src={IFTAAR_BOX.image}
                alt="One Box Iftaar Deal — Samosa, Pakora, Main Dish, Channa or Mutter Pulao, Khajoor, and Naan"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1010] via-transparent to-transparent" />
              <span className="absolute bottom-3 left-6 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#E7C073]">
                {IFTAAR_BOX.subtitle}
              </span>
            </div>

            <div className="p-7 md:p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-3xl text-[#F6F1E7] font-medium">
                  {IFTAAR_BOX.title}
                </h3>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl p-4 bg-black/25 border border-white/10">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#D4B8B4]">
                    Single Serving
                  </span>
                  <p className="font-display text-3xl font-semibold text-[#F6F1E7] mt-1 leading-none">
                    ${IFTAAR_BOX.singlePrice.toFixed(2)}
                  </p>
                </div>
                <div className="rounded-xl p-4 bg-[#D4A24C]/16 border border-[#D4A24C]/45">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#E7C073]">
                    Bulk Order
                  </span>
                  <p className="font-display text-3xl font-semibold text-[#E7C073] mt-1 leading-none">
                    ${IFTAAR_BOX.bulkPrice.toFixed(2)}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-[14px] text-[#F2ECE1]/90 font-light">
                {IFTAAR_BOX.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#D4A24C] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`https://wa.me/${RESTAURANT.whatsappNumber}?text=Assalam-o-Alaikum!%20I%20would%20like%20to%20inquire%20about%20the%20One%20Box%20Iftaar%20Deal.`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 w-full inline-flex items-center justify-center py-3.5 rounded-full border border-[#D4A24C]/50 hover:bg-[#D4A24C] text-[#E7C073] hover:text-[#07130E] text-xs font-semibold uppercase tracking-[0.15em] transition-all"
            >
              Inquire on WhatsApp
            </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
