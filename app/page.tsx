import type { Metadata } from "next";
import HomePageClient from "./page-client";

export const metadata: Metadata = {
  title: "Adem Kaddour - Kinésithérapeute | Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
  description: "Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
};

export default function HomePage() {
  return <HomePageClient />;
}
