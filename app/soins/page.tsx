import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServicesDetail } from "@/components/sections/services-detail";

export const metadata: Metadata = {
  title: "Nos Soins de Kinésithérapie | Adem Kaddour - Couvin",
  description:
    "Découvrez notre gamme complète de soins de kinésithérapie à Couvin : rééducation, thérapie manuelle, drainage lymphatique, kinésithérapie sportive et respiratoire.",
};

export default function SoinsPage() {
  return (
    <>
      <PageHero
        label="Nos soins"
        headline="Des soins adaptés à vos besoins"
        description="Découvrez notre gamme complète de soins de kinésithérapie"
      />
      <ServicesDetail />
    </>
  );
}
