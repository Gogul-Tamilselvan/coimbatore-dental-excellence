import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { BookingBar } from "@/components/site/sections/BookingBar";
import { CtaBand } from "@/components/site/sections/CtaBand";
import { Faq } from "@/components/site/sections/Faq";
import { Gallery } from "@/components/site/sections/Gallery";
import { Hero } from "@/components/site/sections/Hero";
import { Invisalign } from "@/components/site/sections/Invisalign";
import { Legacy } from "@/components/site/sections/Legacy";
import { Stats } from "@/components/site/sections/Stats";
import { Summary } from "@/components/site/sections/Summary";
import { Team } from "@/components/site/sections/Team";
import { Testimonials } from "@/components/site/sections/Testimonials";
import { Tourism } from "@/components/site/sections/Tourism";
import { Why } from "@/components/site/sections/Why";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  useReveal();
  return (
    <div className="min-h-screen bg-[color:var(--brand-mist)] text-[color:var(--ink)]">
      <Header />
      <main>
        <Hero />
        <BookingBar />
        <Stats />
        <Legacy />
        <Invisalign />
        <Why />
        <Tourism />
        <Gallery />
        <Team />
        <Testimonials />
        <Summary />
        <Faq />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
