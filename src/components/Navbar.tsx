import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { BrandCrest } from './BrandCrest';
import { RESTAURANT, getColumbusOpenStatus } from '../data/restaurant';

interface NavbarProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Signatures', href: '#signatures' },
  { label: 'Buffet & Deals', href: '#buffet' },
  { label: 'Full Menu', href: '#menu' },
  { label: 'Our Craft', href: '#craft' },
  { label: 'Catering', href: '#catering' },
  { label: 'Visit', href: '#visit' },
];

export function Navbar({ cartCount, cartTotal, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const status = getColumbusOpenStatus();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0E0A08]/92 backdrop-blur-md border-b border-[#D49B3E]/18 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#0E0A08]/90 via-[#0E0A08]/55 to-transparent py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-4">
          <a href="#top" aria-label="Lahori Texas Halal Food Home" className="shrink-0">
            <BrandCrest size="sm" />
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#E6DCCB]/85 hover:text-[#EBC47A] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 md:gap-3 shrink-0">
            <a
              href={`tel:${RESTAURANT.phoneTel}`}
              className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#D49B3E]/30 text-[12px] font-medium text-[#EBC47A] hover:bg-[#D49B3E]/12 hover:border-[#D49B3E]/60 transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              {RESTAURANT.phoneDisplay}
            </a>

            <button
              onClick={onOpenCart}
              type="button"
              aria-label={`Open order bag (${cartCount} items)`}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#D49B3E] hover:bg-[#EBC47A] text-[#0E0A08] text-[12px] font-semibold tracking-[0.06em] transition-all cursor-pointer whitespace-nowrap shadow-[0_6px_20px_rgba(212,155,62,0.25)]"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span>Order Bag</span>
              {cartCount > 0 ? (
                <span className="inline-flex items-center gap-1 pl-2 ml-0.5 border-l border-[#0E0A08]/25 tabular-nums">
                  <span>{cartCount}</span>
                  <span className="hidden sm:inline opacity-75">· ${cartTotal.toFixed(2)}</span>
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D49B3E]/30 text-[#F5EFE4] hover:border-[#D49B3E]/60 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#0E0A08]/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              className="ml-auto h-full w-full max-w-sm bg-[#120D0A] border-l border-[#D49B3E]/25 flex flex-col justify-between p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#D49B3E]/18">
                  <BrandCrest size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 rounded-full border border-[#D49B3E]/30 inline-flex items-center justify-center text-[#F5EFE4]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1E4D3B]/40 border border-[#D49B3E]/25 text-[11px] uppercase tracking-[0.14em] text-[#EBC47A]">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                    }`}
                  />
                  {status.statusText} · {status.detailText}
                </div>

                <nav className="mt-8 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-3.5 border-b border-white/8 font-display text-2xl text-[#F5EFE4] hover:text-[#EBC47A] transition-colors flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <span className="text-[#D49B3E]/55 text-base">→</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#D49B3E]/18 space-y-3">
                <a
                  href={`tel:${RESTAURANT.phoneTel}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border border-[#D49B3E]/40 text-[#EBC47A] text-sm font-medium"
                >
                  <Phone className="w-4 h-4" />
                  Call {RESTAURANT.phoneDisplay}
                </a>
                <a
                  href={RESTAURANT.whatsappBookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#D49B3E] text-[#0E0A08] text-sm font-semibold"
                >
                  Book via WhatsApp
                </a>
                <p className="text-center text-xs text-[#A99C8B] pt-1">
                  {RESTAURANT.address}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
