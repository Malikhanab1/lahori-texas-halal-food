import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { BuffetSection } from '../components/BuffetSection';
import { SaffronRule } from '../components/BrandCrest';
import { WEEKLY_LUNCH_SPECIALS } from '../data/restaurant';

export function BuffetPage() {
  return (
    <div className="bg-[#07130E]">
      <PageHeader
        breadcrumb="Buffet & Deals"
        eyebrow="Every Saturday & Sunday · 11 AM – 3 PM"
        title={
          <>
            Weekend <span className="italic text-[#E7C073]">Desi Ghee</span> Buffet
          </>
        }
        subtitle="Pakistani food cooked in desi ghee for $16.99 per person — plus our weekday $11.99 Employees Food Menu and One Box Iftaar Deal."
        image="/images/weekend-buffet.jpg"
      />

      <BuffetSection />

      {/* Full 7-Day Printed Schedule Grid */}
      <section className="py-20 md:py-24 bg-[#0C1D16] border-b border-[#D4A24C]/20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4A24C]">
              At a Glance · $11.99 Per Meal
            </p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl font-medium text-[#F6F1E7]">
              Full Weekly <span className="italic text-[#E7C073]">Food Menu</span>
            </h2>
            <SaffronRule className="justify-center mt-4" />
            <p className="mt-3 text-sm text-[#9AA8A0] font-light">
              Our Food is not so spicy so everyone can have it · Every Meal is served with two Naans
              Chutney and Sauces
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WEEKLY_LUNCH_SPECIALS.map((entry, idx) => (
              <motion.div
                key={entry.day}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.04, duration: 0.5 }}
                className={`p-6 rounded-2xl border bg-[#07130E] border-[#D4A24C]/20 hover:border-[#D4A24C]/55 transition-colors ${
                  idx === 6 ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#D4A24C]">
                  {entry.day}
                </span>
                <h3 className="mt-1.5 font-display text-3xl text-[#F6F1E7] font-medium">
                  {entry.dish}
                </h3>
                <p className="mt-2 text-sm text-[#C6D1CA] font-light leading-relaxed">
                  {entry.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/catering"
              className="btn-saffron inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em]"
            >
              Need Bulk Trays for Your Office?
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
