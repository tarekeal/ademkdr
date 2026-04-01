import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import BookingSection from "@/components/sections/booking-section";
import BookingInfo from "@/components/sections/booking-info";
import ContactFormSection from "@/components/sections/contact-form-section";

export const metadata: Metadata = {
  title: "Prendre Rendez-vous | Adem Kaddour - Kinésithérapeute Couvin",
  description:
    "Prenez rendez-vous facilement avec Adem Kaddour, kinésithérapeute à Couvin. Réservation en ligne, par téléphone ou directement au cabinet.",
};

export default function RendezVousPage() {
  return (
    <>
      <PageHero
        label="Rendez-vous"
        headline="Prenez rendez-vous facilement"
        description="Réservez en ligne ou contactez-nous directement"
      />
      <BookingSection />
      <BookingInfo />
      <ContactFormSection />
    </>
  );
}
