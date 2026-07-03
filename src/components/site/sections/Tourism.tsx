import { Compass, Plane, Sparkles, Stethoscope } from "lucide-react";
import { Eyebrow } from "../Eyebrow";
import { SmileUnderline } from "../SmileUnderline";

const countries = [
  { flag: "🇮🇳", name: "India" },
  { flag: "🇦🇪", name: "UAE" },
  { flag: "🇬🇧", name: "UK" },
  { flag: "🇺🇸", name: "USA" },
  { flag: "🇸🇬", name: "Singapore" },
  { flag: "🇲🇾", name: "Malaysia" },
];

const steps = [
  { icon: <Compass className="size-5" />, title: "01 · Online Consult", copy: "Share your case with our specialists from anywhere in the world." },
  { icon: <Stethoscope className="size-5" />, title: "02 · Treatment Plan", copy: "Personalised plan with timelines, options and an all-inclusive quote." },
  { icon: <Plane className="size-5" />, title: "03 · Fly to Coimbatore", copy: "We help with airport pickup, stay recommendations and scheduling." },
  { icon: <Sparkles className="size-5" />, title: "04 · Smile Journey", copy: "End-to-end treatment and follow-up care until your smile is complete." },
];

export function Tourism() {
  return (
    <section id="tourism" className="py-24 lg:py-32">
      <div className="container-wide grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div data-reveal className="relative overflow-hidden rounded-[36px] border border-[color:var(--color-border)] bg-white p-8 shadow-[var(--shadow-soft)]">
          <WorldMap />
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {countries.map((c) => (
              <div key={c.name} className="rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--brand-mist)] px-3 py-3 text-sm">
                <div className="text-lg">{c.flag}</div>
                <div className="mt-1 font-semibold text-[color:var(--brand-navy-deep)]">{c.name}</div>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
          <Eyebrow>Dental Tourism</Eyebrow>
          <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.028em]">
            A Trusted Destination for Patients{" "}
            <SmileUnderline>Near & Far</SmileUnderline>
          </h2>
          <p className="mt-6 max-w-[560px] text-lg leading-[1.7] text-[color:var(--ink-muted)]">
            Patients travel to Coimbatore from across India and abroad to visit our clinic — drawn by our reputation for quality, technology and personalised care. We welcome local, national and international patients with tailored treatment planning from consultation to completion.
          </p>

          <ol className="mt-10 space-y-3">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="card-lift flex items-start gap-4 rounded-2xl border border-[color:var(--color-border)] bg-white p-5 hover:-translate-y-0.5 hover:border-[color:var(--brand-sky)]/40 hover:shadow-[var(--shadow-soft)]"
                style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[color:var(--brand-mist)] text-[color:var(--brand-sky)]">
                  {s.icon}
                </span>
                <div>
                  <div className="text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--brand-navy-deep)]">
                    {s.title}
                  </div>
                  <div className="mt-1 text-sm text-[color:var(--ink-muted)]">{s.copy}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function WorldMap() {
  return (
    <svg viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <path
        d="M40 90c10-20 40-30 60-20s30 10 50 0 40-20 60-10 30 30 50 20 40-30 70-20c20 8 30 30 20 50-8 16-30 20-50 30-24 12-30 34-56 40-22 5-40-6-62-2-24 4-36 24-60 20-22-4-30-24-48-30-20-7-32-24-30-46 2-14 8-24 -4-32Z"
        fill="var(--brand-mist)"
        stroke="var(--color-border)"
      />
      <g fill="var(--brand-sky)">
        <circle cx="120" cy="70" r="5" />
        <circle cx="210" cy="55" r="5" />
        <circle cx="300" cy="80" r="5" />
        <circle cx="70" cy="140" r="5" />
        <circle cx="350" cy="150" r="5" />
      </g>
      <circle cx="240" cy="180" r="8" fill="var(--brand-navy-deep)" />
      <circle cx="240" cy="180" r="14" stroke="var(--brand-sky)" strokeOpacity="0.4" />
      <g stroke="var(--brand-navy)" strokeWidth="1.2" strokeDasharray="3 4" strokeOpacity="0.5">
        <path d="M120 70 240 180" />
        <path d="M210 55 240 180" />
        <path d="M300 80 240 180" />
        <path d="M70 140 240 180" />
        <path d="M350 150 240 180" />
      </g>
      <text
        x="240"
        y="208"
        textAnchor="middle"
        fontFamily="Inter"
        fontSize="10"
        fontWeight="700"
        letterSpacing="0.2em"
        fill="var(--brand-navy-deep)"
      >
        COIMBATORE
      </text>
    </svg>
  );
}
