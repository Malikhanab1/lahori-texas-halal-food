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
    <div className="min-h-screen bg-[#07130E] text-[#F2ECE1]">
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

      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="fixed top-22 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0C1D16]/95 border border-[#D4A24C]/45 text-[#F6F1E7] text-xs font-medium shadow-2xl backdrop-blur-md"
          >
            <Check className="w-3.5 h-3.5 text-[#E7C073]" />
            <span>{toast}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
