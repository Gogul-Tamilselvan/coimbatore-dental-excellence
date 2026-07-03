import { CalendarDays, ChevronRight, Phone, Stethoscope, UserRound } from "lucide-react";

export function BookingBar() {
  return (
    <section id="book" className="relative z-10 -mt-8">
      <div className="container-wide">
        <form
          onSubmit={(e) => e.preventDefault()}
          data-reveal
          className="grid gap-4 rounded-[28px] border border-[color:var(--color-border)] bg-white p-6 shadow-[var(--shadow-lift)] md:grid-cols-[1.1fr_1fr_1fr_1fr_auto] md:items-end md:gap-3 md:p-5"
        >
          <Field icon={<Stethoscope className="size-4" />} label="Treatment" placeholder="e.g. Invisalign, Implants, Cleaning" />
          <Field icon={<UserRound className="size-4" />} label="Preferred Doctor" placeholder="Any specialist" />
          <Field icon={<CalendarDays className="size-4" />} label="Preferred Date" placeholder="dd/mm/yyyy" />
          <Field icon={<Phone className="size-4" />} label="Phone" placeholder="+91 00000 00000" />
          <button className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[color:var(--brand-navy-deep)] px-8 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[color:var(--brand-navy)] hover:shadow-[var(--shadow-glow)] md:h-auto md:py-4">
            Book Now
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ icon, label, placeholder }: { icon: React.ReactNode; label: string; placeholder: string }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
        <span className="text-[color:var(--brand-sky)]">{icon}</span>
        {label}
      </span>
      <input
        type="text"
        placeholder={placeholder}
        className="rounded-full border border-transparent bg-[color:var(--brand-mist)] px-4 py-3 text-sm text-[color:var(--brand-navy-deep)] outline-none transition placeholder:text-[color:var(--ink-muted)]/70 focus:border-[color:var(--brand-sky)] focus:bg-white focus:ring-4 focus:ring-[color:var(--brand-sky)]/15"
      />
    </label>
  );
}
