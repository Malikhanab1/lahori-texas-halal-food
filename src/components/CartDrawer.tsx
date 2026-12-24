import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Minus, Phone, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { StarEmblem } from './BrandCrest';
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
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end"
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
            className="relative w-full max-w-md h-full bg-[#050203] border-l-2 border-[#C28A36] flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.8)]"
          >
            {/* Inner Gold Hairline Accent */}
            <div className="px-6 py-5 border-b border-[#C28A36]/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <StarEmblem className="w-9 h-9 shrink-0" />
                <div>
                  <h2 className="font-display text-2xl text-[#EFE8DB] leading-none">
                    Your Order Bag
                  </h2>
                  <p className="font-ui text-[9.5px] uppercase tracking-[0.2em] text-[#D9A857] mt-1">
                    Pickup · 2432 Sullivant Ave
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close order bag"
                className="w-9 h-9 border border-[#C28A36]/75 hover:bg-[#C28A36]/15 inline-flex items-center justify-center text-[#EFE8DB] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {entries.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-6">
                  <ShoppingBag className="w-10 h-10 text-[#C28A36]/65 mb-4" strokeWidth={1.3} />
                  <p className="font-display text-2xl text-[#EFE8DB]">Your bag is empty</p>
                  <p className="mt-2 font-serif italic text-[17px] text-[#EFE8DB]/70">
                    Select any of our 63 dishes from the menu to send your pickup order via
                    WhatsApp.
                  </p>
                  <a href="#menu" onClick={onClose} className="btn-cream mt-6">
                    Browse Full Menu
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {entries.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 pb-4 border-b border-[#C28A36]/30"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-lg text-[#EFE8DB] leading-tight">
                          {item.name}
                        </p>
                        <p className="font-serif text-[14px] text-[#EFE8DB]/65 mt-0.5 tabular-nums">
                          ${item.price.toFixed(2)} each
                        </p>

                        <div className="mt-3 flex items-center gap-3">
                          <div className="inline-flex items-center border border-[#C28A36]/75 bg-black">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Remove one ${item.name}`}
                              className="w-7 h-7 hover:bg-[#C28A36]/15 inline-flex items-center justify-center text-[#EFE8DB] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="min-w-[24px] text-center text-xs font-display text-[#EFE8DB] tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`Add one ${item.name}`}
                              className="w-7 h-7 bg-[#C28A36] text-[#050203] hover:bg-[#D9A857] inline-flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Delete ${item.name}`}
                            className="text-[#EFE8DB]/55 hover:text-[#D97A73] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="font-display text-[15px] text-[#D9A857] tabular-nums shrink-0">
                        ${(item.price * quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}

                  {/* Spice & Instructions */}
                  <div className="pt-2 space-y-4">
                    <div>
                      <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#D9A857]">
                        Overall Spice Level
                      </span>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {(['Mild', 'Medium', 'Lahori Spicy'] as const).map((level) => (
                          <button
                            key={level}
                            type="button"
                            onClick={() => setSpicePref(level)}
                            className={`py-2 px-2 text-[11px] font-display uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                              spicePref === level
                                ? 'bg-[#7D1924] border-[#D9A857] text-[#EFE8DB]'
                                : 'bg-black border-[#C28A36]/45 text-[#EFE8DB]/78 hover:border-[#D9A857]'
                            }`}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="block">
                      <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#D9A857]">
                        Special Instructions
                      </span>
                      <textarea
                        rows={2}
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        placeholder="Extra chutney, pickup time..."
                        className="mt-2 w-full px-3.5 py-2.5 bg-black border border-[#C28A36]/65 text-sm font-serif text-[#EFE8DB] placeholder:text-[#EFE8DB]/38 focus:outline-none focus:border-[#ECC474] resize-none"
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Totals */}
            {entries.length > 0 ? (
              <div className="px-6 py-5 border-t border-[#C28A36] bg-black">
                <div className="space-y-1.5 mb-4 font-display text-sm">
                  <div className="flex justify-between text-[#EFE8DB]/75">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#EFE8DB]/65 text-xs">
                    <span>Est. Sales Tax (Columbus 7.5%)</span>
                    <span className="tabular-nums">${estTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-[#C28A36]/35 text-base text-[#EFE8DB]">
                    <span>Estimated Total</span>
                    <span className="text-[#D9A857] tabular-nums">${estTotal.toFixed(2)}</span>
                  </div>
                </div>

                <a
                  href={buildWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-cream w-full uppercase tracking-[0.13em] text-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Order on WhatsApp
                </a>

                <div className="mt-2.5 flex items-center gap-2.5">
                  <a
                    href={`tel:${RESTAURANT.phoneTel}`}
                    className="btn-gold-outline flex-1 !py-2.5 text-[11px] uppercase tracking-[0.12em]"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call to Order
                  </a>
                  <button
                    type="button"
                    onClick={onClear}
                    className="px-4 py-2.5 border border-[#C28A36]/40 text-[#EFE8DB]/65 hover:text-[#EFE8DB] font-display text-[11px] uppercase tracking-[0.12em] cursor-pointer"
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
