"use client";

import { HeroSection } from "@/components/sections/hero-section";
import { ServicesGrid } from "@/components/sections/services-grid";
import { AboutPreview } from "@/components/sections/about-preview";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CtaBanner } from "@/components/sections/cta-banner";

export default function HomePageClient() {
  return (
    <>
      <HeroSection />
      <ServicesGrid />
      <AboutPreview />
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
