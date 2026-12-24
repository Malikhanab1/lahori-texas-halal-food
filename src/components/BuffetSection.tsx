import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { MedallionDivider } from './BrandCrest';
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
    <div id="buffet">
      {/* Split Band A: Weekend Buffet (50/50 exact Dera Khyber architectural split) */}
      <section className="bg-black border-b border-[#C28A36] inner-frame">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left 50%: Centered Editorial Details */}
          <div className="px-6 sm:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-center items-center text-center lg:border-r border-[#C28A36]">
            <p className="font-ui text-[11px] uppercase tracking-[0.26em] text-[#D9A857]">
              Lahori Texas Halal Food Columbus
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-[#EFE8DB] leading-tight">
              {WEEKEND_BUFFET.title}
            </h2>
            <p className="mt-2 font-serif italic text-[20px] text-[#D9A857]">
              “{WEEKEND_BUFFET.subtitle}”
            </p>

            <MedallionDivider className="w-full max-w-[260px] my-6" />

            <p className="font-display text-5xl text-[#EFE8DB] leading-none">
              ${WEEKEND_BUFFET.price.toFixed(2)}
            </p>
            <p className="mt-1.5 font-ui text-[11px] uppercase tracking-[0.22em] text-[#D9A857]">
              Per Person · {WEEKEND_BUFFET.schedule}
            </p>

            {/* Exact 6 Verbatim Dishes */}
            <ul className="mt-8 w-full max-w-md grid grid-cols-2 border-t border-l border-[#C28A36]/45">
              {WEEKEND_BUFFET.items.map((dish) => (
                <li
                  key={dish}
                  className="py-3.5 px-3 border-r border-b border-[#C28A36]/45 font-display text-[15px] text-[#EFE8DB]"
                >
                  {dish}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`https://wa.me/${RESTAURANT.whatsappNumber}?text=Assalam-o-Alaikum!%20I%20would%20like%20to%20reserve%20seats%20for%20the%20Weekend%20Buffet.`}
                target="_blank"
                rel="noreferrer"
                className="btn-cream"
              >
                <MessageCircle className="w-4 h-4" />
                Reserve on WhatsApp
              </a>
              <a href="#weekly-menu" className="btn-gold-outline">
                Weekly Food Menu
              </a>
            </div>
          </div>

          {/* Right 50%: Full-Bleed Weekend Buffet Photo */}
          <div className="relative min-h-[360px] lg:min-h-[600px] border-t lg:border-t-0 border-[#C28A36]">
            <img
              src="/images/weekend-buffet.jpg"
              alt="Weekend Buffet — Halwa Puri, Lahori Payye, Lahori Channa, Beef Nihari, Chicken Haleem, and Naan"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Split Band B: Reversed 50/50 — Employees Food Menu / Weekly Food Menu + One Box Iftaar Deal */}
      <section id="weekly-menu" className="bg-black border-b border-[#C28A36] inner-frame">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left 50%: Full-Bleed Photo */}
          <div className="relative min-h-[360px] lg:min-h-[620px] order-2 lg:order-1 border-t lg:border-t-0 lg:border-r border-[#C28A36]">
            <img
              src="/images/appetizers-chaat.jpg"
              alt="Lahori Texas Halal Food fresh appetizers, samosas, chaat, and fish pakora"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/25" />
          </div>

          {/* Right 50%: Verbatim Weekly Food Menu + Iftaar Deal Box */}
          <div className="px-6 sm:px-10 lg:px-14 py-16 md:py-20 order-1 lg:order-2 flex flex-col justify-center">
            <div className="text-center">
              <p className="font-ui text-[11px] uppercase tracking-[0.24em] text-[#D9A857]">
                Employees Food Menu · Only for $11.99
              </p>
              <h3 className="mt-2 font-display text-3xl md:text-4xl text-[#EFE8DB]">
                Weekly Food Menu
              </h3>
              <p className="mt-2 font-serif italic text-[17px] text-[#EFE8DB]/78">
                Our Food is not so spicy so everyone can have it · Every Meal is served with two
                Naans Chutney and Sauces
              </p>
            </div>

            {/* Sharp Rectangular Day Tabs */}
            <div className="mt-7 grid grid-cols-7 border border-[#C28A36]">
              {WEEKLY_LUNCH_SPECIALS.map((item, idx) => {
                const active = idx === selectedDay;
                return (
                  <button
                    key={item.day}
                    type="button"
                    onClick={() => setSelectedDay(idx)}
                    className={`py-2.5 text-[11px] font-display uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                      idx < 6 ? 'border-r border-[#C28A36]/50' : ''
                    } ${
                      active
                        ? 'bg-[#7D1924] text-[#EFE8DB]'
                        : 'bg-black text-[#D9A857] hover:bg-[#C28A36]/15'
                    }`}
                  >
                    {item.short}
                  </button>
                );
              })}
            </div>

            {/* Selected Day Card */}
            <div className="border border-t-0 border-[#C28A36] bg-[#0F0708] p-6 text-center">
              <p className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#D9A857]">
                {currentSpecial.day}
              </p>
              <h4 className="mt-1.5 font-display text-3xl text-[#EFE8DB]">
                {currentSpecial.dish}
              </h4>
              <p className="mt-2 font-serif text-[17px] leading-relaxed text-[#EFE8DB]/82">
                {currentSpecial.description}
              </p>
            </div>

            {/* One Box Iftaar Deal — Double-Bordered Recessed Box */}
            <div className="mt-8 border border-[#C28A36] p-1.5 bg-[#080405]">
              <div className="border border-[#C28A36]/55 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#C28A36]/35 pb-3">
                  <div>
                    <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#D9A857]">
                      {IFTAAR_BOX.subtitle}
                    </p>
                    <h4 className="font-display text-2xl text-[#EFE8DB]">{IFTAAR_BOX.title}</h4>
                  </div>
                  <div className="text-right font-display">
                    <span className="text-sm text-[#EFE8DB]/85">Single </span>
                    <span className="text-xl text-[#D9A857]">
                      ${IFTAAR_BOX.singlePrice.toFixed(2)}
                    </span>
                    <span className="mx-2 text-[#C28A36]/60">|</span>
                    <span className="text-sm text-[#EFE8DB]/85">Bulk </span>
                    <span className="text-xl text-[#D9A857]">
                      ${IFTAAR_BOX.bulkPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 font-serif text-[16.5px] text-[#EFE8DB]/88">
                  {IFTAAR_BOX.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rotate-45 bg-[#C28A36] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
