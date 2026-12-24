import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Check, Clock, MessageCircle, Package, Sparkles } from 'lucide-react';
import { BrassDivider } from './BrandCrest';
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

  return (
    <section
      id="buffet"
      className="relative py-24 md:py-32 bg-[#12261F] bg-jali-emerald overflow-hidden border-y border-[#D49B3E]/25"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-18">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#EBC47A]">
            <Sparkles className="w-3.5 h-3.5" />
            Buffet & Daily Traditions
          </p>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-medium text-[#FBF6EC] leading-[0.98]">
            The Weekend <span className="italic text-[#EBC47A]">Desi Ghee</span> Feast
          </h2>
          <BrassDivider className="mt-5 justify-center" />
          <p className="mt-5 text-[15px] text-[#D8E2DC]/85 font-light leading-relaxed">
            Every Saturday and Sunday morning, our kitchen wakes up to the aroma of slow-simmered paye,
            overnight beef nihari, puffed golden puris, and pure desi ghee — all served warm and endless.
          </p>
        </div>

        {/* Hero Weekend Buffet Architectural Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl overflow-hidden bg-[#0E1B16]/90 border border-[#D49B3E]/35 shadow-[0_28px_80px_rgba(0,0,0,0.45)] grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Image Column */}
          <div className="relative lg:col-span-7 min-h-[300px] lg:min-h-[460px]">
            <img
              src="/images/weekend-buffet.jpg"
              alt="Weekend Pakistani Halwa Puri, Lahori Paye, Beef Nihari, Chanay, and Chicken Haleem Desi Ghee Buffet"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1B16] via-transparent to-[#0E1B16]/25 lg:bg-gradient-to-r lg:from-transparent lg:to-[#0E1B16]/85" />
            <div className="absolute bottom-5 left-5 right-5 lg:bottom-7 lg:left-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0E0A08]/82 backdrop-blur-md border border-[#D49B3E]/45 text-xs font-medium text-[#EBC47A]">
                <Clock className="w-3.5 h-3.5" />
                {WEEKEND_BUFFET.schedule}
              </span>
            </div>
          </div>

          {/* Details Column */}
          <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D49B3E]">
                    All-You-Can-Enjoy
                  </span>
                  <h3 className="mt-2 font-display text-3xl md:text-4xl font-medium text-[#FBF6EC] leading-tight">
                    Weekend Buffet
                  </h3>
                </div>
                <div className="text-right shrink-0 pl-3 border-l border-[#D49B3E]/25">
                  <span className="block font-display text-4xl font-semibold text-[#EBC47A] leading-none">
                    ${WEEKEND_BUFFET.price.toFixed(2)}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#B7C7BF]">
                    Per Person
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#CFDCD5]/85 italic font-display text-lg">
                “{WEEKEND_BUFFET.subtitle}”
              </p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WEEKEND_BUFFET.items.map((dish) => (
                  <li
                    key={dish}
                    className="flex items-center gap-2.5 text-[14px] text-[#F5EFE4] bg-white/[0.04] border border-[#D49B3E]/18 rounded-xl px-3.5 py-2.5"
                  >
                    <Check className="w-4 h-4 text-[#D49B3E] shrink-0" />
                    <span>{dish}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D49B3E]/20 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${RESTAURANT.whatsappNumber}?text=Assalam-o-Alaikum!%20I%20would%20like%20to%20reserve%20seats%20for%20the%20Weekend%20Desi%20Ghee%20Buffet.`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#D49B3E] hover:bg-[#EBC47A] text-[#0E0A08] text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Reserve on WhatsApp
              </a>
              <a
                href={`tel:${RESTAURANT.phoneTel}`}
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-full border border-[#D49B3E]/40 hover:border-[#EBC47A] text-[#EBC47A] text-xs font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
              >
                Call Now
              </a>
            </div>
          </div>
        </motion.div>

        {/* Secondary Row: Weekly Employee Lunch Menu + One-Box Iftaar Deal */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Interactive Weekly Employee Lunch Menu */}
          <div className="lg:col-span-7 rounded-3xl p-7 md:p-9 bg-[#0E1B16]/80 border border-[#D49B3E]/25 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D49B3E]">
                    <Calendar className="w-3.5 h-3.5" />
                    Employees Food Menu
                  </p>
                  <h3 className="mt-2 font-display text-3xl text-[#FBF6EC] font-medium">
                    Weekly Food Menu
                  </h3>
                  <p className="text-xs text-[#C0CFC7] mt-1">
                    Our Food is not so spicy so everyone can have it · Every Meal is served with{' '}
                    <strong className="text-[#F5EFE4]">two Naans Chutney and Sauces</strong>
                  </p>
                </div>
                <div className="px-4 py-2 rounded-2xl bg-[#D49B3E]/12 border border-[#D49B3E]/35 text-right">
                  <span className="font-display text-3xl font-semibold text-[#EBC47A] leading-none">
                    $11.99
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.15em] text-[#C0CFC7] mt-0.5">
                    Per Meal
                  </span>
                </div>
              </div>

              {/* Day Tabs */}
              <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {WEEKLY_LUNCH_SPECIALS.map((item, idx) => {
                  const active = idx === selectedDay;
                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => setSelectedDay(idx)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer whitespace-nowrap border ${
                        active
                          ? 'bg-[#D49B3E] text-[#0E0A08] border-[#D49B3E]'
                          : 'bg-white/[0.04] text-[#D8E2DC] border-white/10 hover:border-[#D49B3E]/40'
                      }`}
                    >
                      {item.short}
                    </button>
                  );
                })}
              </div>

              {/* Selected Day Panel */}
              <div className="mt-6 rounded-2xl p-6 bg-[#0B1411] border border-[#D49B3E]/20">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#D49B3E] font-semibold">
                    {currentSpecial.day} Special
                  </span>
                  <span className="text-[11px] text-[#B7C7BF]">
                    Includes 2 Naans + Chutney
                  </span>
                </div>
                <h4 className="mt-2 font-display text-3xl text-[#FBF6EC] font-medium">
                  {currentSpecial.dish}
                </h4>
                <p className="mt-2 text-[14px] leading-relaxed text-[#CFDCD5]/85 font-light">
                  {currentSpecial.description}
                </p>
                {currentSpecial.closedNote ? (
                  <p className="mt-3 text-xs text-[#EBC47A] bg-[#D49B3E]/10 border border-[#D49B3E]/25 rounded-lg px-3 py-2">
                    {currentSpecial.closedNote}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          {/* One-Box Iftaar Deal */}
          <div className="lg:col-span-5 rounded-3xl p-7 md:p-9 bg-[#1A0E0C]/90 border border-[#D49B3E]/28 flex flex-col justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#EBC47A]">
                <Package className="w-3.5 h-3.5" />
                Seasonal & Group Box
              </p>
              <h3 className="mt-2 font-display text-3xl text-[#FBF6EC] font-medium">
                {IFTAAR_BOX.title}
              </h3>
              <p className="mt-1.5 text-xs text-[#D3C4B8]">{IFTAAR_BOX.subtitle}</p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl p-4 bg-white/[0.04] border border-[#D49B3E]/20">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#C8B9AA]">
                    Single Box
                  </span>
                  <p className="font-display text-3xl font-semibold text-[#FBF6EC] mt-1 leading-none">
                    ${IFTAAR_BOX.singlePrice.toFixed(2)}
                  </p>
                </div>
                <div className="rounded-2xl p-4 bg-[#D49B3E]/14 border border-[#D49B3E]/45">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#EBC47A]">
                    Bulk Order Rate
                  </span>
                  <p className="font-display text-3xl font-semibold text-[#EBC47A] mt-1 leading-none">
                    ${IFTAAR_BOX.bulkPrice.toFixed(2)}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5">
                {IFTAAR_BOX.items.map((entry) => (
                  <li key={entry} className="flex items-center gap-2.5 text-[13.5px] text-[#EDE3D5]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D49B3E] shrink-0" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`https://wa.me/${RESTAURANT.whatsappNumber}?text=Assalam-o-Alaikum!%20I%20would%20like%20to%20inquire%20about%20the%20One-Box%20Iftaar%20%2F%20Group%20Meal%20Deal.`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full border border-[#D49B3E]/45 hover:bg-[#D49B3E] text-[#EBC47A] hover:text-[#0E0A08] text-xs font-semibold uppercase tracking-[0.14em] transition-all"
            >
              Inquire About Bulk Boxes
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
