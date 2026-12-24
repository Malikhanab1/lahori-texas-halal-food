import { useState, type FormEvent } from 'react';
import { CalendarDays, CheckCircle2, ChevronDown, Mail, MessageCircle, Phone, Users } from 'lucide-react';
import { SpiceRule } from './BrandCrest';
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
    <section id="catering" className="py-20 md:py-28 bg-lahori-terracotta text-[#FAF4E8]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Occasions & Direct Phone Numbers */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F4B94A]">
              We Believe in Serving
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl font-bold text-[#FAF4E8] leading-tight">
              Bring the <span className="italic font-semibold text-[#F4B94A]">Lahori Taste</span> to
              Your Events
            </h2>
            <SpiceRule tone="dark" className="mt-4" />
            <p className="mt-4 text-[16px] text-[#FBEFE8]/90 leading-relaxed max-w-xl">
              From Weddings and Nikah Ceremonies to Corporate Parties, Birthdays, and Aftari — we’re
              just one call away.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CATERING_OCCASIONS.map((occasion) => {
                const active = eventType === occasion.name;
                return (
                  <button
                    key={occasion.name}
                    type="button"
                    onClick={() => setEventType(occasion.name)}
                    className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#E8A028] text-[#0F3B2A] border-[#F4B94A] shadow-lg'
                        : 'bg-[#5A1417]/65 text-[#FAF4E8] border-[#FAF4E8]/18 hover:border-[#F4B94A]'
                    }`}
                  >
                    <p className="font-display font-bold text-lg leading-tight">{occasion.name}</p>
                    <p
                      className={`mt-1 text-xs leading-snug ${
                        active ? 'text-[#0F3B2A]/85' : 'text-[#FBEFE8]/80'
                      }`}
                    >
                      {occasion.note}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 p-5 rounded-2xl bg-[#5A1417]/75 border border-[#F4B94A]/30 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F4B94A]">
                Direct Catering Lines
              </p>
              {RESTAURANT.cateringPhones.map((line) => (
                <a
                  key={line.tel}
                  href={`tel:${line.tel}`}
                  className="flex items-center justify-between py-1.5 border-b border-white/10 last:border-0 text-sm text-[#FAF4E8] hover:text-[#F4B94A]"
                >
                  <span className="inline-flex items-center gap-2 font-semibold">
                    <Phone className="w-4 h-4 text-[#F4B94A]" />
                    {line.display}
                  </span>
                  <span className="text-xs text-[#FBEFE8]/75">{line.label}</span>
                </a>
              ))}
              <a
                href={`mailto:${RESTAURANT.email}`}
                className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-[#F4B94A] hover:underline"
              >
                <Mail className="w-4 h-4" />
                {RESTAURANT.email}
              </a>
            </div>
          </div>

          {/* Right: Warm Ivory Catering Quote Card */}
          <div className="lg:col-span-6 rounded-3xl p-7 md:p-10 bg-[#FAF4E8] text-[#1D1B18] shadow-[0_24px_60px_rgba(0,0,0,0.28)] border-2 border-[#E8A028]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8292F]">
              Instant WhatsApp Quote
            </p>
            <h3 className="mt-1 font-display text-3xl font-bold text-[#0F3B2A]">
              Book Your Event
            </h3>
            <p className="mt-1.5 text-sm text-[#5C5347]">
              Tell us about your gathering and send a prefilled catering inquiry in one tap.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs font-bold text-[#0F3B2A]">Your Name *</span>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full h-[46px] px-4 rounded-xl bg-[#FFFDF9] border border-[#0F3B2A]/18 text-sm text-[#1D1B18] focus:outline-none focus:border-[#0F3B2A]"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-bold text-[#0F3B2A]">Phone Number *</span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(614) 555-0192"
                    className="mt-1.5 w-full h-[46px] px-4 rounded-xl bg-[#FFFDF9] border border-[#0F3B2A]/18 text-sm text-[#1D1B18] focus:outline-none focus:border-[#0F3B2A]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <label className="block sm:col-span-5">
                  <span className="block text-xs font-bold text-[#0F3B2A]">Event Type</span>
                  <div className="relative mt-1.5">
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full h-[46px] pl-3.5 pr-9 rounded-xl bg-[#FFFDF9] border border-[#0F3B2A]/18 text-sm text-[#1D1B18] leading-none focus:outline-none focus:border-[#0F3B2A] appearance-none [appearance:none] [-webkit-appearance:none] cursor-pointer"
                    >
                      {CATERING_OCCASIONS.map((o) => (
                        <option key={o.name} value={o.name}>
                          {o.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#0F3B2A] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </label>

                <label className="block sm:col-span-3">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F3B2A]">
                    <Users className="w-3.5 h-3.5 text-[#B8292F]" />
                    Guests
                  </span>
                  <input
                    type="number"
                    min="10"
                    max="2000"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-1.5 w-full h-[46px] px-3.5 rounded-xl bg-[#FFFDF9] border border-[#0F3B2A]/18 text-sm text-[#1D1B18] focus:outline-none focus:border-[#0F3B2A]"
                  />
                </label>

                <label className="block sm:col-span-4">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F3B2A]">
                    <CalendarDays className="w-3.5 h-3.5 text-[#B8292F]" />
                    Date
                  </span>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-1.5 w-full h-[46px] px-3 rounded-xl bg-[#FFFDF9] border border-[#0F3B2A]/18 text-sm text-[#1D1B18] focus:outline-none focus:border-[#0F3B2A]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-bold text-[#0F3B2A]">Preferred Dishes or Notes</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Karahi, Biryani, BBQ trays, naan, dessert..."
                  className="mt-1.5 w-full px-4 py-3 rounded-xl bg-[#FFFDF9] border border-[#0F3B2A]/18 text-sm text-[#1D1B18] focus:outline-none focus:border-[#0F3B2A] resize-none"
                />
              </label>

              {submitted ? (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[#0F3B2A]/10 text-xs font-semibold text-[#0F3B2A]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0F3B2A]" />
                  <span>WhatsApp opened with your event quote summary!</span>
                </div>
              ) : null}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#0F3B2A] hover:bg-[#16523A] text-[#FAF4E8] text-sm font-semibold transition-colors cursor-pointer shadow-lg"
              >
                <MessageCircle className="w-4 h-4 text-[#F4B94A]" />
                Send Quote on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
