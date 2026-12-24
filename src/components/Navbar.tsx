import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Facebook, Menu, MessageCircle, Phone, ShoppingBag, X } from 'lucide-react';
import { BrandCrest, CornerFretwork, NotchedPlaque, StarEmblem } from './BrandCrest';
import { RESTAURANT, getColumbusOpenStatus } from '../data/restaurant';

interface NavbarProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
}

const LEFT_LINKS = [
  { label: 'Full Menu', href: '#menu' },
  { label: 'Weekend Buffet', href: '#buffet' },
  { label: 'Catering', href: '#catering' },
];

const RIGHT_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Visit Us', href: '#visit' },
];

const ALL_LINKS = [
  { label: 'Featured Dishes', href: '#featured' },
  { label: 'Experience', href: '#experience' },
  { label: 'Weekend Buffet & Deals', href: '#buffet' },
  { label: 'Full Menu (63 Items)', href: '#menu' },
  { label: 'Our Craft & Review', href: '#craft' },
  { label: 'Catering & Events', href: '#catering' },
  { label: 'Visit Us', href: '#visit' },
];

export function Navbar({ cartCount, cartTotal, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const status = getColumbusOpenStatus();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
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
      {/* Persistent Desktop Architectural Gold Side Rails */}
      <div className="frame-rail frame-rail-left" aria-hidden="true" />
      <div className="frame-rail frame-rail-right" aria-hidden="true" />

      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 border-b border-[#C28A36] ${
          scrolled ? 'bg-[#000000fa] backdrop-blur-md' : 'bg-[#000000f0] backdrop-blur-sm'
        }`}
      >
        {/* DESKTOP ARCHITECTURAL DOUBLE-LINE HEADER */}
        <div className="hidden lg:block relative h-[128px] inner-frame">
          {/* Top Gold Horizontal Rule */}
          <div
            className="absolute top-[28px] left-[34px] right-[34px] h-px bg-[#C28A36]/80 pointer-events-none"
            aria-hidden="true"
          />

          {/* Top Corner Fretwork */}
          <CornerFretwork className="absolute top-[28px] left-[34px] w-7 h-7" />
          <CornerFretwork className="absolute top-[28px] right-[34px] w-7 h-7" flipX />

          {/* Centered Star Emblem straddling top gold line */}
          <a
            href="#top"
            aria-label="Lahori Texas Halal Food Home"
            className="absolute top-[28px] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 transition-transform duration-300 hover:scale-105"
          >
            <StarEmblem className="w-[52px] h-[52px]" />
          </a>

          {/* 3-Column Navigation Row */}
          <div className="h-full max-w-[1340px] mx-auto px-12 pt-[34px] pb-3 grid grid-cols-[1fr_210px_1fr] items-center">
            <nav className="flex items-center gap-8" aria-label="Primary Left Navigation">
              {LEFT_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-display text-[13px] uppercase tracking-[0.13em] text-[#EFE8DB] hover:text-[#D9A857] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Center Spacer under emblem & plaque */}
            <div className="text-center">
              <a
                href="#top"
                className="font-display text-[12px] uppercase tracking-[0.26em] text-[#D9A857] hover:text-[#ECC474] transition-colors whitespace-nowrap"
              >
                Lahori Texas
              </a>
            </div>

            <div className="flex items-center justify-end gap-7">
              {RIGHT_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-display text-[13px] uppercase tracking-[0.13em] text-[#EFE8DB] hover:text-[#D9A857] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}

              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Open Order Bag (${cartCount} items)`}
                className="inline-flex items-center gap-2 font-display text-[13px] uppercase tracking-[0.12em] text-[#D9A857] hover:text-[#ECC474] transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Bag</span>
                {cartCount > 0 ? (
                  <span className="text-[#EFE8DB] tabular-nums">
                    ({cartCount} · ${cartTotal.toFixed(2)})
                  </span>
                ) : null}
              </button>

              <div className="flex items-center gap-3 pl-2 border-l border-[#C28A36]/35">
                <a
                  href={RESTAURANT.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="text-[#EFE8DB]/85 hover:text-[#D9A857] transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href={RESTAURANT.whatsappBookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="text-[#EFE8DB]/85 hover:text-[#D9A857] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Floating Overlapping Notched Plaque straddling bottom gold line */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20">
            <NotchedPlaque
              as="button"
              onClick={onOpenCart}
              className="min-w-[196px] hover:bg-[#120809] transition-colors"
            >
              <span className="font-display text-[13px] uppercase tracking-[0.16em] text-[#EFE8DB] whitespace-nowrap">
                {cartCount > 0 ? `Order Bag (${cartCount})` : 'Order Online'}
              </span>
            </NotchedPlaque>
          </div>
        </div>

        {/* MOBILE HEADER */}
        <div className="lg:hidden h-[74px] px-4 flex items-center justify-between gap-3">
          <a href="#top" aria-label="Lahori Texas Halal Food">
            <BrandCrest />
          </a>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open Order Bag (${cartCount} items)`}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#C28A36] text-[#D9A857] text-xs font-display uppercase tracking-[0.1em]"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="tabular-nums">{cartCount}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="w-10 h-10 border border-[#C28A36] inline-flex items-center justify-center text-[#EFE8DB]"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom CTA Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-[54px] bg-[#000000f5] border-t border-[#C28A36] flex items-center">
        <a
          href={`tel:${RESTAURANT.phoneTel}`}
          className="flex-1 h-full inline-flex items-center justify-center gap-2 text-[11px] font-display uppercase tracking-[0.15em] text-[#D9A857] border-r border-[#C28A36]/50"
        >
          <Phone className="w-3.5 h-3.5" />
          Call Now
        </a>
        <button
          type="button"
          onClick={onOpenCart}
          className="flex-1 h-full inline-flex items-center justify-center gap-2 bg-[#7D1924] text-[11px] font-display uppercase tracking-[0.15em] text-[#EFE8DB]"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          {cartCount > 0 ? `Order Bag (${cartCount})` : 'Order Online'}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-black/80 backdrop-blur-sm"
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
              className="ml-auto h-full w-full max-w-sm bg-[#050203] border-l border-[#C28A36] flex flex-col justify-between p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#C28A36]/50">
                  <BrandCrest />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 border border-[#C28A36] inline-flex items-center justify-center text-[#EFE8DB]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-5 px-3 py-2 border border-[#C28A36]/40 bg-[#0F0708] text-[11px] uppercase tracking-[0.14em] text-[#D9A857] flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      status.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />
                  {status.statusText} · {status.detailText}
                </div>

                <nav className="mt-7 flex flex-col">
                  {ALL_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-3.5 border-b border-[#C28A36]/22 font-display text-lg uppercase tracking-[0.09em] text-[#EFE8DB] hover:text-[#D9A857] transition-colors flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <span className="text-[#C28A36]">→</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-[#C28A36]/40 space-y-3">
                <a
                  href={`tel:${RESTAURANT.phoneTel}`}
                  className="btn-gold-outline w-full"
                >
                  <Phone className="w-4 h-4" />
                  {RESTAURANT.phoneDisplay}
                </a>
                <a
                  href={RESTAURANT.whatsappBookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ochre w-full"
                >
                  WhatsApp Booking
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
