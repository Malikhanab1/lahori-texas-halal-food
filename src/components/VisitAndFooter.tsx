import { Clock, ExternalLink, Facebook, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrassDivider, BrandCrest } from './BrandCrest';
import { HOURS, RESTAURANT, getColumbusOpenStatus } from '../data/restaurant';

export function VisitAndFooter() {
  const status = getColumbusOpenStatus();

  return (
    <footer id="visit" className="relative bg-[#0A0705] border-t border-[#D49B3E]/25">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-20 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Info & Hours Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D49B3E]">
                Visit Our Kitchen
              </p>
              <h2 className="mt-2 font-display text-4xl md:text-5xl font-medium text-[#FBF6EC] leading-tight">
                Find Us on <span className="italic text-[#EBC47A]">Sullivant Ave</span>
              </h2>
              <BrassDivider className="mt-4 max-w-[160px]" />

              <div className="mt-7 space-y-4 text-sm text-[#DCD1C0]">
                <a
                  href={RESTAURANT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 hover:text-[#EBC47A] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#D49B3E] mt-1 shrink-0" />
                  <span>{RESTAURANT.addressFull}</span>
                </a>
                <a
                  href={`tel:${RESTAURANT.phoneTel}`}
                  className="flex items-center gap-3 hover:text-[#EBC47A] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D49B3E] shrink-0" />
                  <span>{RESTAURANT.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${RESTAURANT.email}`}
                  className="flex items-center gap-3 hover:text-[#EBC47A] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D49B3E] shrink-0" />
                  <span>{RESTAURANT.email}</span>
                </a>
              </div>
            </div>

            {/* Hours Card */}
            <div className="rounded-2xl p-6 bg-[#130E0A] border border-[#D49B3E]/20">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D49B3E]">
                  <Clock className="w-3.5 h-3.5" />
                  Opening Hours
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                    status.isOpen ? 'text-emerald-400' : 'text-amber-300'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      status.isOpen ? 'bg-emerald-400' : 'bg-amber-300'
                    }`}
                  />
                  {status.statusText}
                </span>
              </div>

              <dl className="space-y-2 text-[13.5px]">
                {HOURS.map((h) => {
                  const isToday = h.dayIndex === status.todayIndex;
                  return (
                    <div
                      key={h.day}
                      className={`flex items-center justify-between py-1.5 px-2.5 rounded-lg ${
                        isToday ? 'bg-[#D49B3E]/12 text-[#EBC47A] font-semibold' : 'text-[#CBC0B0]'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{h.day}</span>
                        {isToday ? (
                          <span className="text-[9px] uppercase tracking-[0.16em] px-1.5 py-0.5 rounded bg-[#D49B3E]/20">
                            Today
                          </span>
                        ) : null}
                      </dt>
                      <dd className={`tabular-nums ${h.openHour === null ? 'text-[#C15955]' : ''}`}>
                        {h.label}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>

          {/* Interactive Map Column */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="rounded-3xl overflow-hidden border border-[#D49B3E]/30 bg-[#15100C] flex flex-col">
              <div className="relative h-[320px] lg:h-[360px] bg-[#15100C] bg-jali-dark">
                <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
                  <div className="w-14 h-14 rounded-full bg-[#D49B3E]/15 border border-[#D49B3E]/45 flex items-center justify-center mb-4">
                    <MapPin className="w-6 h-6 text-[#EBC47A]" />
                  </div>
                  <p className="font-display text-3xl text-[#FBF6EC]">Lahori Texas Halal Food</p>
                  <p className="mt-1.5 text-sm text-[#CBBFAB]">{RESTAURANT.addressFull}</p>
                </div>

                <iframe
                  title="Lahori Texas Halal Food Location Map"
                  src={RESTAURANT.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="relative z-10 w-full h-full border-0"
                />
              </div>

              <div className="px-6 py-4 bg-[#120D0A] border-t border-[#D49B3E]/20 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#D49B3E]/12 border border-[#D49B3E]/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#EBC47A]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#FBF6EC] truncate">
                      {RESTAURANT.address}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#A99C8B]">
                      Free Street & Lot Parking · Westside Columbus
                    </p>
                  </div>
                </div>
                <a
                  href={RESTAURANT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D49B3E] hover:bg-[#EBC47A] text-[#0E0A08] text-xs font-semibold uppercase tracking-[0.14em] transition-colors shrink-0"
                >
                  Get Directions
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Community Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 bg-[#140F0B] border border-[#D49B3E]/18">
              <p className="text-sm text-[#CFC4B4]">
                Join our <strong className="text-[#FBF6EC]">WhatsApp Community</strong> for weekend
                buffet specials & fresh updates.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={RESTAURANT.whatsappCommunityUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E4D3B] hover:bg-[#27654D] text-[#F5EFE4] text-xs font-semibold tracking-[0.06em] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Community
                </a>
                <a
                  href={RESTAURANT.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:border-[#D49B3E]/50 text-[#E6DCCB] text-xs font-semibold tracking-[0.06em] transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5 text-[#D49B3E]" />
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Brand Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <BrandCrest size="sm" />
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-[#A99C8B]">
            <a href="#signatures" className="hover:text-[#EBC47A] transition-colors">
              Signatures
            </a>
            <a href="#buffet" className="hover:text-[#EBC47A] transition-colors">
              Weekend Buffet
            </a>
            <a href="#menu" className="hover:text-[#EBC47A] transition-colors">
              Menu
            </a>
            <a href="#catering" className="hover:text-[#EBC47A] transition-colors">
              Catering
            </a>
          </div>
          <p className="text-xs text-[#8D8070]">
            © {new Date().getFullYear()} {RESTAURANT.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
