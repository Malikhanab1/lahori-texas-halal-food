import { motion } from 'framer-motion';
import { PageHeader } from '../components/PageHeader';
import { CateringSection } from '../components/CateringSection';

const STEPS = [
  {
    num: '01',
    title: 'Choose Your Event & Dishes',
    desc: 'Select from our Karahi, Biryani, BBQ skewers, Halwa Puri, or One Box Iftaar Deals tailored to your crowd.',
  },
  {
    num: '02',
    title: 'Confirm Guest Count & Date',
    desc: 'Send your inquiry straight to WhatsApp or call our catering desk to finalize spice level and tray quantities.',
  },
  {
    num: '03',
    title: 'Served Hot & Fresh',
    desc: 'Prepared fresh the day of your celebration in Columbus so every guest tastes true Lahori warmth.',
  },
];

export function CateringPage() {
  return (
    <div className="bg-[#07130E]">
      <PageHeader
        breadcrumb="Catering"
        eyebrow="We Believe in Serving"
        title={
          <>
            Bring the <span className="italic text-[#E7C073]">Lahori Taste</span> to Your Events
          </>
        }
        subtitle="Wedding Ceremonies, Nikah Gatherings, Birthday Parties, Corporate Parties & Aftari across Columbus, Ohio — we’re just one call away."
        image="/images/hero-banquet.webp"
      />

      {/* 3-Step Process Strip */}
      <section className="py-16 bg-[#0C1D16] border-b border-[#D4A24C]/20">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="p-7 rounded-2xl bg-[#07130E] border border-[#D4A24C]/20"
            >
              <span className="font-display text-4xl text-[#D4A24C] leading-none">{step.num}</span>
              <h2 className="mt-3 font-display text-2xl text-[#F6F1E7] font-medium">
                {step.title}
              </h2>
              <p className="mt-2 text-sm text-[#9AA8A0] font-light leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <CateringSection />
    </div>
  );
}
