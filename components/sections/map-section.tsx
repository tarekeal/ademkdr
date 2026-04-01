"use client";

import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function MapSection() {
  return (
    <section
      className={`${designConfig.layout.sectionPadding} bg-muted/30`}
      aria-labelledby="map-heading"
    >
      <div className={`mx-auto max-w-${designConfig.layout.maxWidth} px-6`}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="mb-12 text-center" variants={fadeInUp}>
            <h2
              id="map-heading"
              className="text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              Nous trouver
            </h2>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <div className="overflow-hidden rounded-[var(--radius)] border border-border shadow-[var(--shadow-sm)]">
              <iframe
                title="Localisation du cabinet de kinésithérapie à Couvin, Belgique"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20684.94938285!2d4.475!3d50.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47ea0e6e0e0e0e0%3A0x0!2sCouvin%2C%20Belgium!5e0!3m2!1sfr!2sbe!4v1"
                className="h-80 w-full md:h-96"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
              <p className="text-sm">
                Cabinet de kinésithérapie — Couvin, Belgique
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
