import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { BrandCrest } from './BrandCrest';
import { RESTAURANT, getColumbusOpenStatus } from '../data/restaurant';

interface NavbarProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Featured', href: '#featured' },
  { label: 'Buffet & Deals', href: '#buffet' },
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#craft' },
  { label: 'Catering', href: '#catering' },
  { label: 'Visit', href: '#visit' },
];

export function Navbar({ cartCount, cartTotal, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const status = getColumbusOpenStatus();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="sticky top-0 z-40 no-print">
        {/* Forest Green Announcement Strip */}
        <div className="bg-[#0F3B2A] text-[#FAF4E8] text-[11.5px] font-medium py-2 px-4 border-b border-[#E8A028]/35">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-2 text-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F4B94A]" />
              <span>
                <strong className="text-[#F4B94A]">Weekend Buffet:</strong> Sat & Sun 11 AM – 3 PM ·{' '}
                $16.99/person
              </span>
            </span>
            <div className="hidden sm:flex items-center gap-5 text-[#FAF4E8]/90">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-[#F4B94A]" />
                {RESTAURANT.address}
              </span>
              <a
                href={`tel:${RESTAURANT.phoneTel}`}
                className="inline-flex items-center gap-1.5 text-[#F4B94A] hover:text-white transition-colors font-semibold"
              >
                <Phone className="w-3 h-3" />
                {RESTAURANT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Clean Sunlit Ivory Sticky Header */}
        <header
          className={`transition-all duration-300 border-b ${
            scrolled
              ? 'bg-[#FAF4E8]/96 backdrop-blur-md border-[#0F3B2A]/12 shadow-[0_6px_24px_rgba(15,59,42,0.08)] py-2.5'
              : 'bg-[#FAF4E8] border-[#0F3B2A]/10 py-3.5'
          }`}
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-4">
            <a href="#top" aria-label="Lahori Texas Halal Food Home" className="shrink-0">
              <BrandCrest tone="light" compact={scrolled} />
            </a>

            <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[13.5px] font-semibold text-[#2A2621] hover:text-[#B8292F] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Open Order Bag (${cartCount} items)`}
                className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#B8292F] hover:bg-[#8E1E23] text-[#FAF4E8] text-[13px] font-semibold transition-all cursor-pointer shadow-[0_6px_18px_rgba(184,41,47,0.22)] whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">Order Bag</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FAF4E8]/20 text-[12px] tabular-nums">
                  {cartCount}
                  {cartCount > 0 ? <span className="hidden md:inline">· ${cartTotal.toFixed(2)}</span> : null}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#0F3B2A]/20 text-[#0F3B2A] hover:bg-[#0F3B2A]/5 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#0F3B2A]/55 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              className="ml-auto h-full w-full max-w-sm bg-[#FAF4E8] text-[#1D1B18] border-l border-[#0F3B2A]/15 flex flex-col justify-between p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#0F3B2A]/12">
                  <BrandCrest tone="light" compact />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 rounded-full border border-[#0F3B2A]/20 inline-flex items-center justify-center text-[#0F3B2A] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0F3B2A]/8 text-[11.5px] font-semibold text-[#0F3B2A]">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      status.isOpen ? 'bg-emerald-600' : 'bg-[#B8292F]'
                    }`}
                  />
                  {status.statusText} · {status.detailText}
                </div>

                <nav className="mt-7 flex flex-col">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-3.5 border-b border-[#0F3B2A]/10 font-display text-2xl font-semibold text-[#0F3B2A] hover:text-[#B8292F] transition-colors flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <span className="text-[#E8A028] text-lg">→</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-[#0F3B2A]/12 space-y-2.5">
                <a
                  href={`tel:${RESTAURANT.phoneTel}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border border-[#0F3B2A] text-[#0F3B2A] text-sm font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  {RESTAURANT.phoneDisplay}
                </a>
                <a
                  href={RESTAURANT.whatsappBookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#0F3B2A] text-[#FAF4E8] text-sm font-semibold"
                >
                  Book via WhatsApp
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
