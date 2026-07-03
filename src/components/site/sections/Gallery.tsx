import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import heroImg from "@/assets/hero-dentist.jpg";
import { Eyebrow } from "../Eyebrow";

const tiles = [
  { src: g1, alt: "Modern dental treatment room with sky-blue accents", tall: true, label: "Clinic" },
  { src: g2, alt: "iTero 5D digital dental scanner", tall: false, label: "Technology" },
  { src: g3, alt: "Radiant smile after cosmetic dentistry", tall: false, label: "Smile Transformations" },
  { src: heroImg, alt: "Dentist smiling with patient", tall: true, label: "Care" },
  { src: g5, alt: "Modern dental clinic waiting lounge", tall: false, label: "Waiting Lounge" },
  { src: g4, alt: "Happy Indian family at the dental clinic", tall: false, label: "Family Dentistry" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 lg:py-32">
      <div className="container-wide">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow align="center">Gallery</Eyebrow>
          <h2 className="mt-6 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.028em]">
            Inside Coimbatore Dental Foundation
          </h2>
          <p className="mt-5 text-[17px] leading-[1.65] text-[color:var(--ink-muted)]">
            A glimpse of our clinic, our team and the moments behind every confident smile.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 lg:auto-rows-[280px]">
          {tiles.map((t, i) => (
            <figure
              key={i}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}
              className={`group relative overflow-hidden rounded-[28px] ${
                t.tall ? "lg:row-span-2" : ""
              }`}
            >
              <img
                src={t.src}
                alt={t.alt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--brand-navy-deep)]/70 via-transparent to-transparent"
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-5 text-white">
                <span className="text-xs font-semibold uppercase tracking-[0.24em]">{t.label}</span>
                <span className="grid size-9 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-white/25">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
