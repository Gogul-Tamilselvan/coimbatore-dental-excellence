import { ArrowRight, ShieldCheck, Sparkles, Star } from "lucide-react";
import heroImg from "@/assets/hero-dentist.jpg";
import { Eyebrow } from "../Eyebrow";
import { SmileArc, SkyGlow } from "../Blobs";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-32 lg:pt-36">
      <SkyGlow className="pointer-events-none absolute -top-40 -left-40 size-[560px] rounded-full opacity-70" />
      <SkyGlow className="pointer-events-none absolute top-40 -right-24 size-[520px] rounded-full opacity-60" />
      <SmileArc className="pointer-events-none absolute inset-x-0 top-0 h-[520px] w-full opacity-70" />

      <div className="container-wide relative grid gap-12 pb-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:pb-24">
        <div data-reveal className="max-w-[640px]">
          <Eyebrow>Dental Clinic in Coimbatore · Est. 30+ Years</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[color:var(--brand-navy-deep)]">
            Three Decades. <br className="hidden sm:block" />
            One Family. Thousands of{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="bg-gradient-to-r from-[color:var(--brand-sky)] to-[color:var(--brand-navy)] bg-clip-text text-transparent">
                confident smiles.
              </span>
              <svg
                aria-hidden
                className="absolute -bottom-3 left-0 w-full"
                viewBox="0 0 400 20"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 8c80 18 316 18 392 0"
                  stroke="var(--brand-sky)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-8 max-w-[560px] text-lg leading-[1.65] text-[color:var(--ink-muted)]">
            Welcome to Coimbatore Dental Foundation — a trusted name with over 30 years of excellence in creating healthy, confident smiles. Generations of experience meet advanced technology, for comprehensive care across every age group, from preventive dentistry and cosmetic makeovers to implants and Invisalign®.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#book"
              className="group inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-navy-deep)] px-8 py-4 text-[15px] font-semibold text-white shadow-[var(--shadow-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[color:var(--brand-navy)]"
            >
              Book an Appointment
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-[color:var(--brand-navy)]/15 bg-white/80 px-8 py-4 text-[15px] font-semibold text-[color:var(--brand-navy-deep)] backdrop-blur transition-all duration-300 hover:border-[color:var(--brand-sky)] hover:bg-white hover:shadow-[var(--shadow-soft)]"
            >
              Meet the Dental Couple
            </a>
          </div>

          <dl className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-[color:var(--color-border)] pt-8">
            <TrustBit icon={<ShieldCheck className="size-4" />} label="30+ Years" sub="Trusted Care" />
            <TrustBit icon={<Star className="size-4 fill-current" />} label="4.9 / 5" sub="Google Rating" />
            <TrustBit icon={<Sparkles className="size-4" />} label="Invisalign®" sub="Top Provider" />
          </dl>
        </div>

        <div data-reveal style={{ ["--reveal-delay" as string]: "150ms" }} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] shadow-[var(--shadow-lift)]">
            <img
              src={heroImg}
              alt="Dentist smiling with a patient at Coimbatore Dental Foundation"
              className="size-full object-cover"
              width={1280}
              height={1600}
              fetchPriority="high"
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: "linear-gradient(180deg, transparent 55%, oklch(0.207 0.056 262 / 0.35) 100%)" }}
            />
          </div>

          <FloatCard
            className="absolute -left-4 top-8 md:-left-8"
            title="Same-Day Implants"
            sub="Digital planning"
          />
          <FloatCard
            className="absolute -right-2 bottom-24 md:-right-6"
            title="Invisalign® Diamond"
            sub="Top provider · Coimbatore"
            accent
          />
          <div className="absolute -bottom-6 left-8 flex items-center gap-3 rounded-full bg-white px-5 py-3 shadow-[var(--shadow-lift)]">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="size-8 rounded-full border-2 border-white"
                  style={{
                    background: `linear-gradient(135deg, oklch(0.807 0.093 236) 0%, oklch(0.702 0.126 240) 100%)`,
                    opacity: 0.7 + i * 0.1,
                  }}
                />
              ))}
            </div>
            <div className="text-xs leading-tight">
              <div className="font-semibold text-[color:var(--brand-navy-deep)]">10,000+ smiles</div>
              <div className="text-[color:var(--ink-muted)]">and counting</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBit({ icon, label, sub }: { icon: React.ReactNode; label: string; sub: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-9 place-items-center rounded-full bg-[color:var(--brand-sky-soft)]/25 text-[color:var(--brand-sky)]">
        {icon}
      </span>
      <div className="leading-tight">
        <div className="text-sm font-semibold text-[color:var(--brand-navy-deep)]">{label}</div>
        <div className="text-xs text-[color:var(--ink-muted)]">{sub}</div>
      </div>
    </div>
  );
}

function FloatCard({
  className,
  title,
  sub,
  accent,
}: {
  className?: string;
  title: string;
  sub: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/70 bg-white/95 p-4 shadow-[var(--shadow-lift)] backdrop-blur ${className ?? ""}`}
    >
      <div className="flex items-center gap-3">
        <span
          className="grid size-10 place-items-center rounded-xl text-white"
          style={{ background: accent ? "var(--gradient-sky)" : "var(--gradient-navy)" }}
        >
          <Sparkles className="size-4" />
        </span>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-[color:var(--brand-navy-deep)]">{title}</div>
          <div className="text-xs text-[color:var(--ink-muted)]">{sub}</div>
        </div>
      </div>
    </div>
  );
}
