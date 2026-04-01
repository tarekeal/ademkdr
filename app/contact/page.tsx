import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import ContactFormSection from "@/components/sections/contact-form-section";
import ContactInfoSection from "@/components/sections/contact-info-section";
import OpeningHours from "@/components/sections/opening-hours";
import MapSection from "@/components/sections/map-section";

export const metadata: Metadata = {
  title: "Contact | Adem Kaddour - Kinésithérapeute à Couvin",
  description:
    "Contactez le cabinet de kinésithérapie d'Adem Kaddour à Couvin. Horaires d'ouverture, adresse, téléphone et formulaire de contact.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        headline="Contactez-nous"
        description="N'hésitez pas à nous contacter pour toute question"
      />
      <ContactFormSection />
      <ContactInfoSection />
      <OpeningHours />
      <MapSection />
    </>
  );
}
