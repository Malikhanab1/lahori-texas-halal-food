import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Flame, MapPin, ShieldCheck, Utensils } from 'lucide-react';
import { BrassDivider } from './BrandCrest';
import { RESTAURANT, getColumbusOpenStatus } from '../data/restaurant';

export function Hero() {
  const status = getColumbusOpenStatus();

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#0E0A08]"
    >
      {/* Full-bleed editorial photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-banquet.jpg"
          alt="Sizzling Lahori mutton karahi, beef nihari, charcoal seekh kababs, saffron biryani, and blistered naan"
          className="w-full h-full object-cover object-center scale-[1.03]"
        />
        {/* Layered atmospheric scrims for unmistakable contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0A08]/95 via-[#0E0A08]/72 to-[#0E0A08]/32" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A08] via-transparent to-[#0E0A08]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_48%,rgba(212,155,62,0.12),transparent_48%)]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-8 pt-32 md:pt-40 pb-14 flex-1 flex items-center">
        <div className="max-w-2xl">
          {/* Live status + Heritage eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 mb-7"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E0A08]/75 backdrop-blur-md border border-[#D49B3E]/35 text-[11px] font-medium uppercase tracking-[0.18em] text-[#EBC47A]">
              <span
                className={`w-2 h-2 rounded-full ${
                  status.isOpen ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]' : 'bg-amber-400'
                }`}
              />
              {status.statusText} · {status.detailText}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#D8CCB8]/85">
              <MapPin className="w-3.5 h-3.5 text-[#D49B3E]" />
              Sullivant Ave · Columbus, OH
            </span>
          </motion.div>

          {/* Monumental Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-medium text-[#FBF6EC] text-[clamp(3.15rem,7.2vw,6.2rem)] leading-[0.94] tracking-[-0.015em]"
          >
            The Royal Fire
            <span className="block italic text-[#EBC47A] font-normal mt-1">
              of Lahore,
            </span>
            <span className="block mt-1">Served in Ohio.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7"
          >
            <BrassDivider className="max-w-[210px] mb-5" />
            <p className="text-[15px] md:text-[17px] leading-relaxed text-[#E3D8C6]/90 max-w-xl font-light">
              Overnight-simmered <span className="text-[#F5EFE4] font-medium">Beef Nihari</span>, iron-wok{' '}
              <span className="text-[#F5EFE4] font-medium">Goat Karahi</span>, live charcoal BBQ, and our{' '}
              <span className="text-[#EBC47A] font-medium">Saturday & Sunday Desi Ghee Buffet</span> — crafted fresh
              daily with 100% zabiha halal meats and whole Lahori spices.
            </p>
          </motion.div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#menu"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#D49B3E] hover:bg-[#EBC47A] text-[#0E0A08] font-semibold text-[13px] uppercase tracking-[0.14em] transition-all shadow-[0_12px_36px_rgba(212,155,62,0.28)]"
            >
              <span>Explore Full Menu</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#buffet"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#0E0A08]/65 backdrop-blur-sm border border-[#EBC47A]/40 hover:border-[#EBC47A] hover:bg-[#1E4D3B]/45 text-[#F5EFE4] font-medium text-[13px] uppercase tracking-[0.14em] transition-all"
            >
              <span>Weekend Buffet · $16.99</span>
              <ArrowDownRight className="w-4 h-4 text-[#EBC47A]" />
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.48 }}
            className="mt-7 text-xs tracking-[0.14em] uppercase text-[#B7AA98]"
          >
            Dine-In · Takeout ·{' '}
            <a
              href={RESTAURANT.whatsappBookingUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#EBC47A] hover:underline underline-offset-4"
            >
              WhatsApp Catering & Reservations
            </a>
          </motion.p>
        </div>
      </div>

      {/* Bottom Heritage Proof Bar */}
      <div className="relative z-10 border-t border-[#D49B3E]/20 bg-[#0E0A08]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Utensils, value: '63 Dishes', label: 'Desi, BBQ, Chaat & Fast Food' },
            { icon: ShieldCheck, value: '100% Halal', label: 'Fresh Zabiha Meat Daily' },
            { icon: Flame, value: '$16.99 Buffet', label: 'Sat & Sun · 11 AM – 3 PM' },
            { icon: MapPin, value: '2432 Sullivant', label: 'Columbus, OH 43204' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={value} className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full border border-[#D49B3E]/30 bg-[#D49B3E]/8 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-[#EBC47A]" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-xl leading-none text-[#F5EFE4] font-semibold">{value}</p>
                <p className="text-[11px] text-[#A99C8B] mt-1 tracking-[0.04em] truncate">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
