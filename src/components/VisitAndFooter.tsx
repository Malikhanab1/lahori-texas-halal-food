import { Clock, ExternalLink, Facebook, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandCrest, BrandLogoMark, SaffronRule } from './BrandCrest';
import { HOURS, RESTAURANT, getColumbusOpenStatus } from '../data/restaurant';

export function VisitAndFooter() {
  const status = getColumbusOpenStatus();

  return (
    <footer id="visit" className="bg-[#050E0A] text-[#F2ECE1] border-t border-[#D4A24C]/22">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-20 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-7">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4A24C]">
                Visit Our Kitchen
              </p>
              <h2 className="mt-2 font-display text-4xl md:text-5xl font-medium text-[#F6F1E7] leading-tight">
                Find Us on <span className="italic text-[#E7C073]">Sullivant Ave</span>
              </h2>
              <SaffronRule className="mt-4 max-w-[160px]" />

              <div className="mt-6 space-y-3 text-sm text-[#D7E0DA]">
                <a
                  href={RESTAURANT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 hover:text-[#E7C073]"
                >
                  <MapPin className="w-4 h-4 text-[#D4A24C] mt-0.5 shrink-0" />
                  <span>{RESTAURANT.addressFull}</span>
                </a>
                <a
                  href={`tel:${RESTAURANT.phoneTel}`}
                  className="flex items-center gap-3 hover:text-[#E7C073]"
                >
                  <Phone className="w-4 h-4 text-[#D4A24C] shrink-0" />
                  <span>{RESTAURANT.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${RESTAURANT.email}`}
                  className="flex items-center gap-3 hover:text-[#E7C073]"
                >
                  <Mail className="w-4 h-4 text-[#D4A24C] shrink-0" />
                  <span>{RESTAURANT.email}</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl p-6 bg-[#0C1D16] border border-[#D4A24C]/22">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#D4A24C]">
                  <Clock className="w-3.5 h-3.5" />
                  Opening Hours
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-[#E7C073]">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      status.isOpen ? 'bg-emerald-400' : 'bg-[#D4A24C]'
                    }`}
                  />
                  {status.statusText}
                </span>
              </div>

              <dl className="space-y-1.5 text-[13px]">
                {HOURS.map((h) => {
                  const isToday = h.dayIndex === status.todayIndex;
                  return (
                    <div
                      key={h.day}
                      className={`flex items-center justify-between px-3 py-1.5 rounded-lg ${
                        isToday
                          ? 'bg-[#D4A24C]/16 text-[#E7C073] font-semibold'
                          : 'text-[#C6D1CA]'
                      }`}
                    >
                      <dt>
                        {h.day}
                        {isToday ? (
                          <span className="ml-2 text-[9px] uppercase tracking-wider opacity-85">
                            Today
                          </span>
                        ) : null}
                      </dt>
                      <dd className={`tabular-nums ${h.openHour === null ? 'text-[#E07A74]' : ''}`}>
                        {h.label}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#D4A24C]/25 bg-[#0C1D16] flex flex-col isolate">
            <div className="relative h-[320px] lg:flex-1 lg:min-h-[360px] overflow-hidden bg-[#07130E]">
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
                <BrandLogoMark className="w-14 h-14 mb-3" />
                <p className="font-display text-2xl text-[#F6F1E7]">Lahori Texas Halal Food</p>
                <p className="text-sm text-[#9AA8A0] mt-1">{RESTAURANT.addressFull}</p>
              </div>
              <iframe
                title="Lahori Texas Halal Food Location Map"
                src={RESTAURANT.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 w-full h-full border-0"
              />
            </div>

            <div className="px-6 py-4 bg-[#07130E] border-t border-[#D4A24C]/20 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm text-[#D7E0DA]">{RESTAURANT.address}</span>
              <a
                href={RESTAURANT.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-saffron inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Directory Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <BrandCrest tone="dark" size="lg" />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={RESTAURANT.whatsappCommunityUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#11261D] hover:bg-[#1B3D2F] border border-[#D4A24C]/30 text-xs font-medium text-[#E7C073] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp Community
            </a>
            <a
              href={RESTAURANT.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:border-[#D4A24C]/50 text-xs font-medium text-[#F2ECE1] transition-colors"
            >
              <Facebook className="w-3.5 h-3.5 text-[#D4A24C]" />
              Facebook
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-[#E7C073] tracking-[0.14em] uppercase text-[10.5px]">
              100% Zabiha Halal · Columbus, OH
            </p>
            <p className="text-xs text-[#8C9A92] mt-1">
              © {new Date().getFullYear()} {RESTAURANT.fullName}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
