import { Link } from 'react-router-dom';
import { Facebook, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandCrest } from './BrandCrest';
import { RESTAURANT } from '../data/restaurant';

export function Footer() {
  return (
    <footer className="bg-[#050E0A] text-[#F2ECE1] border-t border-[#D4A24C]/22 no-print">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-4 space-y-4">
            <BrandCrest tone="dark" size="lg" />
            <p className="text-sm text-[#9AA8A0] leading-relaxed max-w-xs font-light">
              Authentic Lahori Pakistani halal cuisine in Columbus, Ohio — Breakfast, Lunch,
              Dinner, Weekend Desi Ghee Buffet & Event Catering.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={RESTAURANT.whatsappCommunityUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#11261D] hover:bg-[#1B3D2F] border border-[#D4A24C]/30 text-xs font-medium text-[#E7C073] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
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
          </div>

          <div className="lg:col-span-2">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#D4A24C] mb-4">
              Pages
            </p>
            <ul className="space-y-2.5 text-sm text-[#C6D1CA] font-light">
              <li><Link to="/" className="hover:text-[#E7C073] transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-[#E7C073] transition-colors">Full Menu</Link></li>
              <li><Link to="/buffet" className="hover:text-[#E7C073] transition-colors">Weekend Buffet</Link></li>
              <li><Link to="/catering" className="hover:text-[#E7C073] transition-colors">Catering</Link></li>
              <li><Link to="/about" className="hover:text-[#E7C073] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#E7C073] transition-colors">Contact & Map</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#D4A24C] mb-4">
              Hours (Columbus, OH)
            </p>
            <ul className="space-y-2 text-sm text-[#C6D1CA] font-light">
              <li className="flex justify-between gap-4">
                <span>Monday</span>
                <span className="text-[#E07A74]">Closed</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Tue – Fri</span>
                <span className="tabular-nums">11 AM – 10 PM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sat – Sun</span>
                <span className="tabular-nums">11 AM – 11 PM</span>
              </li>
              <li className="pt-2 border-t border-white/8 flex justify-between gap-4 text-[#E7C073]">
                <span>Buffet</span>
                <span className="tabular-nums">Sat–Sun · 11–3</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#D4A24C] mb-4">
              Visit & Order
            </p>
            <ul className="space-y-3 text-sm text-[#C6D1CA] font-light">
              <li>
                <a
                  href={RESTAURANT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 hover:text-[#E7C073] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#D4A24C] mt-0.5 shrink-0" />
                  <span>{RESTAURANT.addressFull}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${RESTAURANT.phoneTel}`}
                  className="flex items-center gap-2.5 text-[#E7C073] hover:text-[#F2ECE1] transition-colors font-medium"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{RESTAURANT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${RESTAURANT.email}`}
                  className="flex items-center gap-2.5 hover:text-[#E7C073] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D4A24C] shrink-0" />
                  <span>{RESTAURANT.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8C9A92]">
          <p>© {new Date().getFullYear()} {RESTAURANT.fullName}. All rights reserved.</p>
          <p className="text-[#E7C073] tracking-[0.14em] uppercase text-[10.5px]">
            100% Zabiha Halal · Columbus, OH
          </p>
        </div>
      </div>
    </footer>
  );
}
