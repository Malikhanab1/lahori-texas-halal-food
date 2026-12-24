import { useState, type FormEvent } from 'react';
import { CalendarDays, CheckCircle2, ChevronDown, Mail, MessageCircle, Phone, Users } from 'lucide-react';
import { MedallionDivider } from './BrandCrest';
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
    <section id="catering" className="bg-black border-b border-[#C28A36] inner-frame">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left 50%: Image + Occasion Selector + Direct Catering Numbers */}
        <div className="flex flex-col lg:border-r border-[#C28A36]">
          <div className="relative min-h-[280px] sm:min-h-[340px] border-b border-[#C28A36]">
            <img
              src="/images/hero-banquet.jpg"
              alt="Catering and group dining trays from Lahori Texas Halal Food"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
            <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-end">
              <p className="font-ui text-[11px] uppercase tracking-[0.24em] text-[#D9A857]">
                We Believe in Serving
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-5xl text-[#EFE8DB] leading-tight">
                Catering & Group Dining
              </h2>
              <p className="mt-2 font-serif italic text-[18px] text-[#EFE8DB]/85">
                Bring the Lahori Taste in your events — we’re just one call away!
              </p>
            </div>
          </div>

          <div className="p-8 md:p-12 flex-1 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CATERING_OCCASIONS.map((occasion) => {
                const active = eventType === occasion.name;
                return (
                  <button
                    key={occasion.name}
                    type="button"
                    onClick={() => setEventType(occasion.name)}
                    className={`p-4 text-left border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#7D1924] border-[#D9A857] text-[#EFE8DB]'
                        : 'bg-[#080405] border-[#C28A36]/45 text-[#EFE8DB] hover:border-[#D9A857]'
                    }`}
                  >
                    <p className="font-display text-base leading-tight">{occasion.name}</p>
                    <p className="mt-1 font-serif text-[14px] text-[#EFE8DB]/78 leading-snug">
                      {occasion.note}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-[#C28A36]/40 space-y-2.5">
              <p className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#D9A857]">
                Direct Catering Lines
              </p>
              {RESTAURANT.cateringPhones.map((line) => (
                <a
                  key={line.tel}
                  href={`tel:${line.tel}`}
                  className="flex items-center justify-between py-1.5 border-b border-[#C28A36]/20 last:border-0 text-sm text-[#EFE8DB] hover:text-[#D9A857]"
                >
                  <span className="inline-flex items-center gap-2 font-display">
                    <Phone className="w-3.5 h-3.5 text-[#D9A857]" />
                    {line.display}
                  </span>
                  <span className="font-ui text-[10px] uppercase tracking-[0.14em] text-[#D9A857]/80">
                    {line.label}
                  </span>
                </a>
              ))}
              <a
                href={`mailto:${RESTAURANT.email}`}
                className="inline-flex items-center gap-2 pt-2 font-serif text-[16px] text-[#D9A857] hover:underline underline-offset-4"
              >
                <Mail className="w-3.5 h-3.5" />
                {RESTAURANT.email}
              </a>
            </div>
          </div>
        </div>

        {/* Right 50%: Sharp Architectural Catering Quote Form */}
        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-[#050203] border-t lg:border-t-0 border-[#C28A36]">
          <div className="max-w-lg mx-auto w-full notched-box p-7 sm:p-9">
            <span className="notched-box-corner notched-box-tl" />
            <span className="notched-box-corner notched-box-tr" />
            <span className="notched-box-corner notched-box-bl" />
            <span className="notched-box-corner notched-box-br" />

            <div className="text-center mb-6">
              <p className="font-ui text-[10px] uppercase tracking-[0.24em] text-[#D9A857]">
                Booking Inquiry
              </p>
              <h3 className="mt-1.5 font-display text-3xl text-[#EFE8DB]">Order Catering</h3>
              <MedallionDivider className="max-w-[180px] mx-auto mt-4" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="font-ui text-[10px] uppercase tracking-[0.18em] text-[#D9A857]">
                    Your Name *
                  </span>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full h-[44px] px-3.5 bg-black border border-[#C28A36]/75 text-sm font-serif text-[#EFE8DB] placeholder:text-[#EFE8DB]/40 focus:outline-none focus:border-[#ECC474]"
                  />
                </label>

                <label className="block">
                  <span className="font-ui text-[10px] uppercase tracking-[0.18em] text-[#D9A857]">
                    Phone *
                  </span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(614) 555-0192"
                    className="mt-1.5 w-full h-[44px] px-3.5 bg-black border border-[#C28A36]/75 text-sm font-serif text-[#EFE8DB] placeholder:text-[#EFE8DB]/40 focus:outline-none focus:border-[#ECC474]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <label className="block sm:col-span-5">
                  <span className="block font-ui text-[10px] uppercase tracking-[0.18em] text-[#D9A857]">
                    Event Type
                  </span>
                  <div className="relative mt-1.5">
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full h-[44px] pl-3.5 pr-9 bg-black border border-[#C28A36]/75 text-sm font-serif leading-none text-[#EFE8DB] focus:outline-none focus:border-[#ECC474] appearance-none cursor-pointer"
                    >
                      {CATERING_OCCASIONS.map((o) => (
                        <option key={o.name} value={o.name}>
                          {o.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#D9A857] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </label>

                <label className="block sm:col-span-3">
                  <span className="inline-flex items-center gap-1 font-ui text-[10px] uppercase tracking-[0.18em] text-[#D9A857]">
                    <Users className="w-3 h-3" />
                    Guests
                  </span>
                  <input
                    type="number"
                    min="10"
                    max="2000"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-1.5 w-full h-[44px] px-3 bg-black border border-[#C28A36]/75 text-sm font-serif text-[#EFE8DB] focus:outline-none focus:border-[#ECC474]"
                  />
                </label>

                <label className="block sm:col-span-4">
                  <span className="inline-flex items-center gap-1 font-ui text-[10px] uppercase tracking-[0.18em] text-[#D9A857]">
                    <CalendarDays className="w-3 h-3" />
                    Date
                  </span>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-1.5 w-full h-[44px] px-3 bg-black border border-[#C28A36]/75 text-sm font-serif text-[#EFE8DB] focus:outline-none focus:border-[#ECC474] [color-scheme:dark]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="font-ui text-[10px] uppercase tracking-[0.18em] text-[#D9A857]">
                  Menu Notes
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share preferred dishes, tray quantities, or delivery details..."
                  className="mt-1.5 w-full px-3.5 py-2.5 bg-black border border-[#C28A36]/75 text-sm font-serif text-[#EFE8DB] placeholder:text-[#EFE8DB]/40 focus:outline-none focus:border-[#ECC474] resize-none"
                />
              </label>

              {submitted ? (
                <div className="flex items-center gap-2 p-3 border border-emerald-600/60 bg-emerald-950/40 text-xs font-serif text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>WhatsApp opened with your catering request summary.</span>
                </div>
              ) : null}

              <button type="submit" className="btn-cream w-full uppercase tracking-[0.14em] text-xs">
                <MessageCircle className="w-4 h-4" />
                Send Catering Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
