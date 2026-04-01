import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { AboutContent } from "@/components/sections/about-content";
import { QualificationsSection } from "@/components/sections/qualifications-section";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "À propos d'Adem Kaddour | Kinésithérapeute à Couvin",
  description:
    "Découvrez le parcours, les qualifications et l'approche thérapeutique d'Adem Kaddour, kinésithérapeute diplômé à Couvin. Une prise en charge personnalisée et bienveillante.",
};

export default function AProposPage() {
  return (
    <>
      <PageHero
        label="À propos"
        headline="Votre kinésithérapeute à Couvin"
        description="Découvrez le parcours et l'approche d'Adem Kaddour"
      />
      <AboutContent />
      <QualificationsSection />
      <PhilosophySection />
      <CtaBanner />
    </>
  );
}
