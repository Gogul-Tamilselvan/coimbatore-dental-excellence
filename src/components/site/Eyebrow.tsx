import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className, align = "left" }: { children: ReactNode; className?: string; align?: "left" | "center" }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--brand-sky)]",
        align === "center" && "justify-center",
        className,
      )}
    >
      <span className="h-px w-6 bg-[color:var(--brand-sky)]" />
      {children}
    </div>
  );
}
