interface BrandCrestProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogoMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <img
      src="/images/lahori-emblem.png"
      alt="Lahori Texas Halal Food"
      className={`rounded-full object-cover ring-1 ring-[#D4A24C]/65 shadow-[0_4px_14px_rgba(0,0,0,0.35)] bg-[#F6B948] ${className}`}
    />
  );
}

export function BrandCrest({ tone = 'dark', size = 'md' }: BrandCrestProps) {
  const isDark = tone === 'dark';
  const markSize = size === 'lg' ? 'w-14 h-14' : size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';
  const wordSize =
    size === 'lg' ? 'text-[26px]' : size === 'sm' ? 'text-[18px]' : 'text-[20px]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <BrandLogoMark className={`${markSize} shrink-0`} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-[0.06em] ${wordSize} ${
            isDark ? 'text-[#F2ECE1]' : 'text-[#161B18]'
          }`}
        >
          Lahori <span className={`italic ${isDark ? 'text-[#E7C073]' : 'text-[#9C2F2B]'}`}>Texas</span>
        </span>
        <span
          className={`mt-1 text-[9.5px] font-medium uppercase tracking-[0.26em] ${
            isDark ? 'text-[#9AA8A0]' : 'text-[#5A655E]'
          }`}
        >
          Halal Dining · Columbus
        </span>
      </div>
    </div>
  );
}

export function SaffronRule({
  className = '',
  tone = 'dark',
}: {
  className?: string;
  tone?: 'dark' | 'light';
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span
        className={`h-px flex-1 max-w-[72px] ${
          tone === 'dark' ? 'bg-[#D4A24C]/45' : 'bg-[#9C2F2B]/35'
        }`}
      />
      <span
        className={`w-1.5 h-1.5 rotate-45 ${
          tone === 'dark' ? 'bg-[#D4A24C]' : 'bg-[#9C2F2B]'
        }`}
      />
      <span
        className={`h-px flex-1 max-w-[72px] ${
          tone === 'dark' ? 'bg-[#D4A24C]/45' : 'bg-[#9C2F2B]/35'
        }`}
      />
    </div>
  );
}
