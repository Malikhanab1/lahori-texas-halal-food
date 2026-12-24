export function StarEmblem({
  className = 'w-11 h-11',
  variant = 'gold',
}: {
  className?: string;
  variant?: 'gold' | 'white' | 'burgundy';
}) {
  const bg =
    variant === 'white'
      ? '#EFE8DB'
      : variant === 'burgundy'
        ? '#6E1420'
        : '#000000';
  const stroke =
    variant === 'white'
      ? '#6E1420'
      : '#D9A857';
  const core =
    variant === 'white'
      ? '#C28A36'
      : '#ECC474';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill={bg} stroke={stroke} strokeWidth="1.5" />
      <circle cx="32" cy="32" r="25.5" stroke={stroke} strokeWidth="0.7" strokeOpacity="0.65" />
      {/* 8-point Mughal octagonal star */}
      <rect
        x="19"
        y="19"
        width="26"
        height="26"
        stroke={stroke}
        strokeWidth="1.35"
      />
      <rect
        x="19"
        y="19"
        width="26"
        height="26"
        transform="rotate(45 32 32)"
        stroke={stroke}
        strokeWidth="1.35"
      />
      {/* Subtle inner crescent & dot */}
      <circle cx="32" cy="32" r="5" stroke={core} strokeWidth="1.2" />
      <circle cx="32" cy="32" r="1.8" fill={core} />
    </svg>
  );
}

export function CornerFretwork({
  className = 'w-7 h-7',
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: `scale(${sx}, ${sy})` }}
      aria-hidden="true"
    >
      <path d="M1 1H22V8H8V22H1V1Z" stroke="#C28A36" strokeWidth="1" strokeOpacity="0.82" />
      <path d="M1 12H15V15H12V1" stroke="#C28A36" strokeWidth="0.9" strokeOpacity="0.62" />
      <path d="M5 5H11V11H5V5Z" stroke="#D9A857" strokeWidth="0.8" strokeOpacity="0.7" />
    </svg>
  );
}

export function MedallionDivider({
  className = '',
  variant = 'gold',
}: {
  className?: string;
  variant?: 'gold' | 'white';
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className="dotted-gold-rule flex-1" />
      <StarEmblem className="w-7 h-7 shrink-0" variant={variant} />
      <span className="dotted-gold-rule flex-1" />
    </div>
  );
}

export function NotchedPlaque({
  children,
  className = '',
  as = 'div',
  href,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'a' | 'button';
  href?: string;
  onClick?: () => void;
}) {
  const inner = (
    <>
      <span className="plaque-dot plaque-dot-tl" />
      <span className="plaque-dot plaque-dot-tr" />
      <span className="plaque-dot plaque-dot-bl" />
      <span className="plaque-dot plaque-dot-br" />
      {children}
    </>
  );

  if (as === 'a') {
    return (
      <a href={href} onClick={onClick} className={`notched-plaque inline-flex items-center justify-center ${className}`}>
        {inner}
      </a>
    );
  }
  if (as === 'button') {
    return (
      <button type="button" onClick={onClick} className={`notched-plaque inline-flex items-center justify-center cursor-pointer ${className}`}>
        {inner}
      </button>
    );
  }
  return <div className={`notched-plaque inline-flex items-center justify-center ${className}`}>{inner}</div>;
}

export function BrandCrest({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <StarEmblem className="w-9 h-9 shrink-0" />
      <div className="flex flex-col leading-none">
        <span className="font-display text-[15px] tracking-[0.22em] uppercase text-[#EFE8DB]">
          Lahori Texas
        </span>
        <span className="mt-1 font-ui text-[9px] tracking-[0.28em] uppercase text-[#D9A857]">
          Halal Food · Columbus
        </span>
      </div>
    </div>
  );
}
