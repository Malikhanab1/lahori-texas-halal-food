import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { BrandLogoMark } from '../components/BrandCrest';
import { HOURS, RESTAURANT, getColumbusOpenStatus } from '../data/restaurant';

export function ContactPage() {
  const status = getColumbusOpenStatus();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      'Assalam-o-Alaikum! I have a question for Lahori Texas Halal Food:',
      '',
      `Name: ${name || 'Guest'}`,
      phone ? `Phone: ${phone}` : '',
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join('\n');

    setSent(true);
    window.open(
      `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="bg-[#07130E]">
      <PageHeader
        breadcrumb="Contact"
        eyebrow="Visit Our Columbus Kitchen"
        title={
          <>
            Get In <span className="italic text-[#E7C073]">Touch</span>
          </>
        }
        subtitle="Visit us on Sullivant Ave, call our counter, join our WhatsApp Community, or send a quick message."
        image="/images/chai-desserts.webp"
      />

      <section className="py-20 bg-[#07130E] surface-grain">
        <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-12">
          {/* Quick Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <a
              href={`tel:${RESTAURANT.phoneTel}`}
              className="p-7 rounded-2xl bg-[#0C1D16] border border-[#D4A24C]/22 hover:border-[#D4A24C]/60 transition-colors"
            >
              <Phone className="w-5 h-5 text-[#D4A24C] mb-4" />
              <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#9AA8A0]">Primary Line</p>
              <p className="mt-1 font-display text-2xl text-[#F6F1E7]">{RESTAURANT.phoneDisplay}</p>
            </a>

            <a
              href={`mailto:${RESTAURANT.email}`}
              className="p-7 rounded-2xl bg-[#0C1D16] border border-[#D4A24C]/22 hover:border-[#D4A24C]/60 transition-colors"
            >
              <Mail className="w-5 h-5 text-[#D4A24C] mb-4" />
              <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#9AA8A0]">Email</p>
              <p className="mt-1 font-display text-2xl text-[#F6F1E7] break-all">
                {RESTAURANT.email}
              </p>
            </a>

            <a
              href={RESTAURANT.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="p-7 rounded-2xl bg-[#0C1D16] border border-[#D4A24C]/22 hover:border-[#D4A24C]/60 transition-colors"
            >
              <MapPin className="w-5 h-5 text-[#D4A24C] mb-4" />
              <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#9AA8A0]">Address</p>
              <p className="mt-1 font-display text-xl text-[#F6F1E7]">{RESTAURANT.address}</p>
            </a>
          </div>

          {/* Hours + Map + Quick Message */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5 rounded-3xl p-7 bg-[#0C1D16] border border-[#D4A24C]/25 flex flex-col justify-between gap-7"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A24C]">
                    <Clock className="w-4 h-4" />
                    Opening Hours
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#E7C073]">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        status.isOpen ? 'bg-emerald-400' : 'bg-[#D4A24C]'
                      }`}
                    />
                    {status.statusText}
                  </span>
                </div>

                <dl className="space-y-1.5 text-sm">
                  {HOURS.map((h) => {
                    const isToday = h.dayIndex === status.todayIndex;
                    return (
                      <div
                        key={h.day}
                        className={`flex items-center justify-between px-3.5 py-2 rounded-lg ${
                          isToday
                            ? 'bg-[#D4A24C]/16 text-[#E7C073] font-semibold'
                            : 'text-[#C6D1CA]'
                        }`}
                      >
                        <dt>
                          {h.day}
                          {isToday ? (
                            <span className="ml-2 text-[9px] uppercase tracking-wider opacity-85">
                              Today
                            </span>
                          ) : null}
                        </dt>
                        <dd className={`tabular-nums ${h.openHour === null ? 'text-[#E07A74]' : ''}`}>
                          {h.label}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={RESTAURANT.whatsappCommunityUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#11261D] hover:bg-[#1B3D2F] border border-[#D4A24C]/35 text-xs font-semibold text-[#E7C073]"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Community
                </a>
                <a
                  href={RESTAURANT.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-white/15 hover:border-[#D4A24C]/50 text-xs font-semibold text-[#F2ECE1]"
                >
                  <Facebook className="w-4 h-4 text-[#D4A24C]" />
                  Facebook
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-7 rounded-3xl p-7 md:p-9 bg-[#0C1D16] border border-[#D4A24C]/25"
            >
              <p className="text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#D4A24C]">
                Direct Message
              </p>
              <h2 className="mt-1.5 font-display text-3xl text-[#F6F1E7] font-medium">
                Send Us a Note on WhatsApp
              </h2>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                      Phone
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(614) 555-0192"
                      className="mt-2 w-full h-[46px] px-4 rounded-xl bg-[#07130E] border border-white/15 text-sm text-[#F2ECE1] placeholder:text-[#6B7A72] focus:outline-none focus:border-[#D4A24C]"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C6D1CA]">
                    Message *
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about reservations, weekend buffet, pickup times, or catering..."
                    className="mt-2 w-full px-4 py-3 rounded-xl bg-[#07130E] border border-white/15 text-sm text-[#F2ECE1] placeholder:text-[#6B7A72] focus:outline-none focus:border-[#D4A24C] resize-none"
                  />
                </label>

                {sent ? (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/35 text-xs text-emerald-200">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>WhatsApp opened with your message.</span>
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="btn-saffron w-full inline-flex items-center justify-center gap-2 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.15em] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send via WhatsApp
                </button>
              </form>
            </motion.div>
          </div>

          {/* Isolated Map Card */}
          <div className="rounded-3xl overflow-hidden border border-[#D4A24C]/25 bg-[#0C1D16] flex flex-col isolate">
            <div className="relative h-[380px] overflow-hidden bg-[#07130E]">
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
                <BrandLogoMark className="w-14 h-14 mb-3" />
                <p className="font-display text-2xl text-[#F6F1E7]">Lahori Texas Halal Food</p>
                <p className="text-sm text-[#9AA8A0] mt-1">{RESTAURANT.addressFull}</p>
              </div>
              <iframe
                title="Lahori Texas Halal Food Location Map"
                src={RESTAURANT.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 w-full h-full border-0"
              />
            </div>

            <div className="px-6 py-4 bg-[#07130E] border-t border-[#D4A24C]/20 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm text-[#D7E0DA]">{RESTAURANT.addressFull}</span>
              <a
                href={RESTAURANT.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-saffron inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
