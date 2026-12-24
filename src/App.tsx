import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ShoppingBag } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SignatureShowcase } from './components/SignatureShowcase';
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

  const showToast = (msg: string) => {
    setToast(msg);
  };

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
    showToast(`Added ${item.name} to Order Bag`);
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
    <div className="min-h-screen bg-[#0E0A08] text-[#F5EFE4]">
      <Navbar
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <Hero />
        <SignatureShowcase onAddToCart={handleAddToCart} />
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

      {/* Floating mobile quick-order bar when bag has items */}
      <AnimatePresence>
        {cartCount > 0 && !cartOpen ? (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            onClick={() => setCartOpen(true)}
            className="fixed bottom-5 right-5 z-30 lg:hidden inline-flex items-center gap-3 px-5 py-3.5 rounded-full bg-[#D49B3E] text-[#0E0A08] font-semibold text-xs uppercase tracking-[0.12em] shadow-[0_14px_36px_rgba(0,0,0,0.5)] cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{cartCount} items</span>
            <span className="pl-2.5 border-l border-[#0E0A08]/25 tabular-nums">
              ${cartTotal.toFixed(2)}
            </span>
          </motion.button>
        ) : null}
      </AnimatePresence>

      {/* Subtle Add-to-Bag Toast */}
      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-22 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1B140F]/95 border border-[#D49B3E]/45 text-[#FBF6EC] text-xs font-medium shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md"
          >
            <Check className="w-3.5 h-3.5 text-[#EBC47A]" />
            <span>{toast}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
