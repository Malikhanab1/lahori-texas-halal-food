import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SaffronRule } from './BrandCrest';

interface PageHeaderProps {
  breadcrumb: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  image: string;
  actions?: React.ReactNode;
}

export function PageHeader({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
  image,
  actions,
}: PageHeaderProps) {
  return (
    <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden bg-[#07130E] border-b border-[#D4A24C]/22">
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.08 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          src={image}
          alt={breadcrumb}
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07130E]/92 via-[#07130E]/75 to-[#07130E]" />
        <div className="absolute inset-0 hearth-pulse pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8">
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#9AA8A0] mb-6"
        >
          <Link to="/" className="hover:text-[#E7C073] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-[#D4A24C]/65" />
          <span className="text-[#E7C073]">{breadcrumb}</span>
        </motion.nav>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4A24C]"
        >
          {eyebrow}
        </motion.p>

        <h1 className="mt-3 font-display text-[clamp(2.8rem,6.2vw,5.4rem)] font-medium text-[#F6F1E7] leading-[0.96] tracking-[-0.015em] max-w-4xl">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {title}
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
        >
          <SaffronRule className="mt-5 max-w-[160px]" />
          <p className="mt-4 text-[16px] md:text-[17.5px] leading-relaxed text-[#D7E0DA]/88 font-light max-w-2xl">
            {subtitle}
          </p>
          {actions ? <div className="mt-7 flex flex-wrap items-center gap-3.5">{actions}</div> : null}
        </motion.div>
      </div>
    </section>
  );
}
