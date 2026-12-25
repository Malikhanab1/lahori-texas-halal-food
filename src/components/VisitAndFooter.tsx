import { Clock, ExternalLink, Facebook, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandCrest, BadshahiMark, SpiceRule } from './BrandCrest';
import { HOURS, RESTAURANT, getColumbusOpenStatus } from '../data/restaurant';

export function VisitAndFooter() {
  const status = getColumbusOpenStatus();

  return (
    <>
      {/* Visit Us Band (Warm Daylight Ivory) */}
      <section id="visit" className="py-20 md:py-24 bg-[#FAF4E8]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#B8292F]">
                  Visit Us
                </p>
                <h2 className="mt-2 font-display text-4xl md:text-5xl font-bold text-[#0F3B2A] leading-tight">
                  Find Us in <span className="italic font-semibold text-[#B8292F]">Columbus</span>
                </h2>
                <SpiceRule className="mt-4" />

                <div className="mt-6 space-y-3 text-sm text-[#2A2621]">
                  <a
                    href={RESTAURANT.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-3 font-medium hover:text-[#B8292F]"
                  >
                    <MapPin className="w-4 h-4 text-[#B8292F] mt-0.5 shrink-0" />
                    <span>{RESTAURANT.addressFull}</span>
                  </a>
                  <a
                    href={`tel:${RESTAURANT.phoneTel}`}
                    className="flex items-center gap-3 font-semibold text-[#0F3B2A] hover:text-[#B8292F]"
                  >
                    <Phone className="w-4 h-4 text-[#B8292F] shrink-0" />
                    <span>{RESTAURANT.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${RESTAURANT.email}`}
                    className="flex items-center gap-3 font-medium hover:text-[#B8292F]"
                  >
                    <Mail className="w-4 h-4 text-[#B8292F] shrink-0" />
                    <span>{RESTAURANT.email}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl p-6 bg-[#FFFDF9] border border-[#0F3B2A]/12 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0F3B2A]">
                    <Clock className="w-4 h-4 text-[#B8292F]" />
                    Opening Hours
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3B2A]">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        status.isOpen ? 'bg-emerald-600' : 'bg-[#B8292F]'
                      }`}
                    />
                    {status.statusText}
                  </span>
                </div>

                <dl className="space-y-1.5 text-[13.5px]">
                  {HOURS.map((h) => {
                    const isToday = h.dayIndex === status.todayIndex;
                    return (
                      <div
                        key={h.day}
                        className={`flex items-center justify-between px-3 py-1.5 rounded-lg ${
                          isToday
                            ? 'bg-[#E8A028]/22 text-[#0F3B2A] font-bold'
                            : 'text-[#4B4339]'
                        }`}
                      >
                        <dt>
                          {h.day}
                          {isToday ? (
                            <span className="ml-2 text-[10px] uppercase tracking-wider text-[#B8292F]">
                              Today
                            </span>
                          ) : null}
                        </dt>
                        <dd className={`tabular-nums ${h.openHour === null ? 'text-[#B8292F] font-semibold' : ''}`}>
                          {h.label}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="rounded-3xl overflow-hidden border border-[#0F3B2A]/15 bg-[#FFFDF9] shadow-[0_14px_38px_rgba(15,59,42,0.08)] flex flex-col flex-1 isolate">
                <div className="relative h-[320px] lg:flex-1 lg:min-h-[340px] bg-[#F2E8D5] overflow-hidden">
                  <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
                    <BadshahiMark className="w-14 h-14 mb-3" />
                    <p className="font-display text-2xl font-bold text-[#165A2B]">
                      Lahori Texas Halal Food
                    </p>
                    <p className="text-sm text-[#5C5347] mt-1">{RESTAURANT.addressFull}</p>
                  </div>
                  <iframe
                    title="Lahori Texas Halal Food Location Map"
                    src={RESTAURANT.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="relative z-10 w-full h-full border-0"
                  />
                </div>
                <div className="px-6 py-4 bg-[#FFFDF9] border-t border-[#0F3B2A]/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-sm font-semibold text-[#0F3B2A]">{RESTAURANT.address}</span>
                  <a
                    href={RESTAURANT.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B8292F] hover:bg-[#8E1E23] text-[#FAF4E8] text-xs font-semibold transition-colors"
                  >
                    Get Directions
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grounded Lahori Forest Green Footer */}
      <footer className="bg-[#0F3B2A] text-[#FAF4E8] border-t-4 border-[#E8A028]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FAF4E8]/12">
            <div className="md:col-span-5 space-y-4">
              <BrandCrest tone="dark" size="lg" />
              <p className="text-sm text-[#DCE8E1]/85 leading-relaxed max-w-sm">
                Authentic Lahori Pakistani halal cuisine in Columbus, Ohio. Breakfast, Lunch,
                Dinner, Weekend Desi Ghee Buffet, and Catering.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={RESTAURANT.whatsappCommunityUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8A028] hover:bg-[#F4B94A] text-[#0F3B2A] text-xs font-bold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Community
                </a>
                <a
                  href={RESTAURANT.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FAF4E8]/25 hover:border-[#F4B94A] text-[#FAF4E8] text-xs font-semibold transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5 text-[#F4B94A]" />
                  Facebook
                </a>
              </div>
            </div>

            <div className="md:col-span-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4B94A] mb-3">
                Explore
              </p>
              <ul className="space-y-2 text-sm text-[#DCE8E1]/85">
                <li><a href="#featured" className="hover:text-[#F4B94A]">Featured Dishes</a></li>
                <li><a href="#menu" className="hover:text-[#F4B94A]">Full Menu (63)</a></li>
                <li><a href="#craft" className="hover:text-[#F4B94A]">Our Story</a></li>
                <li><a href="#catering" className="hover:text-[#F4B94A]">Catering</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4B94A] mb-3">
                Buffet & Deals
              </p>
              <ul className="space-y-2 text-sm text-[#DCE8E1]/85">
                <li><a href="#buffet" className="hover:text-[#F4B94A]">Weekend Buffet</a></li>
                <li><a href="#weekly-menu" className="hover:text-[#F4B94A]">Weekly Food Menu</a></li>
                <li><a href="#weekly-menu" className="hover:text-[#F4B94A]">One Box Iftaar Deal</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4B94A] mb-3">
                Contact
              </p>
              <ul className="space-y-2 text-sm text-[#DCE8E1]/85">
                <li>{RESTAURANT.address}</li>
                <li>
                  <a href={`tel:${RESTAURANT.phoneTel}`} className="text-[#F4B94A] font-semibold">
                    {RESTAURANT.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${RESTAURANT.email}`} className="hover:text-[#F4B94A]">
                    {RESTAURANT.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#DCE8E1]/70">
            <p>© {new Date().getFullYear()} {RESTAURANT.fullName}. All rights reserved.</p>
            <p className="font-urdu text-[16px] text-[#F4B94A]">لاہوری ٹیکساس حلال فوڈ</p>
          </div>
        </div>
      </footer>
    </>
  );
}
