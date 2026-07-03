
# Coimbatore Dental Foundation — Premium Redesign

Rebuild the site from scratch on TanStack Start using the uploaded HTML as the single source of content. Enterprise-grade dental brand feel (Invisalign / Straumann / Apple / Mayo), logo-derived navy + sky-blue palette, 1320px max width, 120px section rhythm, 28px radii.

## Typography (professional, no stylized serifs)

- **Headings:** Inter Display / Inter (weights 600–800), tight tracking (-0.02em), large sizes.
- **Body:** Inter (400/500/600).
- Clean, medical-grade sans-serif throughout — same family as Mayo Clinic / Invisalign feel.
- Loaded via `<link>` tags in `src/routes/__root.tsx` head (Google Fonts preconnect + stylesheet). Registered in `@theme` as `--font-sans` and `--font-display`.

## 1. Foundation

- **Design tokens** in `src/styles.css` (oklch equivalents of the spec):
  - `--primary #13284B`, `--secondary #4AA9E3`, `--accent #72C7F5`, `--dark #0D1D36`,
    `--background #F8FBFE`, `--border #E6EDF5`, `--text #1B2430`, `--muted #64748B`.
  - Radii: card `1.5rem`, pill button `9999px`.
  - Gradients: `--gradient-sky`, `--gradient-navy`, `--gradient-glow`; shadows: `--shadow-soft`, `--shadow-lift`, `--shadow-glow`.
- **Global**: smooth scroll, selection color, focus rings using `--accent`, `prefers-reduced-motion` respected.
- **Logo**: uploaded `image-2.png` saved as a Lovable asset (`src/assets/cdf-logo.png.asset.json`) and used in header + footer.

## 2. Routing

Multi-page for SEO (each with unique `head()`):

```
/                → Home
/about           → About + timeline + values + stats
/treatments      → All services grid + detail
/doctors         → Doctor profiles
/dental-tourism  → Full tourism experience
/gallery         → Masonry gallery + lightbox
/testimonials    → Full testimonial wall + Google rating
/faq             → Accordion
/contact         → Booking form + map + hours
```

Root layout renders sticky Header + Footer around `<Outlet />`. `__root.tsx` keeps notFound/error boundaries.

## 3. Shared shell components (`src/components/site/`)

- `Header.tsx` — transparent + blur on top, solid white after scroll. Logo left, centered nav, "Book Appointment" pill CTA right, animated blue underline on hover. Mobile: slide-in sheet.
- `Footer.tsx` — dark navy, 4 columns (Brand + newsletter, Quick Links, Treatments, Contact + map), social icons, copyright.
- `SectionHeading`, `Eyebrow`, `PillButton`, `GlassCard`, `Stat` (animated counter), `BlobBackdrop` (SVG curved shapes / smile arcs / tooth silhouettes).

## 4. Home sections (all content lifted verbatim from uploaded HTML)

1. **Hero** — 100vh split. Left: eyebrow, large H1, description, primary "Book Appointment" + ghost "View Treatments", trust chips. Right: dentist-with-patient photo in 28px rounded frame, floating "Same-Day Implants" + "Invisalign Diamond" cards, soft sky blobs, curved SVG smile arc backdrop.
2. **Floating appointment card** — overlaps hero bottom: Treatment, Doctor, Date, Phone + CTA.
3. **Trust strip** — small logos row.
4. **About teaser** — asymmetric: founder-couple portrait + floating "30+ Years" badge; right: heading, story, "Read our story →".
5. **Statistics band** — 4 cards with animated counters (30+, 10,000+, 98%, Same Day).
6. **Services grid** — 6 cards, outline icon in tinted circle, hover lift + soft blue glow.
7. **Why Choose Us** — dark navy background with sky glow blobs, 6 glass cards.
8. **Invisalign feature** — split: aligner + digital-scan illustrations, before/after smile pair, benefits list, floating info chips.
9. **Dental Tourism teaser** — world-map SVG, country chips, 4-step timeline (Consult → Plan → Travel → Treat), CTA.
10. **Gallery preview** — 6-tile masonry, hover zoom, "View full gallery →".
11. **Doctors** — premium profile cards.
12. **Testimonials** — luxury carousel of glass cards with large quote mark, 5 stars, patient photo, Google rating.
13. **FAQ** — modern accordion (Radix), sky chevron, white cards on tinted background.
14. **Final CTA** — full-bleed navy → sky gradient with curved smile shapes, huge headline, three buttons: Book Appointment / Call Now / WhatsApp.

Interior routes reuse the same section components with expanded content from the uploaded HTML (nothing dropped).

## 5. Motion

CSS-first, lightweight:
- Fade/slide-up on scroll via `useReveal` IntersectionObserver hook.
- Card hover: `translateY(-4px)` + shadow + accent glow.
- Button ripple + `:active` scale.
- Number counters for stats.
- Marquee for trust logos.
- Subtle parallax on hero blobs (scrollY, rAF-throttled).
- Respect `prefers-reduced-motion`.

## 6. Imagery (generated + saved to `src/assets/`)

- Hero: dentist smiling with patient in modern clinic.
- About: founder dental couple portrait.
- Doctors: 4 professional portraits.
- Invisalign: clear aligner product still + digital intraoral scan render.
- Tourism: elegant traveler + Coimbatore skyline vignette.
- Gallery: 6 clinic/tech/smile images.
- Abstract SVG blobs, smile arcs, tooth silhouettes authored inline.

## 7. Content fidelity & SEO

- Every heading, paragraph, service, doctor, testimonial, FAQ item, contact detail from `user-uploads://index_2_1_CDF.html` ported verbatim.
- Semantic `<header> <main> <section aria-labelledby> <article> <footer>`, single H1 per route, H2/H3 hierarchy preserved.
- Per-route `head()` with unique title (<60), description (<160), og:*, twitter:card, canonical relative path; og:image on leaf routes.
- Alt text on every image, lazy loading, WCAG AA contrast verified.

## 8. Responsive

- Breakpoints: 640 / 768 / 1024 / 1280.
- Hero stacks on <lg; nav → hamburger sheet; grids 3→2→1; section padding 120 → 80 → 64px.
- Floating booking card becomes full-width sticky-bottom on mobile.

## 9. Deliverables checklist

- [ ] Tokens + Inter font wired
- [ ] Header / Footer / shared primitives
- [ ] 9 routes with unique head()
- [ ] Home fully composed with all 14 blocks
- [ ] Interior routes populated from source HTML
- [ ] Generated imagery + logo asset
- [ ] Motion hooks + reduced-motion guard
- [ ] Accessibility + Lighthouse pass

---

**Technical notes**
- TanStack Start; Radix powers Accordion, Dialog (lightbox), Sheet (mobile nav).
- All colors go through CSS variables; no hardcoded hex in components.
- Curved shapes as inline SVG components inheriting tokens.
