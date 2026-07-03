import { Award, CircleDot, FlaskConical, HeartPulse, Layers, Sparkles } from "lucide-react";
import { Eyebrow } from "../Eyebrow";
import { SkyGlow } from "../Blobs";

const items = [
  {
    icon: <FlaskConical className="size-5" />,
    title: "In-House Clear Aligner Lab",
    copy: "We design and manufacture our clear aligners in-house — for faster treatment, better quality control and quicker adjustments whenever required.",
  },
  {
    icon: <Sparkles className="size-5" />,
    title: "Same-Day Dental Implants",
    copy: "Eligible patients can receive implants and fixed teeth the same day, thanks to advanced digital planning and experienced implant specialists.",
  },
  {
    icon: <CircleDot className="size-5" />,
    title: "Top Invisalign® Provider in Coimbatore",
    copy: "Advanced Invisalign® treatment with personalised digital planning to help patients achieve healthier, straighter smiles.",
  },
  {
    icon: <Layers className="size-5" />,
    title: "Advanced Digital Dentistry",
    copy: "Modern technology, including the iTero 5D digital scanner, for accurate diagnosis, precise planning and greater patient comfort.",
  },
  {
    icon: <Award className="size-5" />,
    title: "30+ Years of Clinical Excellence",
    copy: "Three decades of trust from families across Coimbatore, backed by thousands of successful smile transformations.",
  },
  {
    icon: <HeartPulse className="size-5" />,
    title: "Comprehensive Family Dentistry",
    copy: "From pediatric dentistry to seniors' care — personalised treatment plans for patients of every age, under one roof.",
  },
];

export function Why() {
  return (
    <section
      className="relative overflow-hidden py-28 text-white lg:py-36"
      style={{ background: "var(--gradient-navy)" }}
    >
      <SkyGlow className="pointer-events-none absolute -top-40 left-10 size-[520px] rounded-full opacity-50" />
      <SkyGlow className="pointer-events-none absolute -bottom-40 right-0 size-[520px] rounded-full opacity-40" />

      <div className="container-wide relative">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow align="center">Why Choose Us</Eyebrow>
          <h2 className="mt-6 text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.028em] text-white">
            Why Choose Coimbatore Dental Foundation
          </h2>
          <p className="mt-5 text-[17px] leading-[1.65] text-white/70">
            A trusted Dental Clinic in Coimbatore — here&apos;s what sets us apart.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <article
              key={it.title}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}
              className="card-lift group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur transition hover:-translate-y-1 hover:border-[color:var(--brand-sky)]/50 hover:bg-white/[0.07]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-70"
                style={{ background: "var(--gradient-glow)" }}
              />
              <div className="relative">
                <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-[color:var(--brand-sky-soft)]">
                  {it.icon}
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-white">{it.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-white/70">{it.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
