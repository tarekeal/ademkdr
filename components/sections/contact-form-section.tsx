"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function ContactFormSection() {
  return (
    <section
      className={`${designConfig.layout.sectionPadding}`}
      aria-labelledby="contact-form-heading"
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
              id="contact-form-heading"
              className="text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              Envoyez-nous un message
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Nous vous répondrons dans les plus brefs délais
            </p>
          </motion.div>

          <motion.div className="mx-auto max-w-2xl" variants={fadeInUp}>
            <Card className="rounded-[var(--radius)] shadow-[var(--shadow-md)]">
              <CardContent className="p-6 sm:p-8">
                <ContactForm />
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
