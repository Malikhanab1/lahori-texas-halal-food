import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Phone, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BrandLogoMark } from './BrandCrest';
import { RESTAURANT } from '../data/restaurant';
import type { CartMap } from '../data/menu';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartMap;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

const OHIO_TAX_RATE = 0.075;

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [spicePref, setSpicePref] = useState<'Mild' | 'Medium' | 'Lahori Spicy'>('Medium');
  const [orderNote, setOrderNote] = useState('');

  const entries = Object.values(cart);
  const subtotal = entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const estTax = subtotal * OHIO_TAX_RATE;
  const estTotal = subtotal + estTax;

  const buildWhatsAppOrderUrl = () => {
    const lines = [
      'Assalam-o-Alaikum! I would like to place a pickup order from Lahori Texas Halal Food:',
      '',
      ...entries.map(
        ({ item, quantity }) =>
          `• ${quantity}x ${item.name} — $${(item.price * quantity).toFixed(2)}`
      ),
      '',
      `Spice Preference: ${spicePref}`,
      orderNote.trim() ? `Special Instructions: ${orderNote.trim()}` : '',
      `Estimated Subtotal: $${subtotal.toFixed(2)}`,
      `Est. Total (incl. 7.5% tax): $${estTotal.toFixed(2)}`,
      '',
      'Please confirm readiness time. Thank you!',
    ].filter(Boolean);

    return `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Order Bag"
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md h-full bg-[#07130E] border-l border-[#D4A24C]/30 flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.7)]"
          >
            <div className="px-6 py-5 border-b border-[#D4A24C]/22 flex items-center justify-between bg-[#0C1D16]">
              <div className="flex items-center gap-3">
                <BrandLogoMark className="w-10 h-10 shrink-0" />
                <div>
                  <h2 className="font-display text-2xl text-[#F6F1E7] leading-none">
                    Your Order Bag
                  </h2>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#D4A24C] mt-1">
                    Pickup · 2432 Sullivant Ave
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close order bag"
                className="w-9 h-9 rounded-full border border-white/15 hover:border-[#D4A24C] inline-flex items-center justify-center text-[#F2ECE1] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {entries.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-6">
                  <div className="w-16 h-16 rounded-full border border-[#D4A24C]/30 bg-[#0C1D16] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#D4A24C]/75" />
                  </div>
                  <p className="font-display text-2xl text-[#F6F1E7]">Your bag is empty</p>
                  <p className="mt-2 text-sm text-[#9AA8A0] font-light">
                    Select any of our 63 dishes from the menu to send your pickup order via
                    WhatsApp.
                  </p>
                  <Link
                    to="/menu"
                    onClick={onClose}
                    className="btn-saffron mt-6 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em]"
                  >
                    Browse Full Menu
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {entries.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 pb-4 border-b border-white/10"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-xl text-[#F6F1E7] leading-tight">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#9AA8A0] mt-0.5 tabular-nums">
                          ${item.price.toFixed(2)} each
                        </p>

                        <div className="mt-3 flex items-center gap-3">
                          <div className="inline-flex items-center gap-1 rounded-full bg-[#0C1D16] border border-[#D4A24C]/25 p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Remove one ${item.name}`}
                              className="w-6 h-6 rounded-full hover:bg-white/10 inline-flex items-center justify-center text-[#F2ECE1] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="min-w-[20px] text-center text-xs font-semibold text-[#F2ECE1] tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`Add one ${item.name}`}
                              className="w-6 h-6 rounded-full bg-[#D4A24C] text-[#07130E] inline-flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Delete ${item.name}`}
                            className="text-[#8C9A92] hover:text-[#E07A74] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm font-semibold text-[#E7C073] tabular-nums shrink-0">
                        ${(item.price * quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}

                  <div className="pt-2 space-y-4">
                    <div>
                      <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C6D1CA]">
                        Overall Spice Level
                      </span>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {(['Mild', 'Medium', 'Lahori Spicy'] as const).map((level) => (
                          <button
                            key={level}
                            type="button"
                            onClick={() => setSpicePref(level)}
                            className={`py-2 px-2 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer ${
                              spicePref === level
                                ? 'bg-[#9C2F2B] border-[#9C2F2B] text-[#F6F1E7]'
                                : 'bg-[#0C1D16] border-white/12 text-[#C6D1CA] hover:border-[#D4A24C]/45'
                            }`}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="block">
                      <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C6D1CA]">
                        Special Instructions
                      </span>
                      <textarea
                        rows={2}
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        placeholder="Extra chutney, pickup time..."
                        className="mt-2 w-full px-3.5 py-2.5 rounded-xl bg-[#0C1D16] border border-white/12 text-xs text-[#F2ECE1] placeholder:text-[#6B7A72] focus:outline-none focus:border-[#D4A24C] resize-none"
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>

            {entries.length > 0 ? (
              <div className="px-6 py-5 border-t border-[#D4A24C]/22 bg-[#0C1D16]">
                <div className="space-y-1.5 text-sm mb-4">
                  <div className="flex justify-between text-[#9AA8A0]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#9AA8A0] text-xs">
                    <span>Est. Sales Tax (Columbus 7.5%)</span>
                    <span className="tabular-nums">${estTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-white/10 text-base font-semibold text-[#F6F1E7]">
                    <span>Estimated Total</span>
                    <span className="text-[#E7C073] tabular-nums">${estTotal.toFixed(2)}</span>
                  </div>
                </div>

                <a
                  href={buildWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-saffron w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Order on WhatsApp
                </a>

                <div className="mt-2.5 flex items-center gap-2.5">
                  <a
                    href={`tel:${RESTAURANT.phoneTel}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-full border border-[#D4A24C]/35 text-[#E7C073] text-[11px] font-semibold uppercase tracking-[0.12em]"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call to Order
                  </a>
                  <button
                    type="button"
                    onClick={onClear}
                    className="px-4 py-2.5 rounded-full border border-white/12 text-[#9AA8A0] hover:text-[#F2ECE1] text-[11px] uppercase tracking-[0.12em] cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            ) : null}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
