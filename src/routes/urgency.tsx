import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { TrustStrip } from "@/components/site/TrustStrip";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Marquee } from "@/components/site/Marquee";
import { Process } from "@/components/site/Process";
import { Coverage } from "@/components/site/Coverage";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Pricing } from "@/components/site/Pricing";
import { LeadForm } from "@/components/site/LeadForm";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/urgency")({
  head: () => ({
    meta: [
      { title: "Ibasho — Prevent the second fall. Act in the first 48 hours." },
      {
        name: "description",
        content:
          "Your parent just had a fall. We make their home safe in 2–3 weeks. 50+ point audit, certified products, global standards — built for NRI families.",
      },
      { property: "og:title", content: "Ibasho — Prevent the second fall" },
      {
        property: "og:description",
        content:
          "Urgent home safety modification after a parent's fall. Response within 2 hours.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: UrgencyPage,
});

function UrgencyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Marquee />
      <main>
        <Hero />
        <TrustStrip />
        <WhyChoose />
        <Process />
        <Coverage />
        <BeforeAfter />
        <Pricing />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}
