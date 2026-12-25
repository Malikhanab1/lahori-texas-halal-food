import { useState } from 'react';
import { Calendar, Check, Clock, MessageCircle, Package } from 'lucide-react';
import { BadshahiMark, SpiceRule } from './BrandCrest';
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
      className="relative bg-lahori-forest text-[#FAF4E8] py-20 md:py-28 border-y border-[#E8A028]/35 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F4B94A]">
            Lahori Texas Halal Food Columbus
          </p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl font-bold text-[#FAF4E8] leading-tight">
            Weekend Buffet & <span className="italic font-semibold text-[#F4B94A]">Daily Deals</span>
          </h2>
          <SpiceRule tone="dark" className="justify-center mt-4" />
          <p className="mt-4 text-[15.5px] text-[#E4ECE7]/85 leading-relaxed">
            Every Saturday and Sunday, enjoy authentic Pakistani food cooked in desi ghee alongside
            our weekday employee meals and group Iftaar boxes.
          </p>
        </div>

        {/* Main Weekend Buffet Card */}
        <div className="rounded-3xl overflow-hidden bg-[#FFFDF9] text-[#1D1B18] shadow-[0_24px_60px_rgba(0,0,0,0.28)] grid grid-cols-1 lg:grid-cols-12 border-2 border-[#E8A028]">
          <div className="relative lg:col-span-6 min-h-[290px] lg:min-h-[440px]">
            <img
              src="/images/weekend-buffet.jpg"
              alt="Weekend Buffet — Halwa Puri, Lahori Payye, Lahori Channa, Beef Nihari, Chicken Haleem, and Naan"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F3B2A]/92 text-[#F4B94A] text-xs font-semibold shadow-lg">
              <Clock className="w-3.5 h-3.5" />
              {WEEKEND_BUFFET.schedule}
            </div>
          </div>

          <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <BadshahiMark className="w-12 h-12 shrink-0 hidden sm:block" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DC3D38]">
                      Pakistani Food Cooked in Desi Ghee
                    </p>
                    <h3 className="mt-0.5 font-display text-3xl md:text-4xl font-bold text-[#165A2B]">
                      {WEEKEND_BUFFET.title}
                    </h3>
                  </div>
                </div>
                <div className="px-4 py-2.5 rounded-2xl bg-[#E8A028] text-[#0F3B2A] text-center shrink-0">
                  <span className="block font-display text-3xl font-extrabold leading-none">
                    ${WEEKEND_BUFFET.price.toFixed(2)}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em]">
                    Per Person
                  </span>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WEEKEND_BUFFET.items.map((dish) => (
                  <div
                    key={dish}
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#FAF4E8] border border-[#0F3B2A]/10 font-semibold text-[#0F3B2A] text-[14.5px]"
                  >
                    <Check className="w-4 h-4 text-[#B8292F] shrink-0" />
                    <span>{dish}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#0F3B2A]/10 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${RESTAURANT.whatsappNumber}?text=Assalam-o-Alaikum!%20I%20would%20like%20to%20reserve%20seats%20for%20the%20Weekend%20Buffet.`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#B8292F] hover:bg-[#8E1E23] text-[#FAF4E8] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Reserve on WhatsApp
              </a>
              <a
                href={`tel:${RESTAURANT.phoneTel}`}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border-2 border-[#0F3B2A] text-[#0F3B2A] hover:bg-[#0F3B2A] hover:text-[#FAF4E8] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>

        {/* Weekly Food Menu + One Box Iftaar Deal */}
        <div id="weekly-menu" className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
          <div className="lg:col-span-7 rounded-3xl p-7 md:p-9 bg-[#144B36] border border-[#E8A028]/35">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F4B94A]">
                  <Calendar className="w-3.5 h-3.5" />
                  Employees Food Menu
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-bold text-[#FAF4E8]">
                  Weekly Food Menu
                </h3>
                <p className="text-xs text-[#DCE8E1] mt-1">
                  Our Food is not so spicy so everyone can have it · Every Meal is served with{' '}
                  <strong className="text-[#FAF4E8]">two Naans Chutney and Sauces</strong>
                </p>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-[#E8A028] text-[#0F3B2A] text-center shrink-0">
                <span className="block font-display text-2xl font-extrabold leading-none">
                  $11.99
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.1em]">Per Meal</span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {WEEKLY_LUNCH_SPECIALS.map((item, idx) => {
                const active = idx === selectedDay;
                return (
                  <button
                    key={item.day}
                    type="button"
                    onClick={() => setSelectedDay(idx)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#E8A028] text-[#0F3B2A] shadow-sm'
                        : 'bg-[#0F3B2A]/60 text-[#FAF4E8] hover:bg-[#0F3B2A] border border-[#FAF4E8]/15'
                    }`}
                  >
                    {item.short}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl p-6 bg-[#0B2D20] border border-[#E8A028]/25">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F4B94A]">
                {currentSpecial.day}
              </p>
              <h4 className="mt-1 font-display text-3xl font-bold text-[#FAF4E8]">
                {currentSpecial.dish}
              </h4>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#E4ECE7]/90">
                {currentSpecial.description}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl p-7 md:p-9 bg-[#FFFDF9] text-[#1D1B18] border border-[#E8A028]/40 flex flex-col justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#B8292F]">
                <Package className="w-3.5 h-3.5" />
                {IFTAAR_BOX.subtitle}
              </p>
              <h3 className="mt-1.5 font-display text-3xl font-bold text-[#0F3B2A]">
                {IFTAAR_BOX.title}
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl p-4 bg-[#FAF4E8] border border-[#0F3B2A]/10">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#5C5347]">
                    For Single Serving
                  </span>
                  <p className="font-display text-3xl font-bold text-[#0F3B2A] mt-1 leading-none">
                    ${IFTAAR_BOX.singlePrice.toFixed(2)}
                  </p>
                </div>
                <div className="rounded-2xl p-4 bg-[#E8A028]/18 border border-[#E8A028]/55">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8E5B08]">
                    For Bulk Order
                  </span>
                  <p className="font-display text-3xl font-bold text-[#B8292F] mt-1 leading-none">
                    ${IFTAAR_BOX.bulkPrice.toFixed(2)}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5">
                {IFTAAR_BOX.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[14px] font-medium text-[#2A2621]">
                    <span className="w-2 h-2 rounded-full bg-[#B8292F] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`https://wa.me/${RESTAURANT.whatsappNumber}?text=Assalam-o-Alaikum!%20I%20would%20like%20to%20inquire%20about%20the%20One%20Box%20Iftaar%20Deal.`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#0F3B2A] hover:bg-[#16523A] text-[#FAF4E8] text-sm font-semibold transition-colors"
            >
              Order Boxes on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
