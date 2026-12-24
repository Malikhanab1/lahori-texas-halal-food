import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Phone, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BadshahiMark } from './BrandCrest';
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
          className="fixed inset-0 z-50 bg-[#0F3B2A]/55 backdrop-blur-sm flex justify-end"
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
            className="w-full max-w-md h-full bg-[#FAF4E8] text-[#1D1B18] border-l border-[#0F3B2A]/15 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-[#0F3B2A] text-[#FAF4E8] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BadshahiMark className="w-9 h-9 shrink-0" />
                <div>
                  <h2 className="font-display text-2xl font-bold leading-none">Your Order Bag</h2>
                  <p className="text-[11px] text-[#F4B94A] mt-1 font-medium">
                    Pickup · 2432 Sullivant Ave
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close order bag"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 inline-flex items-center justify-center text-[#FAF4E8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {entries.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-6">
                  <div className="w-16 h-16 rounded-full bg-[#0F3B2A]/8 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#0F3B2A]/60" />
                  </div>
                  <p className="font-display text-2xl font-bold text-[#0F3B2A]">Your bag is empty</p>
                  <p className="mt-2 text-sm text-[#5C5347]">
                    Add any dish from our 63-item menu to send your pickup order via WhatsApp.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="mt-6 px-6 py-3 rounded-full bg-[#B8292F] text-[#FAF4E8] text-xs font-semibold uppercase tracking-wide"
                  >
                    Browse Full Menu
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {entries.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 pb-4 border-b border-[#0F3B2A]/12"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-lg font-bold text-[#0F3B2A] leading-tight">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#5C5347] mt-0.5 tabular-nums">
                          ${item.price.toFixed(2)} each
                        </p>

                        <div className="mt-3 flex items-center gap-3">
                          <div className="inline-flex items-center gap-1 rounded-full bg-[#0F3B2A] text-[#FAF4E8] p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Remove one ${item.name}`}
                              className="w-6 h-6 rounded-full hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="min-w-[20px] text-center text-xs font-bold tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`Add one ${item.name}`}
                              className="w-6 h-6 rounded-full bg-[#E8A028] text-[#0F3B2A] inline-flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Delete ${item.name}`}
                            className="text-[#7A6F62] hover:text-[#B8292F] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm font-bold text-[#B8292F] tabular-nums shrink-0">
                        ${(item.price * quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}

                  <div className="pt-2 space-y-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0F3B2A]">
                        Spice Level
                      </span>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {(['Mild', 'Medium', 'Lahori Spicy'] as const).map((level) => (
                          <button
                            key={level}
                            type="button"
                            onClick={() => setSpicePref(level)}
                            className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                              spicePref === level
                                ? 'bg-[#B8292F] border-[#B8292F] text-[#FAF4E8]'
                                : 'bg-[#FFFDF9] border-[#0F3B2A]/15 text-[#2A2621] hover:border-[#0F3B2A]'
                            }`}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="block">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0F3B2A]">
                        Special Instructions
                      </span>
                      <textarea
                        rows={2}
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        placeholder="Extra chutney, pickup time..."
                        className="mt-2 w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#0F3B2A]/18 text-sm text-[#1D1B18] focus:outline-none focus:border-[#0F3B2A] resize-none"
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Totals */}
            {entries.length > 0 ? (
              <div className="px-6 py-5 bg-[#FFFDF9] border-t border-[#0F3B2A]/12">
                <div className="space-y-1.5 text-sm mb-4">
                  <div className="flex justify-between text-[#5C5347]">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#5C5347] text-xs">
                    <span>Est. Sales Tax (Columbus 7.5%)</span>
                    <span className="tabular-nums">${estTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#0F3B2A]/12 text-base font-bold text-[#0F3B2A]">
                    <span>Estimated Total</span>
                    <span className="text-[#B8292F] tabular-nums">${estTotal.toFixed(2)}</span>
                  </div>
                </div>

                <a
                  href={buildWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#B8292F] hover:bg-[#8E1E23] text-[#FAF4E8] text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Order on WhatsApp
                </a>

                <div className="mt-2.5 flex items-center gap-2.5">
                  <a
                    href={`tel:${RESTAURANT.phoneTel}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-full border border-[#0F3B2A] text-[#0F3B2A] text-xs font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call to Order
                  </a>
                  <button
                    type="button"
                    onClick={onClear}
                    className="px-4 py-2.5 rounded-full border border-[#0F3B2A]/20 text-[#5C5347] hover:text-[#B8292F] text-xs font-semibold cursor-pointer"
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
