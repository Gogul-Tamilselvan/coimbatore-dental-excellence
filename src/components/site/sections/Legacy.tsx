import aboutImg from "@/assets/about-couple.jpg";
import { Eyebrow } from "../Eyebrow";
import { SmileUnderline } from "../SmileUnderline";
import { ToothMark } from "../Blobs";

export function Legacy() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(60% 45% at 20% 30%, oklch(0.807 0.093 236 / 0.15), transparent 60%)" }}
      />
      <div className="container-wide grid gap-16 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div data-reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] shadow-[var(--shadow-lift)]">
            <img
              src={aboutImg}
              alt="The Dental Couple — husband and wife dentists at Coimbatore Dental Foundation"
              className="size-full object-cover"
              width={1200}
              height={1408}
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 max-w-[260px] rounded-3xl bg-white p-6 shadow-[var(--shadow-lift)] md:-right-6">
            <div className="text-4xl font-bold tracking-[-0.03em] text-[color:var(--brand-navy-deep)]">30+</div>
            <div className="mt-1 text-sm font-medium text-[color:var(--ink-muted)]">Years Together in Care</div>
          </div>
          <div
            aria-hidden
            className="absolute -left-4 top-1/3 hidden size-24 rotate-[-8deg] rounded-2xl bg-white p-4 shadow-[var(--shadow-lift)] lg:block"
          >
            <div className="grid size-full place-items-center rounded-xl bg-[color:var(--brand-mist)] text-[color:var(--brand-sky)]">
              <ToothMark className="size-10" />
            </div>
          </div>
        </div>

        <div data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
          <Eyebrow>Our Story</Eyebrow>
          <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.028em]">
            The Dental Couple Carrying Forward a{" "}
            <SmileUnderline>Legacy</SmileUnderline>
          </h2>
          <p className="mt-6 text-lg leading-[1.7] text-[color:var(--ink-muted)]">
            Built on more than three decades of trusted dental excellence, Coimbatore Dental Foundation continues its legacy through a dedicated husband-and-wife dental team. We combine advanced clinical expertise, modern technology and compassionate care to deliver exceptional treatments for patients of all ages — with one mission: a healthy smile that lasts a lifetime.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <DoctorCard
              name="Dr. [Husband's Name]"
              role="Dental Implant Specialist"
              copy="Specialises in advanced implantology, full-mouth rehabilitation and permanent tooth replacement — restoring smiles with precision, function and aesthetics."
            />
            <DoctorCard
              name="Dr. [Wife's Name]"
              role="Invisalign® & Orthodontic Specialist"
              copy="An expert in clear aligners and comprehensive orthodontic care, creating beautifully aligned smiles for children, teens and adults through personalised plans."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function DoctorCard({ name, role, copy }: { name: string; role: string; copy: string }) {
  return (
    <div className="card-lift group rounded-[24px] border border-[color:var(--color-border)] bg-white p-6 hover:-translate-y-1 hover:border-[color:var(--brand-sky)]/50 hover:shadow-[var(--shadow-glow)]">
      <div className="grid size-11 place-items-center rounded-2xl bg-[color:var(--brand-mist)] text-[color:var(--brand-sky)]">
        <ToothMark className="size-5" />
      </div>
      <h3 className="mt-5 text-lg font-semibold tracking-tight text-[color:var(--brand-navy-deep)]">{name}</h3>
      <div className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--brand-sky)]">{role}</div>
      <p className="mt-3 text-sm leading-[1.65] text-[color:var(--ink-muted)]">{copy}</p>
    </div>
  );
}
