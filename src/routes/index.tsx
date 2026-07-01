import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { HomeHero } from "@/components/site/HomeHero";
import { TrustStrip } from "@/components/site/TrustStrip";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Marquee } from "@/components/site/Marquee";
import { Process } from "@/components/site/Process";
import { Coverage } from "@/components/site/Coverage";
import { FallRiskCalculator } from "@/components/site/FallRiskCalculator";
import { InsideIbasho } from "@/components/site/InsideIbasho";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Pricing } from "@/components/site/Pricing";
import { LeadForm } from "@/components/site/LeadForm";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Ibasho — Home safety modifications to prevent elderly falls in India",
      },
      {
        name: "description",
        content:
          "India's first professional home safety service for elderly fall prevention. Free fall risk calculator, 50+ point audit, certified products. Built for NRI families.",
      },
      {
        property: "og:title",
        content: "Ibasho — Keep your parents independent at home",
      },
      {
        property: "og:description",
        content:
          "Professional home safety audits and modifications to prevent elderly falls. Free fall risk calculator.",
      },
      { property: "og:type", content: "website" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Ibasho",
          description:
            "Professional home safety service to prevent elderly falls, designed for NRI and remote Indian families.",
          areaServed: "IN",
          serviceType: "Home safety for fall prevention",
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header showSOS hideContact />
      <Marquee />
      <main>
        <HomeHero />
        <TrustStrip />
        <WhyChoose />
        <Process />
        <Coverage />
        <BeforeAfter />
        <Pricing />
        <FallRiskCalculator />
        <InsideIbasho />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}
