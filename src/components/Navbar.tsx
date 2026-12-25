import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { BrandCrest } from './BrandCrest';
import { RESTAURANT, getColumbusOpenStatus } from '../data/restaurant';

interface NavbarProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Buffet', to: '/buffet' },
  { label: 'Catering', to: '/catering' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ cartCount, cartTotal, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const status = getColumbusOpenStatus();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 no-print ${
          scrolled || location.pathname !== '/'
            ? 'bg-[#07130E]/92 backdrop-blur-xl border-b border-[#D4A24C]/22 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#07130E]/90 via-[#07130E]/50 to-transparent py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Lahori Texas Halal Food Home" className="shrink-0">
            <BrandCrest tone="dark" size="sm" />
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const active =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-1.5 text-[11.5px] font-medium uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${
                    active ? 'text-[#E7C073]' : 'text-[#F2ECE1]/82 hover:text-[#E7C073]'
                  }`}
                >
                  {link.label}
                  {active ? (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#D4A24C]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`tel:${RESTAURANT.phoneTel}`}
              className="hidden xl:inline-flex items-center gap-2 text-[12px] font-medium tracking-wide text-[#E7C073]/90 hover:text-[#F2ECE1] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              {RESTAURANT.phoneDisplay}
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open Order Bag (${cartCount} items)`}
              className="btn-saffron inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full text-[11.5px] font-semibold uppercase tracking-[0.12em] cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Order Bag</span>
              {cartCount > 0 ? (
                <span className="pl-2 border-l border-[#07130E]/25 tabular-nums">
                  {cartCount} <span className="hidden md:inline">· ${cartTotal.toFixed(2)}</span>
                </span>
              ) : (
                <span className="tabular-nums opacity-70">0</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-10 h-10 rounded-full border border-[#D4A24C]/35 text-[#F2ECE1] inline-flex items-center justify-center hover:border-[#D4A24C] cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scroll-linked Saffron Progress Hairline */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#9C2F2B] via-[#D4A24C] to-[#E7C073] origin-left"
        />
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-black/75 backdrop-blur-sm"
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
              className="ml-auto h-full w-full max-w-sm bg-[#07130E] border-l border-[#D4A24C]/25 flex flex-col justify-between p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <BrandCrest tone="dark" size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 rounded-full border border-[#D4A24C]/35 inline-flex items-center justify-center text-[#F2ECE1] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#11261D] border border-[#D4A24C]/25 text-[11px] uppercase tracking-[0.14em] text-[#E7C073]">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-[#D4A24C]'
                    }`}
                  />
                  {status.statusText} · {status.detailText}
                </div>

                <nav className="mt-7 flex flex-col">
                  {NAV_LINKS.map((link, i) => (
                    <motion.div
                      key={link.to}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        to={link.to}
                        onClick={() => setMobileOpen(false)}
                        className={`py-3.5 border-b border-white/8 font-display text-3xl transition-colors flex items-center justify-between ${
                          location.pathname === link.to
                            ? 'text-[#E7C073]'
                            : 'text-[#F2ECE1] hover:text-[#E7C073]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="text-[#D4A24C]/60 text-base">→</span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-2.5">
                <a
                  href={`tel:${RESTAURANT.phoneTel}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border border-[#D4A24C]/40 text-[#E7C073] text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {RESTAURANT.phoneDisplay}
                </a>
                <a
                  href={RESTAURANT.whatsappBookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-saffron w-full inline-flex items-center justify-center py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em]"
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
