interface BrandCrestProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BadshahiMark({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Marigold outer badge reflecting Lahori Texas's real circular emblem */}
      <circle cx="32" cy="32" r="30" fill="#E8A028" />
      <circle cx="32" cy="32" r="26.5" fill="#0F3B2A" stroke="#FAF4E8" strokeWidth="1.2" />
      {/* Minarets */}
      <path d="M16.5 43V27.5M47.5 43V27.5" stroke="#F4B94A" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M14 27.5h5M45 27.5h5" stroke="#FAF4E8" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="16.5" cy="24.5" r="1.4" fill="#F4B94A" />
      <circle cx="47.5" cy="24.5" r="1.4" fill="#F4B94A" />
      {/* Red Sandstone Dome inspired by Badshahi Mosque, Lahore */}
      <path
        d="M21 43v-6.5c0-5.8 4.4-10.2 11-14.5 6.6 4.3 11 8.7 11 14.5V43"
        fill="#B8292F"
        stroke="#FAF4E8"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Central Mughal Arch Doorway */}
      <path d="M27.5 43v-5a4.5 4.5 0 0 1 9 0v5" fill="#0F3B2A" stroke="#F4B94A" strokeWidth="1.1" />
      {/* Finial */}
      <path d="M32 15v6.5" stroke="#F4B94A" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="32" cy="12.8" r="1.7" fill="#F4B94A" />
      {/* Ground line */}
      <path d="M12.5 43h39" stroke="#F4B94A" strokeWidth="2" strokeLinecap="round" />
      {/* Accent dots */}
      <circle cx="24" cy="48.5" r="1.2" fill="#E8A028" />
      <circle cx="32" cy="48.5" r="1.6" fill="#FAF4E8" />
      <circle cx="40" cy="48.5" r="1.2" fill="#E8A028" />
    </svg>
  );
}

export function BrandCrest({ tone = 'light', compact = false }: BrandCrestProps) {
  const isLight = tone === 'light';
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <BadshahiMark className={compact ? 'w-9 h-9 shrink-0' : 'w-11 h-11 shrink-0'} />
      <div className="flex flex-col leading-none">
        <span className="flex items-baseline gap-1.5">
          <span
            className={`font-display font-bold tracking-tight ${
              compact ? 'text-[19px]' : 'text-[22px]'
            } ${isLight ? 'text-[#0F3B2A]' : 'text-[#FAF4E8]'}`}
          >
            Lahori
          </span>
          <span
            className={`font-display italic font-semibold ${
              compact ? 'text-[19px]' : 'text-[22px]'
            } ${isLight ? 'text-[#B8292F]' : 'text-[#F4B94A]'}`}
          >
            Texas
          </span>
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${
            isLight ? 'text-[#5C5347]' : 'text-[#E8A028]'
          }`}
        >
          Halal Food & Catering
        </span>
      </div>
    </div>
  );
}

export function SpiceRule({
  className = '',
  tone = 'light',
}: {
  className?: string;
  tone?: 'light' | 'dark';
}) {
  const bar = tone === 'light' ? 'bg-[#B8292F]/35' : 'bg-[#F4B94A]/45';
  const dot = tone === 'light' ? 'bg-[#E8A028]' : 'bg-[#F4B94A]';
  return (
    <div className={`flex items-center gap-2.5 ${className}`} aria-hidden="true">
      <span className={`h-[2px] w-10 rounded-full ${bar}`} />
      <span className={`w-2 h-2 rounded-full ${dot}`} />
      <span className={`h-[2px] w-10 rounded-full ${bar}`} />
    </div>
  );
}
