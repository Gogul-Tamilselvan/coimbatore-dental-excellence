import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/cdf-logo.png.asset.json";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#invisalign", label: "Treatments" },
  { href: "#tourism", label: "Dental Tourism" },
  { href: "#team", label: "Our Team" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/85 backdrop-blur-xl shadow-[0_1px_0_var(--color-border)]"
          : "bg-transparent",
      )}
    >
      <div className="container-wide flex h-20 items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-3">
          <img
            src={logo.url}
            alt="Coimbatore Dental Foundation logo"
            className="h-11 w-auto"
            width={112}
            height={44}
          />
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="text-[15px] font-semibold text-[color:var(--brand-navy-deep)] tracking-tight">
              Coimbatore Dental
            </span>
            <span className="text-[12px] font-medium uppercase tracking-[0.24em] text-[color:var(--brand-sky)]">
              Foundation
            </span>
          </span>
        </a>

        <nav className="hidden xl:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative rounded-full px-3.5 py-2 text-[14px] font-medium text-[color:var(--brand-navy-deep)]/80 transition-colors hover:text-[color:var(--brand-navy)]"
            >
              {l.label}
              <span className="pointer-events-none absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-[color:var(--brand-sky)] transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:+910000000000"
            className="hidden lg:flex flex-col text-right leading-tight"
          >
            <span className="text-[11px] uppercase tracking-[0.2em] text-[color:var(--ink-muted)]">
              Call for appointment
            </span>
            <span className="text-[15px] font-semibold text-[color:var(--brand-navy-deep)]">
              +91 00000 00000
            </span>
          </a>
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-navy-deep)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[color:var(--brand-navy)] hover:shadow-[var(--shadow-glow)]"
          >
            <Phone className="size-4" strokeWidth={2.4} />
            Book a Visit
          </a>
        </div>

        <button
          type="button"
          className="xl:hidden inline-flex items-center justify-center rounded-full border border-[color:var(--color-border)] bg-white/80 p-2.5 text-[color:var(--brand-navy)]"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile sheet */}
      <div
        className={cn(
          "xl:hidden fixed inset-x-0 top-20 z-40 origin-top transform bg-white/95 backdrop-blur-xl shadow-[var(--shadow-lift)] transition-all duration-500 ease-out",
          open
            ? "pointer-events-auto opacity-100 translate-y-0"
            : "pointer-events-none opacity-0 -translate-y-4",
        )}
      >
        <nav className="container-wide flex flex-col gap-1 py-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-base font-medium text-[color:var(--brand-navy-deep)] hover:bg-[color:var(--brand-mist)]"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--brand-navy-deep)] px-6 py-3.5 text-sm font-semibold text-white"
          >
            <Phone className="size-4" /> Book a Visit
          </a>
        </nav>
      </div>
    </header>
  );
}
