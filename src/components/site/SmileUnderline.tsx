import type { ReactNode } from "react";

/** Wrap a word with a hand-drawn sky-blue smile underline. */
export function SmileUnderline({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap pb-3">
      {children}
      <svg
        aria-hidden
        className="absolute inset-x-0 -bottom-1 w-full"
        viewBox="0 0 200 14"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M2 4c40 12 158 12 196 0"
          stroke="var(--brand-sky)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
