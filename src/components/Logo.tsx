type LogoProps = {
  size?: number;
  className?: string;
};

export function Logo({ size = 44, className = "" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-label="Лесной"
    >
      <defs>
        <linearGradient id="acorn-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e5c77a" />
          <stop offset="50%" stopColor="#c9a961" />
          <stop offset="100%" stopColor="#9f8649" />
        </linearGradient>
        <radialGradient id="acorn-bg" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0%" stopColor="#2c4a36" />
          <stop offset="100%" stopColor="#0a140d" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill="url(#acorn-bg)" stroke="url(#acorn-gold)" strokeWidth="1.2" />
      {/* Acorn cap */}
      <path
        d="M20 22 Q32 12 44 22 Q44 26 32 27 Q20 26 20 22 Z"
        fill="none"
        stroke="url(#acorn-gold)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Acorn body with spiral */}
      <path
        d="M22 27 Q22 44 32 52 Q42 44 42 27"
        fill="none"
        stroke="url(#acorn-gold)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Spiral inside */}
      <path
        d="M32 32 Q35 34 35 37 Q35 40 32 40 Q29 40 29 37 Q29 33 33 31"
        fill="none"
        stroke="url(#acorn-gold)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Stem */}
      <path d="M32 22 L32 17" stroke="url(#acorn-gold)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M30 18 Q33 15 36 17" stroke="url(#acorn-gold)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
