import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Quote, Star } from 'lucide-react';
import { Hero } from '../components/Hero';
import { IntroAndPillars } from '../components/IntroAndPillars';
import { SignatureShowcase } from '../components/SignatureShowcase';
import { ExperienceShowcase } from '../components/ExperienceShowcase';
import { SaffronRule } from '../components/BrandCrest';
import { RESTAURANT, VERIFIED_REVIEW } from '../data/restaurant';
import type { MenuItem } from '../data/menu';

interface HomePageProps {
  onAddToCart: (item: MenuItem) => void;
}

const PORTALS = [
  {
    to: '/menu',
    eyebrow: '63 Original Dishes · 11 Categories',
    title: 'Explore the Menu',
    description:
      'Browse every Karahi, Lahori Khabay, Charcoal BBQ skewer, Dum Biryani, Chaat, Naan, Fast Food item, and Desi dessert.',
    cta: 'Open Full Menu',
    image: '/images/karahi.webp',
  },
  {
    to: '/buffet',
    eyebrow: 'Sat & Sun · 11 AM – 3 PM · $16.99',
    title: 'Buffet & Daily Deals',
    description:
      'Weekend Desi Ghee Buffet, Mon–Sun Employees Food Menu ($11.99), and One Box Iftaar Deal ($12.99 / $9.99 bulk).',
    cta: 'View Buffet & Deals',
    image: '/images/weekend-buffet.webp',
  },
  {
    to: '/catering',
    eyebrow: 'Weddings · Nikah · Corporate · Aftari',
    title: 'Events & Catering',
    description:
      'Bring the authentic Lahori taste to your gatherings across Columbus, Ohio with hot trays and direct WhatsApp quotes.',
    cta: 'Plan Your Event',
    image: '/images/bbq-platter.webp',
  },
];

export function HomePage({ onAddToCart }: HomePageProps) {
  return (
    <>
      <Hero />
      <IntroAndPillars />
      <SignatureShowcase onAddToCart={onAddToCart} />
      <ExperienceShowcase />

      {/* Dedicated Page Portals Band */}
      <section className="relative bg-[#07130E] surface-grain py-24 md:py-32 border-b border-[#D4A24C]/18">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4A24C]">
              Discover Lahori Texas
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-6xl font-medium text-[#F6F1E7] leading-[1.02]">
              Every Table, <span className="italic text-[#E7C073]">Its Own Experience</span>
            </h2>
            <SaffronRule className="justify-center mt-5" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PORTALS.map((portal, idx) => (
              <motion.div
                key={portal.to}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  to={portal.to}
                  className="group block h-full rounded-2xl overflow-hidden bg-[#0C1D16] border border-[#D4A24C]/22 hover:border-[#D4A24C]/65 transition-all duration-500 flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={portal.image}
                      alt={portal.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C1D16] via-[#0C1D16]/20 to-transparent" />
                    <span className="absolute top-4 left-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E7C073] bg-[#07130E]/75 backdrop-blur-md border border-[#D4A24C]/35 px-3 py-1 rounded-full">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#D4A24C]">
                        {portal.eyebrow}
                      </p>
                      <h3 className="mt-2 font-display text-3xl font-medium text-[#F6F1E7] leading-tight group-hover:text-[#E7C073] transition-colors">
                        {portal.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#9AA8A0] font-light">
                        {portal.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E7C073]">
                      <span>{portal.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Review Teaser + About Portal */}
      <section className="relative bg-[#0C1D16] py-24 md:py-28 px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="flex items-center justify-center gap-1 mb-5" aria-label="5 out of 5 stars">
            {Array.from({ length: VERIFIED_REVIEW.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 text-[#D4A24C] fill-[#D4A24C]" />
            ))}
          </div>
          <Quote className="w-8 h-8 text-[#D4A24C]/35 mx-auto mb-4" />
          <p className="font-display italic text-2xl sm:text-3xl md:text-[34px] leading-snug text-[#F6F1E7]">
            “{VERIFIED_REVIEW.quote}”
          </p>
          <p className="mt-6 text-sm font-semibold text-[#E7C073]">{VERIFIED_REVIEW.author}</p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#9AA8A0]">
            Verified {VERIFIED_REVIEW.source}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/about"
              className="btn-saffron inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em]"
            >
              Read Our Story
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={RESTAURANT.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#D4A24C]/40 hover:border-[#E7C073] text-[#E7C073] text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
            >
              Rate Us on Google
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </section>
    </>
  );
}
