import { useState } from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CornerFretwork, MedallionDivider, NotchedPlaque, StarEmblem } from './BrandCrest';
import { HOURS, RESTAURANT, getColumbusOpenStatus } from '../data/restaurant';

const VISIT_TABS = [
  {
    id: 'dine-in',
    label: 'Main Dining',
    heading: 'COLUMBUS, OH',
    note: 'Full 63-item Lahori, BBQ, Cultural & Fast Food menu served fresh daily (closed Mondays).',
  },
  {
    id: 'buffet',
    label: 'Weekend Buffet',
    heading: 'SAT & SUN · 11 AM – 3 PM',
    note: '$16.99 per person — Pakistani food cooked in desi ghee: Lahori Payye, Lahori Channa, Beef Nihari, Halwa Puri, Chicken Haleem & Naan.',
  },
  {
    id: 'catering',
    label: 'Catering',
    heading: 'EVENTS & TRAYS',
    note: 'Weddings, Nikah, Birthday Parties, Corporate Parties & Aftari. Call (614) 670-7868, (614) 701-7191, or (614) 462-0400.',
  },
  {
    id: 'whatsapp',
    label: 'Order Online',
    heading: 'WHATSAPP PICKUP',
    note: 'Build your order in the Order Bag and send it straight to our counter on WhatsApp for fast confirmation.',
  },
] as const;

export function VisitAndFooter() {
  const status = getColumbusOpenStatus();
  const [activeTab, setActiveTab] = useState<(typeof VISIT_TABS)[number]['id']>('dine-in');
  const currentTab = VISIT_TABS.find((t) => t.id === activeTab)!;

  return (
    <>
      {/* Band 11: Exact Dera Khyber 50/50 Visit Us Split */}
      <section id="visit" className="bg-black border-b border-[#C28A36] inner-frame">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left 50%: Architectural Map Frame + Dedicated Directions Strip */}
          <div className="flex flex-col lg:border-r border-[#C28A36]">
            <div className="relative h-[380px] lg:flex-1 lg:min-h-[460px] bg-[#0B0706]">
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
                <StarEmblem className="w-12 h-12 mb-4" />
                <p className="font-display text-2xl text-[#EFE8DB]">Lahori Texas Halal Food</p>
                <p className="mt-1 font-serif text-[16px] text-[#D9A857]">{RESTAURANT.addressFull}</p>
              </div>
              <iframe
                title="Lahori Texas Halal Food Columbus Map"
                src={RESTAURANT.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 w-full h-full border-0"
              />
            </div>

            <div className="px-6 py-4 bg-[#050203] border-t border-[#C28A36] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9A857] shrink-0" />
                <span className="font-display text-xs uppercase tracking-[0.14em] text-[#EFE8DB]">
                  {RESTAURANT.address}
                </span>
              </div>
              <a
                href={RESTAURANT.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.16em] text-[#D9A857] hover:text-[#ECC474]"
              >
                Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right 50%: Visit Us Tabs, Medallion Divider, Hours & CTAs */}
          <div className="px-6 sm:px-10 lg:px-14 py-16 md:py-20 text-center flex flex-col justify-center">
            <h2 className="font-display text-4xl md:text-5xl text-[#EFE8DB]">Visit Us</h2>

            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-xl mx-auto w-full">
              {VISIT_TABS.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2.5 px-2 font-display text-[10.5px] uppercase tracking-[0.13em] border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#7D1924] border-[#7D1924] text-[#EFE8DB]'
                        : 'bg-black border-[#C28A36]/75 text-[#EFE8DB] hover:border-[#ECC474]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <MedallionDivider className="max-w-md mx-auto w-full my-7" />

            <p className="font-ui text-[11px] uppercase tracking-[0.24em] text-[#D9A857]">
              {currentTab.heading}
            </p>
            <p className="mt-2 font-serif text-[17px] text-[#EFE8DB]/82 max-w-md mx-auto">
              {currentTab.note}
            </p>

            {/* Clean Hours Table */}
            <dl className="mt-7 max-w-md mx-auto w-full border border-[#C28A36]/40 bg-[#080405] text-[13px] font-display">
              {HOURS.map((h) => {
                const isToday = h.dayIndex === status.todayIndex;
                return (
                  <div
                    key={h.day}
                    className={`flex items-center justify-between px-4 py-2 border-b last:border-b-0 border-[#C28A36]/22 ${
                      isToday ? 'bg-[#7D1924]/35 text-[#ECC474]' : 'text-[#EFE8DB]/85'
                    }`}
                  >
                    <dt>
                      {h.day}
                      {isToday ? <span className="ml-2 font-ui text-[9px] uppercase tracking-[0.16em]">(Today)</span> : null}
                    </dt>
                    <dd className={`tabular-nums ${h.openHour === null ? 'text-[#D97A73]' : ''}`}>
                      {h.label}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href={RESTAURANT.whatsappBookingUrl} target="_blank" rel="noreferrer" className="btn-cream">
                Book via WhatsApp
              </a>
              <a href={`tel:${RESTAURANT.phoneTel}`} className="btn-gold-outline">
                <Phone className="w-3.5 h-3.5" />
                {RESTAURANT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Band 12: Exact Dera Khyber Architectural Directory Footer */}
      <footer className="relative bg-black inner-frame overflow-hidden pb-[54px] lg:pb-0">
        {/* Directory Columns */}
        <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10">
          <div>
            <p className="font-ui text-[10.5px] uppercase tracking-[0.22em] text-[#D9A857] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 font-display text-[13px] text-[#EFE8DB]/85">
              <li><a href="#top" className="hover:text-[#D9A857]">Home</a></li>
              <li><a href="#featured" className="hover:text-[#D9A857]">Featured Dishes</a></li>
              <li><a href="#experience" className="hover:text-[#D9A857]">The Experience</a></li>
              <li><a href="#craft" className="hover:text-[#D9A857]">Our Craft</a></li>
            </ul>
          </div>

          <div>
            <p className="font-ui text-[10.5px] uppercase tracking-[0.22em] text-[#D9A857] mb-4">
              Menus
            </p>
            <ul className="space-y-2.5 font-display text-[13px] text-[#EFE8DB]/85">
              <li><a href="#menu" className="hover:text-[#D9A857]">Full Menu (63)</a></li>
              <li><a href="#buffet" className="hover:text-[#D9A857]">Weekend Buffet</a></li>
              <li><a href="#weekly-menu" className="hover:text-[#D9A857]">Weekly Food Menu</a></li>
              <li><a href="#weekly-menu" className="hover:text-[#D9A857]">One Box Iftaar Deal</a></li>
            </ul>
          </div>

          <div>
            <p className="font-ui text-[10.5px] uppercase tracking-[0.22em] text-[#D9A857] mb-4">
              Services
            </p>
            <ul className="space-y-2.5 font-display text-[13px] text-[#EFE8DB]/85">
              <li><a href="#catering" className="hover:text-[#D9A857]">Wedding & Nikah</a></li>
              <li><a href="#catering" className="hover:text-[#D9A857]">Corporate Parties</a></li>
              <li><a href="#catering" className="hover:text-[#D9A857]">Birthday Events</a></li>
              <li><a href="#catering" className="hover:text-[#D9A857]">Aftari Boxes</a></li>
            </ul>
          </div>

          <div>
            <p className="font-ui text-[10.5px] uppercase tracking-[0.22em] text-[#D9A857] mb-4">
              Connect
            </p>
            <ul className="space-y-2.5 font-display text-[13px] text-[#EFE8DB]/85">
              <li>
                <a href={RESTAURANT.facebookUrl} target="_blank" rel="noreferrer" className="hover:text-[#D9A857]">
                  Facebook ↗
                </a>
              </li>
              <li>
                <a href={RESTAURANT.whatsappCommunityUrl} target="_blank" rel="noreferrer" className="hover:text-[#D9A857]">
                  WhatsApp Community ↗
                </a>
              </li>
              <li>
                <a href={RESTAURANT.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-[#D9A857]">
                  Google Maps ↗
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="font-ui text-[10.5px] uppercase tracking-[0.22em] text-[#D9A857] mb-4">
              Contact Us
            </p>
            <ul className="space-y-2.5 font-display text-[13px] text-[#EFE8DB]/85">
              <li>
                <a href={`tel:${RESTAURANT.phoneTel}`} className="hover:text-[#D9A857]">
                  {RESTAURANT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${RESTAURANT.email}`} className="inline-flex items-center gap-1.5 hover:text-[#D9A857] break-all">
                  <Mail className="w-3.5 h-3.5 text-[#D9A857] shrink-0" />
                  {RESTAURANT.email}
                </a>
              </li>
              <li className="text-[#EFE8DB]/65 text-xs pt-1">{RESTAURANT.address}</li>
            </ul>
          </div>
        </div>

        {/* Giant Outlined Hollow Wordmark Signature */}
        <div className="relative py-12 md:py-16 px-5 border-t border-[#C28A36]/30 flex flex-wrap items-center justify-center gap-4 sm:gap-7">
          <span className="font-display wordmark-outline text-[clamp(2.4rem,6.5vw,5.6rem)] leading-none uppercase">
            Lahori
          </span>
          <div className="relative">
            <div className="absolute inset-0 rounded-full blur-2xl bg-[#7D1924]/55 pointer-events-none" />
            <StarEmblem variant="burgundy" className="relative w-14 h-14 sm:w-20 sm:h-20" />
          </div>
          <span className="font-display wordmark-outline text-[clamp(2.4rem,6.5vw,5.6rem)] leading-none uppercase">
            Texas
          </span>
        </div>

        {/* Bottom Legal Bar with Overlapping Centered Notched Plaque + Corner Fretwork */}
        <div className="relative border-t border-[#C28A36] min-h-[84px] px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <CornerFretwork className="hidden lg:block absolute bottom-0 left-[34px] w-7 h-7" flipY />
          <CornerFretwork className="hidden lg:block absolute bottom-0 right-[34px] w-7 h-7" flipX flipY />

          <div className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <NotchedPlaque>
              <span className="font-display text-[11px] uppercase tracking-[0.18em] text-[#EFE8DB] whitespace-nowrap">
                Columbus, OH · 2432 Sullivant Ave
              </span>
            </NotchedPlaque>
          </div>

          <p className="font-display text-xs tracking-[0.1em] text-[#EFE8DB]/78">
            © {new Date().getFullYear()} {RESTAURANT.fullName}
            <span className="mx-2.5 text-[#C28A36]">◆</span>
            {RESTAURANT.phoneDisplay}
          </p>

          <p className="font-display text-xs tracking-[0.1em] text-[#D9A857]">
            ◆ 100% Zabiha Halal
          </p>
        </div>
      </footer>
    </>
  );
}
