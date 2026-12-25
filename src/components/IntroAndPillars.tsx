import { motion } from 'framer-motion';
import { SaffronRule } from './BrandCrest';

export function IntroAndPillars() {
  return (
    <>
      {/* Subtle Luxury Marquee Ribbon */}
      <div className="bg-[#0C1D16] border-b border-[#D4A24C]/20 py-3.5 overflow-hidden select-none">
        <div className="flex w-max animate-marquee-smooth items-center gap-10 font-display italic text-[19px] text-[#E7C073]/90 whitespace-nowrap">
          {[...Array(2)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-10">
              {[
                'Beef Nihari',
                'Goat (Mutton) Karahi',
                'Weekend Desi Ghee Buffet',
                'Halwa Puri',
                'Malai Boti [6Pcs]',
                'Chicken Biryani',
                'Gol Guppy Plate',
                'Special Lahori Chai',
                'Wedding & Nikah Catering',
              ].map((dish) => (
                <span key={`${loopIdx}-${dish}`} className="inline-flex items-center gap-10">
                  <span>{dish}</span>
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#9C2F2B]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Minimalist Editorial Statement */}
      <section className="relative bg-[#07130E] surface-grain py-24 md:py-32 px-5 border-b border-white/8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D4A24C]">
            Beyond the Plate — A Journey of Flavors
          </p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.22] text-[#F6F1E7]">
            Creating memories through traditional spice innovation —{' '}
            <span className="italic text-[#E7C073]">Breakfast, Lunch, Dinner & Catering</span>{' '}
            honoring the unmistakable warmth of Lahore.
          </h2>
          <SaffronRule className="justify-center mt-8" />
        </motion.div>
      </section>
    </>
  );
}
