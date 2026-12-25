import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Quote, Star } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SaffronRule } from '../components/BrandCrest';
import { INGREDIENT_PILLARS, RESTAURANT, VERIFIED_REVIEW } from '../data/restaurant';

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1100;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

const GALLERY = [
  { src: '/images/hero-banquet.webp', caption: 'Full Lahori Banquet' },
  { src: '/images/beef-nihari.webp', caption: 'Beef Nihari' },
  { src: '/images/bbq-platter.webp', caption: 'Charcoal BBQ Skewers' },
  { src: '/images/appetizers-chaat.webp', caption: 'Gol Guppy & Chaat' },
  { src: '/images/chai-desserts.webp', caption: 'Lahori Chai & Sweets' },
  { src: '/images/weekend-buffet.webp', caption: 'Weekend Desi Ghee Buffet' },
];

export function AboutPage() {
  return (
    <div className="bg-[#07130E]">
      <PageHeader
        breadcrumb="About Us"
        eyebrow="Our Heritage & Craft"
        title={
          <>
            We Are Your <span className="italic text-[#E7C073]">Favourite</span> Restaurant
          </>
        }
        subtitle="We are very proud of our extensive delicious menu for Breakfast, Lunch & Dinner. Where every meal is a masterpiece — creating memories and traditional spice innovation."
        image="/images/bbq-platter.webp"
        actions={
          <Link
            to="/menu"
            className="btn-saffron inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em]"
          >
            Explore Our Menu
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        }
      />

      {/* Animated Count-Up Metrics (replaces broken 1+ / 1+ / + counters!) */}
      <section className="py-16 bg-[#0C1D16] border-b border-[#D4A24C]/20">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { value: 63, suffix: '', label: 'Original Menu Dishes' },
            { value: 11, suffix: '', label: 'Menu Categories' },
            { value: 100, suffix: '%', label: 'Fresh Zabiha Halal' },
            { value: 6, suffix: ' Days', label: 'Open Tue – Sun' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08, duration: 0.55 }}
              className="py-4"
            >
              <p className="font-display text-5xl md:text-6xl font-medium text-[#E7C073] leading-none">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#C6D1CA]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story & Ingredients */}
      <section className="py-24 bg-[#07130E] surface-grain border-b border-[#D4A24C]/18">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4A24C]">
                Fresh, Natural & Authentic
              </p>
              <h2 className="mt-2 font-display text-4xl md:text-5xl font-medium text-[#F6F1E7] leading-tight">
                Beyond the Plate — <span className="italic text-[#E7C073]">A Journey of Flavors</span>
              </h2>
              <SaffronRule className="mt-5 max-w-[160px]" />
            </div>
            <div className="lg:col-span-7 space-y-4 text-[16px] leading-relaxed text-[#C9D3CD] font-light">
              <p>
                At Lahori Texas Halal Food in Columbus, Ohio, we don’t serve meals — we craft
                experiences rooted in the warmth and unmistakable spice mastery of Lahore.
              </p>
              <p>
                From fresh daily-cut halal chicken, mutton, and goat meat to pure dairy, desi ghee,
                crisp vegetables, and hand-toasted Lahori spices, every Karahi, Nihari, Biryani,
                BBQ skewer, and tandoori naan is prepared with pride for our community.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INGREDIENT_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                className="p-6 rounded-2xl bg-[#0C1D16] border border-[#D4A24C]/20 hover:border-[#D4A24C]/50 transition-colors"
              >
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#D4A24C]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-2xl text-[#F6F1E7] font-medium">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9AA8A0] font-light">
                  {pillar.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Kitchen Photo Gallery */}
      <section className="py-24 bg-[#0C1D16] border-b border-[#D4A24C]/18">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4A24C]">
              From Our Table
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl font-medium text-[#F6F1E7]">
              A Glimpse Inside <span className="italic text-[#E7C073]">Our Kitchen</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY.map((photo, idx) => (
              <motion.figure
                key={photo.src}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.05, duration: 0.55 }}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#D4A24C]/22"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07130E]/85 via-transparent to-transparent" />
                <figcaption className="absolute bottom-4 left-4 font-display text-xl text-[#F6F1E7]">
                  {photo.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Review Highlight */}
      <section className="py-24 bg-[#07130E] px-5">
        <div className="max-w-4xl mx-auto rounded-3xl p-8 md:p-12 bg-[#0C1D16] border border-[#D4A24C]/30 text-center">
          <div className="flex items-center justify-center gap-1 mb-5">
            {Array.from({ length: VERIFIED_REVIEW.rating }).map((_, i) => (
              <Star key={i} className="w-5 h-5 text-[#D4A24C] fill-[#D4A24C]" />
            ))}
          </div>
          <Quote className="w-8 h-8 text-[#D4A24C]/35 mx-auto mb-4" />
          <p className="font-display italic text-2xl sm:text-3xl leading-snug text-[#F6F1E7]">
            “{VERIFIED_REVIEW.quote}”
          </p>
          <p className="mt-6 text-sm font-semibold text-[#E7C073]">{VERIFIED_REVIEW.author}</p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#9AA8A0]">
            Verified {VERIFIED_REVIEW.source}
          </p>
          <a
            href={RESTAURANT.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D4A24C]/45 hover:bg-[#D4A24C] text-[#E7C073] hover:text-[#07130E] text-xs font-semibold uppercase tracking-[0.15em] transition-all"
          >
            Rate Us on Google
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
