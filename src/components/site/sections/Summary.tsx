import { Eyebrow } from "../Eyebrow";

export function Summary() {
  return (
    <section className="py-24 lg:py-28">
      <div className="container-wide">
        <div
          data-reveal
          className="relative mx-auto max-w-4xl overflow-hidden rounded-[36px] border border-[color:var(--color-border)] bg-white p-10 text-center shadow-[var(--shadow-soft)] md:p-16"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 size-[420px] -translate-x-1/2 rounded-full"
            style={{ background: "var(--gradient-glow)", filter: "blur(30px)", opacity: 0.55 }}
          />
          <div className="relative">
            <Eyebrow align="center">About Us</Eyebrow>
            <h2 className="mt-6 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.028em]">
              We Are the Best Dentist in Coimbatore
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-[1.7] text-[color:var(--ink-muted)]">
              At Coimbatore Dental Foundation, we are proud to be a trusted Dental Clinic in Coimbatore, providing exceptional dental care for over 30 years. From routine check-ups and preventive dentistry to Invisalign®, dental implants, smile makeovers and advanced digital dentistry, we offer comprehensive treatments for patients of all ages — backed by experienced specialists, modern technology and a patient-first approach.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
