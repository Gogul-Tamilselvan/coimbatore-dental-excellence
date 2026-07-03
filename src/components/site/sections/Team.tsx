import d1 from "@/assets/doctor-1.jpg";
import d2 from "@/assets/doctor-2.jpg";
import d3 from "@/assets/doctor-3.jpg";
import d4 from "@/assets/doctor-4.jpg";
import { Eyebrow } from "../Eyebrow";

const team = [
  { img: d1, name: "Dr. [Name]", role: "Implant Specialist" },
  { img: d2, name: "Dr. [Name]", role: "Orthodontic Specialist" },
  { img: d3, name: "Dr. [Name]", role: "Cosmetic Dentistry" },
  { img: d4, name: "Dr. [Name]", role: "Pediatric Dentistry" },
];

export function Team() {
  return (
    <section id="team" className="py-24 lg:py-32">
      <div className="container-wide">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow align="center">Our Team</Eyebrow>
          <h2 className="mt-6 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.028em]">
            Our Best Dentist Doctors in Coimbatore
          </h2>
          <p className="mt-5 text-[17px] leading-[1.65] text-[color:var(--ink-muted)]">
            Meet the specialists dedicated to your healthy, confident smile.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <article
              key={i}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              className="card-lift group overflow-hidden rounded-[28px] border border-[color:var(--color-border)] bg-white hover:-translate-y-1 hover:border-[color:var(--brand-sky)]/40 hover:shadow-[var(--shadow-glow)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={m.img}
                  alt={`${m.name}, ${m.role}`}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[color:var(--brand-navy-deep)]/40 to-transparent"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold tracking-tight text-[color:var(--brand-navy-deep)]">{m.name}</h3>
                <div className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-sky)]">
                  {m.role}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
