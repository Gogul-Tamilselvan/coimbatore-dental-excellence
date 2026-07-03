import { CheckCircle2, ScanLine, Sparkles } from "lucide-react";
import invisalignImg from "@/assets/invisalign.jpg";
import { Eyebrow } from "../Eyebrow";
import { SmileUnderline } from "../SmileUnderline";

const miniStats = [
  { title: "iTero 5D", sub: "Digital Scanning" },
  { title: "In-House", sub: "Aligner Lab" },
  { title: "End-to-End", sub: "Digital Planning" },
];

const benefits = [
  "Invisible clear aligners — barely noticeable in daily life",
  "Customised plans for children, teens and adults",
  "Digital treatment previews before you begin",
  "Faster refinements from our in-house aligner lab",
];

export function Invisalign() {
  return (
    <section id="invisalign" className="relative overflow-hidden py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50% 40% at 80% 40%, oklch(0.807 0.093 236 / 0.22), transparent 60%), radial-gradient(35% 35% at 15% 70%, oklch(0.702 0.126 240 / 0.15), transparent 60%)",
        }}
      />
      <div className="container-wide grid gap-16 lg:grid-cols-[1fr_1.05fr] lg:items-center">
        <div data-reveal className="order-2 lg:order-1">
          <Eyebrow>Advanced Orthodontics</Eyebrow>
          <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.028em]">
            We Are the Top Invisalign® <br className="hidden sm:block" />
            <SmileUnderline>Provider</SmileUnderline> in Coimbatore
          </h2>
          <p className="mt-6 max-w-[560px] text-lg leading-[1.7] text-[color:var(--ink-muted)]">
            We are committed to transforming smiles with advanced Invisalign® treatment. As a trusted destination for clear aligners and modern orthodontic care, we provide personalised solutions for children, teens and adults — using digital treatment planning and cutting-edge technology, from your first consultation to your final aligner.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-[15px] text-[color:var(--brand-navy-deep)]">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[color:var(--brand-sky)]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {miniStats.map((m) => (
              <div
                key={m.title}
                className="rounded-2xl border border-[color:var(--color-border)] bg-white/70 p-4 backdrop-blur"
              >
                <div className="text-lg font-bold tracking-tight text-[color:var(--brand-navy-deep)]">{m.title}</div>
                <div className="text-xs font-medium uppercase tracking-[0.14em] text-[color:var(--ink-muted)]">{m.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal style={{ ["--reveal-delay" as string]: "150ms" }} className="order-1 relative lg:order-2">
          <div
            className="relative overflow-hidden rounded-[36px] shadow-[var(--shadow-lift)]"
            style={{ background: "var(--gradient-sky)" }}
          >
            <img
              src={invisalignImg}
              alt="Transparent Invisalign clear aligner"
              className="aspect-square w-full object-cover mix-blend-luminosity opacity-90"
              width={1200}
              height={1200}
              loading="lazy"
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: "linear-gradient(160deg, oklch(0.702 0.126 240 / 0.35), transparent 55%)" }}
            />
          </div>

          <div className="absolute -left-5 top-10 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 px-4 py-3 shadow-[var(--shadow-lift)] backdrop-blur">
            <span className="grid size-10 place-items-center rounded-xl bg-[color:var(--brand-mist)] text-[color:var(--brand-sky)]">
              <ScanLine className="size-5" />
            </span>
            <div className="text-xs leading-tight">
              <div className="font-semibold text-[color:var(--brand-navy-deep)]">3D Digital Scan</div>
              <div className="text-[color:var(--ink-muted)]">iTero 5D preview</div>
            </div>
          </div>

          <div className="absolute -right-4 bottom-8 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 px-4 py-3 shadow-[var(--shadow-lift)] backdrop-blur">
            <span className="grid size-10 place-items-center rounded-xl text-white" style={{ background: "var(--gradient-navy)" }}>
              <Sparkles className="size-5" />
            </span>
            <div className="text-xs leading-tight">
              <div className="font-semibold text-[color:var(--brand-navy-deep)]">Diamond Provider</div>
              <div className="text-[color:var(--ink-muted)]">Top ranked in Coimbatore</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
