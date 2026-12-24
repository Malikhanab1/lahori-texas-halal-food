import { useState, type FormEvent } from 'react';
import { CalendarDays, CheckCircle2, ChevronDown, Mail, MessageCircle, Phone, Users } from 'lucide-react';
import { BrassDivider } from './BrandCrest';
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
      className="relative py-24 md:py-32 bg-[#140F0B] border-t border-[#D49B3E]/20 overflow-hidden"
    >
      {/* Background atmospheric image */}
      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="rounded-3xl overflow-hidden border border-[#D49B3E]/25 bg-[#120D0A] mb-12 relative min-h-[280px] md:min-h-[360px] flex items-end">
          <img
            src="/images/hero-banquet.jpg"
            alt="Candlelit Pakistani wedding and Nikah catering feast with karahi, nihari, biryani, and charcoal kababs"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A08] via-[#0E0A08]/60 to-[#0E0A08]/25" />
          <div className="relative z-10 p-8 md:p-12 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#EBC47A]">
              We Believe in Serving
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-6xl font-medium text-[#FBF6EC] leading-[0.98]">
              Bring the <span className="italic text-[#EBC47A]">Lahori Taste</span> to Your Events
            </h2>
            <p className="mt-4 text-[15px] text-[#E3D8C6]/90 font-light">
              From intimate Nikahs and birthday nights to 500-guest Columbus weddings, our team
              delivers piping-hot trays, live BBQ warmth, and gracious service. We’re just one call
              away.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Occasions & Direct Phone Lines */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="font-display text-3xl text-[#FBF6EC] font-medium">
                Events We Cater
              </h3>
              <BrassDivider className="mt-3 max-w-[140px]" />
            </div>

            <div className="space-y-3">
              {CATERING_OCCASIONS.map((occasion) => (
                <button
                  key={occasion.name}
                  type="button"
                  onClick={() => setEventType(occasion.name)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    eventType === occasion.name
                      ? 'bg-[#D49B3E]/12 border-[#D49B3E]/55'
                      : 'bg-[#1A130E] border-white/8 hover:border-[#D49B3E]/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-display text-2xl text-[#FBF6EC]">{occasion.name}</h4>
                    {eventType === occasion.name ? (
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#EBC47A]">
                        Selected
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-[13px] text-[#B8AB9A] font-light">{occasion.note}</p>
                </button>
              ))}
            </div>

            <div className="rounded-2xl p-6 bg-[#18120D] border border-[#D49B3E]/25">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D49B3E] mb-4">
                Direct Catering Lines
              </p>
              <div className="space-y-3">
                {RESTAURANT.cateringPhones.map((line) => (
                  <a
                    key={line.tel}
                    href={`tel:${line.tel}`}
                    className="flex items-center justify-between gap-3 py-2 border-b border-white/8 last:border-0 text-[#F5EFE4] hover:text-[#EBC47A] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium">
                      <Phone className="w-4 h-4 text-[#D49B3E]" />
                      {line.display}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#A99C8B]">
                      {line.label}
                    </span>
                  </a>
                ))}
                <a
                  href={`mailto:${RESTAURANT.email}?subject=Catering%20Inquiry%20-%20Lahori%20Texas`}
                  className="flex items-center gap-2.5 pt-2 text-sm text-[#EBC47A] hover:underline underline-offset-4"
                >
                  <Mail className="w-4 h-4" />
                  {RESTAURANT.email}
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Quote Builder */}
          <div className="lg:col-span-7 rounded-3xl p-7 md:p-10 bg-[#19120D] border border-[#D49B3E]/30 shadow-[0_24px_70px_rgba(0,0,0,0.4)]">
            <div className="mb-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D49B3E]">
                Instant Inquiry
              </p>
              <h3 className="mt-1.5 font-display text-3xl md:text-4xl text-[#FBF6EC] font-medium">
                Request a Catering Quote
              </h3>
              <p className="mt-1.5 text-sm text-[#B2A594]">
                Fill in your event details to open a ready-to-send booking message with our catering
                manager on WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CBBFAB]">
                    Your Name *
                  </span>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tariq Mahmood"
                    className="mt-2 w-full px-4 py-3 rounded-xl bg-[#0E0A08] border border-white/14 text-sm text-[#F5EFE4] placeholder:text-[#7A6F63] focus:outline-none focus:border-[#D49B3E]"
                  />
                </label>

                <label className="block">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CBBFAB]">
                    Phone Number *
                  </span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(614) 555-0192"
                    className="mt-2 w-full px-4 py-3 rounded-xl bg-[#0E0A08] border border-white/14 text-sm text-[#F5EFE4] placeholder:text-[#7A6F63] focus:outline-none focus:border-[#D49B3E]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <label className="block sm:col-span-5">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CBBFAB]">
                    Event Type
                  </span>
                  <div className="relative mt-2">
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full h-[46px] pl-4 pr-10 rounded-xl bg-[#0E0A08] border border-white/14 text-sm leading-none text-[#F5EFE4] focus:outline-none focus:border-[#D49B3E] appearance-none cursor-pointer"
                    >
                      {CATERING_OCCASIONS.map((o) => (
                        <option key={o.name} value={o.name}>
                          {o.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#D49B3E] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </label>

                <label className="block sm:col-span-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CBBFAB]">
                    <Users className="w-3.5 h-3.5 text-[#D49B3E]" />
                    Guests
                  </span>
                  <input
                    type="number"
                    min="10"
                    max="2000"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-2 w-full h-[46px] px-4 rounded-xl bg-[#0E0A08] border border-white/14 text-sm text-[#F5EFE4] focus:outline-none focus:border-[#D49B3E]"
                  />
                </label>

                <label className="block sm:col-span-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CBBFAB]">
                    <CalendarDays className="w-3.5 h-3.5 text-[#D49B3E]" />
                    Event Date
                  </span>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-2 w-full h-[46px] px-4 rounded-xl bg-[#0E0A08] border border-white/14 text-sm text-[#F5EFE4] focus:outline-none focus:border-[#D49B3E] [color-scheme:dark]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CBBFAB]">
                  Preferred Dishes or Notes
                </span>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your favorite dishes (e.g. Goat Karahi, Chicken Biryani, Malai Boti, Gulab Jamun, Naan station, spice preference)..."
                  className="mt-2 w-full px-4 py-3 rounded-xl bg-[#0E0A08] border border-white/14 text-sm text-[#F5EFE4] placeholder:text-[#7A6F63] focus:outline-none focus:border-[#D49B3E] resize-none"
                />
              </label>

              {submitted ? (
                <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#1E4D3B]/35 border border-emerald-500/35 text-xs text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    WhatsApp opened with your event summary! You can also call{' '}
                    <strong className="text-white">{RESTAURANT.phoneDisplay}</strong> directly.
                  </span>
                </div>
              ) : null}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-full bg-[#D49B3E] hover:bg-[#EBC47A] text-[#0E0A08] text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer shadow-[0_12px_32px_rgba(212,155,62,0.25)]"
              >
                <MessageCircle className="w-4 h-4" />
                Send Catering Quote on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
