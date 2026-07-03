import { Quote, Star } from "lucide-react";
import { Eyebrow } from "../Eyebrow";

const items = [
  {
    quote:
      "Add a real patient testimonial here — a short story about their treatment and results.",
    name: "Patient Name",
    treatment: "Invisalign · Coimbatore",
  },
  {
    quote:
      "Add a real patient testimonial here — a short story about their treatment and results.",
    name: "Patient Name",
    treatment: "Dental Implants · Coimbatore",
  },
  {
    quote:
      "Add a real patient testimonial here — a short story about their treatment and results.",
    name: "Patient Name",
    treatment: "Smile Makeover · Coimbatore",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(60% 40% at 50% 20%, oklch(0.807 0.093 236 / 0.14), transparent 60%)" }}
      />
      <div className="container-wide">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow align="center">Testimonials</Eyebrow>
          <h2 className="mt-6 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.028em]">
            What Our Patients Say
          </h2>
          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-[color:var(--color-border)] bg-white/80 px-5 py-2 text-sm backdrop-blur">
            <div className="flex text-[color:var(--brand-sky)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <span className="font-semibold text-[color:var(--brand-navy-deep)]">4.9 / 5</span>
            <span className="text-[color:var(--ink-muted)]">on Google Reviews</span>
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {items.map((it, i) => (
            <figure
              key={i}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
              className="card-lift group relative overflow-hidden rounded-[28px] border border-[color:var(--color-border)] bg-white p-8 hover:-translate-y-1 hover:border-[color:var(--brand-sky)]/40 hover:shadow-[var(--shadow-glow)]"
            >
              <Quote
                aria-hidden
                className="absolute -right-2 -top-4 size-24 text-[color:var(--brand-sky-soft)]/25"
              />
              <div className="flex text-[color:var(--brand-sky)]">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="relative mt-6 text-[17px] leading-[1.65] text-[color:var(--brand-navy-deep)]">
                “{it.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-[color:var(--color-border)] pt-6">
                <div
                  className="grid size-11 place-items-center rounded-full text-white text-sm font-semibold"
                  style={{ background: "var(--gradient-navy)" }}
                >
                  {it.name[0]}
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-semibold text-[color:var(--brand-navy-deep)]">{it.name}</div>
                  <div className="text-xs text-[color:var(--ink-muted)]">{it.treatment}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
