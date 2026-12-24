interface BrandCrestProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'dark' | 'light';
}

export function BrandEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke="#D49B3E" strokeWidth="1.4" strokeOpacity="0.85" />
      <circle cx="32" cy="32" r="25" stroke="#D49B3E" strokeWidth="0.6" strokeOpacity="0.4" />
      {/* Minarets inspired by Badshahi Mosque, Lahore */}
      <path d="M15 41V25M49 41V25" stroke="#D49B3E" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M13 25h4M47 25h4" stroke="#EBC47A" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="15" cy="22.5" r="1.1" fill="#EBC47A" />
      <circle cx="49" cy="22.5" r="1.1" fill="#EBC47A" />
      {/* Main Dome */}
      <path
        d="M19 41v-6c0-5.5 4.8-10 13-14.5 8.2 4.5 13 9 13 14.5v6"
        stroke="#D49B3E"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Spire */}
      <path d="M32 14v6.5" stroke="#EBC47A" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M29.6 15.8c.7-.9 1.7-1.4 2.8-1.4" stroke="#EBC47A" strokeWidth="1" strokeLinecap="round" />
      {/* Arch */}
      <path
        d="M27 41v-5.5a5 5 0 0 1 10 0V41"
        stroke="#EBC47A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Base */}
      <path d="M12 41h40" stroke="#D49B3E" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="32" cy="48" r="1.6" fill="#D49B3E" />
      <path d="M22 48h6M36 48h6" stroke="#D49B3E" strokeWidth="0.9" strokeOpacity="0.65" strokeLinecap="round" />
    </svg>
  );
}

export function BrandCrest({ className = '', size = 'md', tone = 'dark' }: BrandCrestProps) {
  const emblemClass =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';
  const titleClass =
    size === 'sm'
      ? 'text-[14px] tracking-[0.22em]'
      : size === 'lg'
        ? 'text-[22px] tracking-[0.26em]'
        : 'text-[16px] tracking-[0.24em]';
  const subClass =
    size === 'sm'
      ? 'text-[8.5px] tracking-[0.28em]'
      : size === 'lg'
        ? 'text-[10.5px] tracking-[0.34em]'
        : 'text-[9px] tracking-[0.3em]';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <BrandEmblem className={`${emblemClass} shrink-0`} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-crest font-semibold uppercase ${titleClass} ${
            tone === 'dark' ? 'text-[#F5EFE4]' : 'text-[#1B140F]'
          }`}
        >
          Lahori Texas
        </span>
        <span
          className={`mt-1.5 font-sans font-medium uppercase ${subClass} ${
            tone === 'dark' ? 'text-[#D49B3E]' : 'text-[#9E6E1E]'
          }`}
        >
          Halal Food · Est. Columbus
        </span>
      </div>
    </div>
  );
}

export function BrassDivider({ className = '', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const line = tone === 'dark' ? 'bg-[#D49B3E]/35' : 'bg-[#A67322]/35';
  const diamond = tone === 'dark' ? 'border-[#D49B3E]/80 bg-[#D49B3E]/20' : 'border-[#A67322]/75 bg-[#A67322]/15';
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px flex-1 max-w-[90px] ${line}`} />
      <span className={`w-2 h-2 rotate-45 border ${diamond}`} />
      <span className={`h-px flex-1 max-w-[90px] ${line}`} />
    </div>
  );
}
