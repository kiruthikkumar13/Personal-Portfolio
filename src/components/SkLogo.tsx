interface SkLogoProps {
  size?: number;
  variant?: 'badge' | 'mark';
  className?: string;
}

/**
 * Custom geometric SK monogram combining interlocking angular S and K
 * glyphs on a balanced square grid. Adapts cleanly across dark and light modes.
 */
export function SkLogo({ size = 36, variant = 'badge', className = '' }: SkLogoProps) {
  if (variant === 'mark') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="SK monogram"
        className={className}
      >
        {/* Architectural S */}
        <path
          d="M29 19H18.5C15.5 19 13.5 21 13.5 24C13.5 27 15.5 29 18.5 29H24C27 29 29 31 29 34C29 37 27 39 24 39H13"
          stroke="var(--text-primary)"
          strokeWidth="4.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Interlocking K */}
        <path
          d="M37 19V45"
          stroke="var(--accent-blue)"
          strokeWidth="4.6"
          strokeLinecap="square"
        />
        <path
          d="M50.5 19L37.5 32L50.5 45"
          stroke="var(--accent-blue)"
          strokeWidth="4.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="SK monogram"
      className={className}
    >
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14"
        fill="var(--bg-card)"
        stroke="var(--border-strong)"
        strokeWidth="2"
      />
      {/* Subtle inner framing corner */}
      <path
        d="M14 11H50"
        stroke="var(--accent-blue)"
        strokeOpacity="0.32"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Architectural S */}
      <path
        d="M29.5 19H19C16 19 14 21 14 24C14 27 16 29 19 29H24.2C27.2 29 29.2 31 29.2 34C29.2 37 27.2 39 24.2 39H13.5"
        stroke="var(--text-primary)"
        strokeWidth="4.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Precision geometric K */}
      <path
        d="M37 19V45"
        stroke="var(--accent-blue)"
        strokeWidth="4.5"
        strokeLinecap="square"
      />
      <path
        d="M50.5 19L37.5 32L50.5 45"
        stroke="var(--accent-blue)"
        strokeWidth="4.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Shared baseline accent dot node */}
      <rect x="29.8" y="42.5" width="4" height="4" rx="1" fill="var(--accent-purple)" />
    </svg>
  );
}
