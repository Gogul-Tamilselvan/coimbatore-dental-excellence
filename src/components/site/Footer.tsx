import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import logo from "@/assets/cdf-logo.png.asset.json";

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden text-white"
      style={{ background: "var(--gradient-navy)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] size-[420px] rounded-full"
        style={{ background: "var(--gradient-glow)", filter: "blur(20px)", opacity: 0.4 }}
      />
      <div className="container-wide relative grid gap-14 py-24 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid size-14 place-items-center rounded-2xl bg-white/10 backdrop-blur">
              <img src={logo.url} alt="Coimbatore Dental Foundation logo" className="h-10 w-auto" width={72} height={40} />
            </div>
            <span className="text-lg font-semibold tracking-tight">Coimbatore Dental Foundation</span>
          </div>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/70">
            Three decades of trusted dental excellence in Coimbatore — creating healthy, confident smiles for every generation.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex max-w-md items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5 backdrop-blur"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none"
              aria-label="Newsletter email"
            />
            <button className="inline-flex items-center rounded-full bg-[color:var(--brand-sky)] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[color:var(--brand-sky-soft)] hover:text-[color:var(--brand-navy-deep)]">
              Subscribe
            </button>
          </form>
          <div className="mt-8 flex gap-3">
            {[Facebook, Instagram, MessageCircle].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social"
                className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:border-[color:var(--brand-sky)] hover:text-white"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <FootCol title="Company">
          <FootLink href="#about">About Us</FootLink>
          <FootLink href="#invisalign">Treatments</FootLink>
          <FootLink href="#tourism">Dental Tourism</FootLink>
          <FootLink href="#">Blog</FootLink>
        </FootCol>

        <FootCol title="Resources">
          <FootLink href="#team">Our Team</FootLink>
          <FootLink href="#gallery">Gallery</FootLink>
          <FootLink href="#testimonials">Testimonials</FootLink>
          <FootLink href="#faq">FAQs</FootLink>
        </FootCol>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--brand-sky-soft)]">Contact</h4>
          <ul className="mt-6 space-y-4 text-[15px] text-white/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[color:var(--brand-sky)]" />
              <span>[Clinic Address], Coimbatore, Tamil Nadu</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-[color:var(--brand-sky)]" />
              <span>+91 00000 00000</span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-[color:var(--brand-sky)]" />
              <span>info@coimbatoredentalfoundation.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 md:flex-row">
          <span>© 2026 Coimbatore Dental Foundation. All Rights Reserved.</span>
          <span>Privacy Policy · Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}

function FootCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--brand-sky-soft)]">{title}</h4>
      <ul className="mt-6 space-y-3.5 text-[15px]">{children}</ul>
    </div>
  );
}

function FootLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a href={href} className="text-white/75 transition hover:text-white">
        {children}
      </a>
    </li>
  );
}
