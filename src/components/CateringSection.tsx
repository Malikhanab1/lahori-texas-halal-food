import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, CheckCircle2, ChevronDown, Mail, MessageCircle, Phone, Users } from 'lucide-react';
import { SaffronRule } from './BrandCrest';
import { CATERING_OCCASIONS, RESTAURANT } from '../data/restaurant';

export function CateringSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(CATERING_OCCASIONS[0].name);
  const [guests, setGuests] = useState('75');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      'Assalam-o-Alaikum! I would like a catering quote from Lahori Texas Halal Food.',
      '',
      `Name: ${name || 'Guest'}`,
      `Phone: ${phone || 'Not provided'}`,
      `Event Type: ${eventType}`,
      `Estimated Guests: ${guests}`,
      `Preferred Date: ${eventDate || 'TBD'}`,
      notes ? `Menu / Notes: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(true);
    window.open(
      `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="catering"
      className="relative bg-[#07130E] py-24 md:py-32 border-b border-[#D4A24C]/20 overflow-hidden"
    >
      {/* Subtle deep ruby atmospheric radial accent */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-[680px] h-[680px] rounded-full blur-3xl bg-[#9C2F2B]/14"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-7"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4A24C]">
                We Believe in Serving
              </p>
              <h2 className="mt-2 font-display text-4xl md:text-6xl font-medium text-[#F6F1E7] leading-[1.02]">
                Events & <span className="italic text-[#E7C073]">Catering</span>
              </h2>
              <SaffronRule className="mt-5 max-w-[160px]" />
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#C6D1CA] font-light">
                Bring the Lahori Taste to your Weddings, Nikah Ceremonies, Birthdays, Corporate
                Parties & Aftari — we’re just one call away.
              </p>
            </div>

            <div className="space-y-2.5">
              {CATERING_OCCASIONS.map((occasion) => {
                const active = eventType === occasion.name;
                return (
                  <button
                    key={occasion.name}
                    type="button"
                    onClick={() => setEventType(occasion.name)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#11261D] border-[#D4A24C] text-[#F6F1E7]'
                        : 'bg-white/[0.02] border-white/10 text-[#D7E0DA] hover:border-[#D4A24C]/40'
                    }`}
                  >
                    <p className="font-display text-2xl leading-tight">{occasion.name}</p>
                    <p className="mt-1 text-xs text-[#9AA8A0] font-light">{occasion.note}</p>
                  </button>
                );
              })}
            </div>

            <div className="pt-5 border-t border-white/10 space-y-2.5">
              {RESTAURANT.cateringPhones.map((line) => (
                <a
                  key={line.tel}
                  href={`tel:${line.tel}`}
                  className="flex items-center justify-between text-sm text-[#F2ECE1] hover:text-[#E7C073]"
                >
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Phone className="w-3.5 h-3.5 text-[#D4A24C]" />
                    {line.display}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#9AA8A0]">
                    {line.label}
                  </span>
                </a>
              ))}
              <a
                href={`mailto:${RESTAURANT.email}`}
                className="inline-flex items-center gap-2 pt-1 text-sm text-[#E7C073] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                {RESTAURANT.email}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl p-7 md:p-11 bg-[#0C1D16] border border-[#D4A24C]/28 shadow-[0_28px_70px_rgba(0,0,0,0.45)]"
          >
            <p className="text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#D4A24C]">
              Direct Inquiry
            </p>
            <h3 className="mt-1.5 font-display text-3xl md:text-4xl text-[#F6F1E7] font-medium">
              Request a Catering Quote
            </h3>
            <p className="mt-1.5 text-sm text-[#9AA8A0] font-light">
              Send your event details straight to our catering desk on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C6D1CA]">
                    Your Name *
                  </span>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-2 w-full h-[46px] px-4 rounded-xl bg-[#07130E] border border-white/15 text-sm text-[#F2ECE1] placeholder:text-[#6B7A72] focus:outline-none focus:border-[#D4A24C]"
                  />
                </label>

                <label className="block">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C6D1CA]">
                    Phone Number *
                  </span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(614) 555-0192"
                    className="mt-2 w-full h-[46px] px-4 rounded-xl bg-[#07130E] border border-white/15 text-sm text-[#F2ECE1] placeholder:text-[#6B7A72] focus:outline-none focus:border-[#D4A24C]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <label className="block sm:col-span-5">
                  <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C6D1CA]">
                    Event Type
                  </span>
                  <div className="relative mt-2">
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full h-[46px] pl-4 pr-9 rounded-xl bg-[#07130E] border border-white/15 text-sm text-[#F2ECE1] leading-none focus:outline-none focus:border-[#D4A24C] appearance-none [appearance:none] [-webkit-appearance:none] cursor-pointer"
                    >
                      {CATERING_OCCASIONS.map((o) => (
                        <option key={o.name} value={o.name}>
                          {o.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#D4A24C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </label>

                <label className="block sm:col-span-3">
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C6D1CA]">
                    <Users className="w-3 h-3 text-[#D4A24C]" />
                    Guests
                  </span>
                  <input
                    type="number"
                    min="10"
                    max="2000"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-2 w-full h-[46px] px-3.5 rounded-xl bg-[#07130E] border border-white/15 text-sm text-[#F2ECE1] focus:outline-none focus:border-[#D4A24C]"
                  />
                </label>

                <label className="block sm:col-span-4">
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C6D1CA]">
                    <CalendarDays className="w-3 h-3 text-[#D4A24C]" />
                    Date
                  </span>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-2 w-full h-[46px] px-3 rounded-xl bg-[#07130E] border border-white/15 text-sm text-[#F2ECE1] focus:outline-none focus:border-[#D4A24C] [color-scheme:dark]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C6D1CA]">
                  Preferred Dishes or Notes
                </span>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share preferred dishes, tray quantities, or delivery timing..."
                  className="mt-2 w-full px-4 py-3 rounded-xl bg-[#07130E] border border-white/15 text-sm text-[#F2ECE1] placeholder:text-[#6B7A72] focus:outline-none focus:border-[#D4A24C] resize-none"
                />
              </label>

              {submitted ? (
                <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-500/35 text-xs text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>WhatsApp opened with your event quote summary.</span>
                </div>
              ) : null}

              <button
                type="submit"
                className="btn-saffron w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Send Quote on WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
