interface BrandCrestProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function BadshahiMark({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <img
      src="/images/lahori-emblem.png"
      alt="Lahori Texas Halal Food Official Logo"
      className={`rounded-full object-cover bg-[#F6B948] ring-2 ring-[#F6B948]/80 shadow-sm ${className}`}
    />
  );
}

export function BrandCrest({ tone = 'light', compact = false, size }: BrandCrestProps) {
  const isLight = tone === 'light';
  const imgSize =
    size === 'lg'
      ? 'w-16 h-16'
      : size === 'sm' || compact
        ? 'w-10 h-10'
        : 'w-12 h-12';
  const textSize =
    size === 'lg'
      ? 'text-[26px]'
      : size === 'sm' || compact
        ? 'text-[19px]'
        : 'text-[22px]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <BadshahiMark className={`${imgSize} shrink-0`} />
      <div className="flex flex-col leading-none">
        <span className="flex items-baseline gap-1.5">
          <span
            className={`font-display font-bold tracking-tight ${textSize} ${
              isLight ? 'text-[#165A2B]' : 'text-[#FAF4E8]'
            }`}
          >
            Lahori
          </span>
          <span
            className={`font-display italic font-semibold ${textSize} ${
              isLight ? 'text-[#DC3D38]' : 'text-[#F6B948]'
            }`}
          >
            Texas
          </span>
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${
            isLight ? 'text-[#5C5347]' : 'text-[#F6B948]'
          }`}
        >
          Halal Food · Columbus, OH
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
  const bar = tone === 'light' ? 'bg-[#DC3D38]/40' : 'bg-[#F6B948]/50';
  const dot = tone === 'light' ? 'bg-[#F6B948]' : 'bg-[#F6B948]';
  return (
    <div className={`flex items-center gap-2.5 ${className}`} aria-hidden="true">
      <span className={`h-[2px] w-10 rounded-full ${bar}`} />
      <span className={`w-2 h-2 rounded-full ${dot}`} />
      <span className={`h-[2px] w-10 rounded-full ${bar}`} />
    </div>
  );
}
