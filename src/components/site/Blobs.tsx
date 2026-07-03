/** Decorative background — soft sky orb glow. */
export function SkyGlow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={className}
      style={{
        background: "var(--gradient-glow)",
        filter: "blur(40px)",
      }}
    />
  );
}

/** Wide curved smile line that bleeds across a section. */
export function SmileArc({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 400"
      className={className}
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d="M0 260 C 280 380, 620 380, 780 260 S 1220 120, 1440 260"
        stroke="var(--brand-sky-soft)"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <path
        d="M0 300 C 280 420, 620 420, 780 300 S 1220 160, 1440 300"
        stroke="var(--brand-sky)"
        strokeOpacity="0.15"
        strokeWidth="2"
      />
    </svg>
  );
}

export function ToothMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none">
      <path
        d="M12 3c-3 0-5 2-5 5 0 2 1 3 1 5 0 3 1 6 2 7 1 1 2 1 2 1s1 0 2-1c1-1 2-4 2-7 0-2 1-3 1-5 0-3-2-5-5-5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
