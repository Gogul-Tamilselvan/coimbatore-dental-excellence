import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Eyebrow } from "../Eyebrow";

const faqs = [
  {
    q: "Which is the best Dental Clinic in Coimbatore?",
    a: "Coimbatore Dental Foundation is trusted by families for over 30 years, offering comprehensive dental care, Invisalign®, dental implants, cosmetic dentistry and advanced digital dentistry under one roof.",
  },
  {
    q: "What dental treatments do you provide?",
    a: "We provide dental implants, Invisalign®, orthodontics, cosmetic dentistry, smile makeovers, root canal treatment, crowns, bridges, veneers, pediatric dentistry, preventive care and general dental treatments.",
  },
  {
    q: "Do you offer Invisalign® treatment in Coimbatore?",
    a: "Yes. We provide customised Invisalign® treatment for children, teenagers and adults using advanced digital treatment planning for accurate and comfortable teeth alignment.",
  },
  {
    q: "Can I get same-day dental implants?",
    a: "Yes. Eligible patients can receive same-day dental implants with fixed teeth after a detailed clinical evaluation by our implant specialists.",
  },
  {
    q: "Why choose Coimbatore Dental Foundation?",
    a: "We combine over 30 years of experience, advanced digital dentistry, an in-house clear aligner lab, experienced specialists and personalised treatment plans to provide high-quality dental care.",
  },
  {
    q: "Do you treat international and out-of-town patients?",
    a: "Yes. We welcome patients from across India and abroad, offering personalised treatment planning and comprehensive dental care for local, national and international patients.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-24 lg:py-32">
      <div className="container-wide grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal>
          <Eyebrow>FAQs</Eyebrow>
          <h2 className="mt-6 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.028em]">
            Frequently Asked Questions
          </h2>
          <p className="mt-5 max-w-md text-[17px] leading-[1.65] text-[color:var(--ink-muted)]">
            Everything you need to know about our clinic, our team and your smile journey.
          </p>
          <a
            href="#book"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-[color:var(--brand-navy)]/15 bg-white px-6 py-3 text-sm font-semibold text-[color:var(--brand-navy-deep)] transition hover:border-[color:var(--brand-sky)] hover:shadow-[var(--shadow-soft)]"
          >
            Still have questions? Book a visit →
          </a>
        </div>

        <div data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
          <Accordion type="single" collapsible defaultValue="q-0" className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`q-${i}`}
                className="overflow-hidden rounded-2xl border border-[color:var(--color-border)] bg-white px-6 shadow-[var(--shadow-soft)] data-[state=open]:border-[color:var(--brand-sky)]/40"
              >
                <AccordionTrigger className="text-left text-[17px] font-semibold text-[color:var(--brand-navy-deep)] hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-[1.7] text-[color:var(--ink-muted)]">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
