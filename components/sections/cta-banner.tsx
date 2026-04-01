"use client";

import { motion } from "motion/react";
import { ExternalLink, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function CtaBanner() {
  return (
    <section className={designConfig.layout.sectionPadding} aria-labelledby="cta-heading">
      <div className={`mx-auto max-w-${designConfig.layout.maxWidth} px-6`}>
        <motion.div
          className="overflow-hidden rounded-2xl bg-primary px-6 py-16 text-center text-primary-foreground md:px-12 md:py-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            id="cta-heading"
            className="text-3xl font-bold tracking-tight md:text-[2.25rem] md:leading-[1.2]"
            style={{ letterSpacing: "-0.01em" }}
            variants={fadeInUp}
          >
            Prêt à commencer votre rééducation ?
          </motion.h2>

          <motion.p
            className="mx-auto mt-4 max-w-lg text-lg text-primary-foreground/85"
            variants={fadeInUp}
          >
            Prenez rendez-vous en ligne dès maintenant ou appelez-nous pour plus de
            détails.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            variants={fadeInUp}
          >
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="rounded-[var(--radius)] bg-white font-medium text-primary hover:bg-white/90"
            >
              <a href="https://www.doctolib.fr" target="_blank" rel="noopener noreferrer">
                Réserver sur Doctolib
                <ExternalLink className="ml-1 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-[var(--radius)] border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <a href="tel:+32602152298">
                <Phone className="mr-1 h-4 w-4" aria-hidden="true" />
                Appeler : +32 (0)60 21 52 98
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
