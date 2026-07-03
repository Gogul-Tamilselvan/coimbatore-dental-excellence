import { useCounter } from "@/hooks/use-counter";

const stats = [
  { value: 30, suffix: "+", label: "Years of Clinical Excellence" },
  { value: 10000, suffix: "+", label: "Confident Smiles Created", format: (n: number) => (n >= 1000 ? `${Math.round(n / 1000)}k` : `${n}`) },
  { text: "In-House", label: "Clear Aligner Lab" },
  { text: "Same-Day", label: "Dental Implants" },
] as const;

export function Stats() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container-wide">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatCard key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard(props: {
  value?: number;
  text?: string;
  suffix?: string;
  label: string;
  format?: (n: number) => string;
}) {
  return (
    <div
      data-reveal
      className="card-lift group relative overflow-hidden rounded-[28px] border border-[color:var(--color-border)] bg-white p-8 hover:-translate-y-1 hover:border-[color:var(--brand-sky)]/40 hover:shadow-[var(--shadow-glow)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "var(--gradient-glow)" }}
      />
      <div className="relative">
        {props.value !== undefined ? (
          <CountValue value={props.value} suffix={props.suffix} format={props.format} />
        ) : (
          <div className="text-[clamp(2.25rem,4vw,3rem)] font-bold tracking-[-0.03em] text-[color:var(--brand-navy-deep)]">
            {props.text}
          </div>
        )}
        <div className="mt-3 text-sm font-medium text-[color:var(--ink-muted)]">{props.label}</div>
      </div>
    </div>
  );
}

function CountValue({ value, suffix, format }: { value: number; suffix?: string; format?: (n: number) => string }) {
  const { ref, value: v } = useCounter(value);
  const display = format ? format(v) : v.toLocaleString();
  return (
    <div className="text-[clamp(2.25rem,4vw,3rem)] font-bold tracking-[-0.03em] text-[color:var(--brand-navy-deep)]">
      <span ref={ref}>{display}</span>
      {suffix}
    </div>
  );
}
