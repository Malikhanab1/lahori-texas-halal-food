import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroAndPillars } from './components/IntroAndPillars';
import { SignatureShowcase } from './components/SignatureShowcase';
import { ExperienceShowcase } from './components/ExperienceShowcase';
import { BuffetSection } from './components/BuffetSection';
import { FullMenu, type CartMap } from './components/FullMenu';
import { CraftAndReview } from './components/CraftAndReview';
import { CateringSection } from './components/CateringSection';
import { VisitAndFooter } from './components/VisitAndFooter';
import { CartDrawer } from './components/CartDrawer';
import type { MenuItem } from './data/menu';

const CART_STORAGE_KEY = 'lahori_texas_order_bag_v1';

export default function App() {
  const [cart, setCart] = useState<CartMap>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartMap) : {};
    } catch {
      return {};
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
    setToast(`Added ${item.name} to Order Bag`);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return {
        ...prev,
        [id]: { ...existing, quantity: nextQty },
      };
    });
  };

  const handleRemove = (id: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const handleClear = () => setCart({});

  const cartCount = Object.values(cart).reduce((sum, entry) => sum + entry.quantity, 0);
  const cartTotal = Object.values(cart).reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#050203] text-[#EFE8DB]">
      <Navbar
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <Hero />
        <IntroAndPillars />
        <SignatureShowcase onAddToCart={handleAddToCart} />
        <ExperienceShowcase />
        <BuffetSection />
        <FullMenu
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
        />
        <CraftAndReview />
        <CateringSection />
      </main>

      <VisitAndFooter />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={handleClear}
      />

      {/* Sharp Architectural Add-to-Bag Toast */}
      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="fixed top-[86px] lg:top-[146px] left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-5 py-2.5 bg-black border border-[#C28A36] text-[#EFE8DB] font-display text-xs uppercase tracking-[0.12em] shadow-[0_12px_32px_rgba(0,0,0,0.7)]"
          >
            <Check className="w-3.5 h-3.5 text-[#D9A857]" />
            <span>{toast}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
