import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SmileArc } from "../Blobs";

export function CtaBand() {
  return (
    <section className="pb-24 lg:pb-32">
      <div className="container-wide">
        <div
          data-reveal
          className="relative overflow-hidden rounded-[40px] px-8 py-16 text-center text-white md:px-16 md:py-24"
          style={{ background: "var(--gradient-navy)" }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/2 size-[560px] -translate-x-1/2 rounded-full"
            style={{ background: "var(--gradient-glow)", filter: "blur(20px)", opacity: 0.7 }}
          />
          <SmileArc className="pointer-events-none absolute inset-x-0 bottom-0 h-52 w-full opacity-40" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--brand-sky-soft)] backdrop-blur">
              Your Smile Journey Starts Here
            </div>
            <h2 className="mx-auto mt-6 max-w-3xl text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white">
              Ready to start your smile transformation?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[17px] leading-[1.65] text-white/70">
              Book your consultation today — our specialists will guide you through every step of your treatment.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#book"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[color:var(--brand-navy-deep)] transition hover:-translate-y-0.5 hover:bg-[color:var(--brand-sky-soft)]"
              >
                Book an Appointment
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="tel:+910000000000"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                <Phone className="size-4" /> Call the Clinic
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-sky)] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[color:var(--brand-sky-soft)] hover:text-[color:var(--brand-navy-deep)]"
              >
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
