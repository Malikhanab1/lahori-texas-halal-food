import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Phone, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';
import type { CartMap } from './FullMenu';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartMap;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

const OHIO_TAX_RATE = 0.075; // Columbus, OH Franklin County estimated tax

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
          `• ${quantity}x ${item.name}${item.unit ? ` (${item.unit})` : ''} — $${(
            item.price * quantity
          ).toFixed(2)}`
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
          className="fixed inset-0 z-50 bg-[#0E0A08]/78 backdrop-blur-sm flex justify-end"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Order Bag"
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md h-full bg-[#130E0A] border-l border-[#D49B3E]/30 flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.65)]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#D49B3E]/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#D49B3E]/15 border border-[#D49B3E]/35 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4 text-[#EBC47A]" />
                </div>
                <div>
                  <h2 className="font-display text-2xl text-[#FBF6EC] leading-none">Your Order Bag</h2>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#A99C8B] mt-1">
                    Pickup · 2432 Sullivant Ave
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close order bag"
                className="w-9 h-9 rounded-full border border-white/15 hover:border-[#D49B3E]/50 inline-flex items-center justify-center text-[#F5EFE4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {entries.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-6">
                  <div className="w-16 h-16 rounded-full border border-[#D49B3E]/25 bg-[#D49B3E]/8 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#D49B3E]/70" />
                  </div>
                  <p className="font-display text-2xl text-[#FBF6EC]">Your bag is empty</p>
                  <p className="mt-2 text-sm text-[#A99C8B] font-light">
                    Add sizzling karahi, fresh garlic naan, biryani, or chai from the menu to build
                    your pickup order.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="mt-6 px-6 py-3 rounded-full bg-[#D49B3E] text-[#0E0A08] text-xs font-semibold uppercase tracking-[0.14em]"
                  >
                    Browse Full Menu
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {entries.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 pb-4 border-b border-white/8"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-xl text-[#FBF6EC] leading-tight">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#A99C8B] mt-0.5 tabular-nums">
                          ${item.price.toFixed(2)} each{item.unit ? ` · ${item.unit}` : ''}
                        </p>

                        <div className="mt-3 flex items-center gap-3">
                          <div className="inline-flex items-center gap-2 rounded-full bg-[#1F1712] border border-white/10 p-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Remove one ${item.name}`}
                              className="w-6 h-6 rounded-full hover:bg-white/10 inline-flex items-center justify-center text-[#F5EFE4] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="min-w-[18px] text-center text-xs font-semibold text-[#F5EFE4] tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`Add one ${item.name}`}
                              className="w-6 h-6 rounded-full bg-[#D49B3E] text-[#0E0A08] inline-flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Delete ${item.name}`}
                            className="text-[#A99C8B] hover:text-[#E06C65] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm font-semibold text-[#EBC47A] tabular-nums shrink-0">
                        ${(item.price * quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}

                  {/* Spice Level & Note */}
                  <div className="pt-2 space-y-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CBBFAB]">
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
                                ? 'bg-[#9E2A2B] border-[#9E2A2B] text-[#FBF6EC]'
                                : 'bg-[#0E0A08] border-white/12 text-[#B8AB9A] hover:border-[#D49B3E]/40'
                            }`}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="block">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CBBFAB]">
                        Special Instructions
                      </span>
                      <textarea
                        rows={2}
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        placeholder="Extra chutney, no onions, pickup time..."
                        className="mt-2 w-full px-3.5 py-2.5 rounded-xl bg-[#0E0A08] border border-white/12 text-xs text-[#F5EFE4] placeholder:text-[#786C5F] focus:outline-none focus:border-[#D49B3E] resize-none"
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Totals & Submit */}
            {entries.length > 0 ? (
              <div className="px-6 py-5 border-t border-[#D49B3E]/20 bg-[#0E0A08]">
                <div className="space-y-1.5 text-sm mb-4">
                  <div className="flex justify-between text-[#B9AC9A]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#B9AC9A] text-xs">
                    <span>Est. Sales Tax (Columbus 7.5%)</span>
                    <span className="tabular-nums">${estTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-white/10 text-base font-semibold text-[#FBF6EC]">
                    <span>Estimated Total</span>
                    <span className="text-[#EBC47A] tabular-nums">${estTotal.toFixed(2)}</span>
                  </div>
                </div>

                <a
                  href={buildWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#D49B3E] hover:bg-[#EBC47A] text-[#0E0A08] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Order on WhatsApp
                </a>

                <div className="mt-2.5 flex items-center gap-2.5">
                  <a
                    href={`tel:${RESTAURANT.phoneTel}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-full border border-[#D49B3E]/35 text-[#EBC47A] text-[11px] font-semibold uppercase tracking-[0.12em]"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call to Order
                  </a>
                  <button
                    type="button"
                    onClick={onClear}
                    className="px-4 py-2.5 rounded-full border border-white/12 text-[#A99C8B] hover:text-[#F5EFE4] text-[11px] uppercase tracking-[0.12em] cursor-pointer"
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
