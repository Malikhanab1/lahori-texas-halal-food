import { Flame, HeartHandshake, ShieldCheck, UtensilsCrossed } from 'lucide-react';

export function IntroAndPillars() {
  const pillars = [
    {
      icon: UtensilsCrossed,
      title: 'Breakfast, Lunch & Dinner',
      desc: 'Full desi menu alongside fast-food favorites under one roof.',
    },
    {
      icon: ShieldCheck,
      title: '100% Halal Ingredients',
      desc: 'Fresh chicken, mutton, goat meat, dairy, and whole Lahori spices.',
    },
    {
      icon: Flame,
      title: 'Cooked in Desi Ghee',
      desc: 'Weekend buffet served fresh every Saturday & Sunday, 11 AM – 3 PM.',
    },
    {
      icon: HeartHandshake,
      title: 'We Believe in Serving',
      desc: 'Warm dine-in, quick takeout, and catering across Columbus, OH.',
    },
  ];

  return (
    <section className="bg-[#FFFDF9] border-b border-[#0F3B2A]/10 py-14 md:py-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {pillars.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="flex items-start gap-4 p-5 rounded-2xl bg-[#FAF4E8] border border-[#0F3B2A]/8"
          >
            <div className="w-11 h-11 rounded-xl bg-[#0F3B2A] text-[#F4B94A] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-[18px] text-[#0F3B2A] leading-tight">
                {title}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-[#5C5347]">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
