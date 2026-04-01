"use client";

import { motion } from "motion/react";
import { MapPin, Phone, Mail } from "lucide-react";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const contactItems = [
  {
    icon: MapPin,
    label: "Adresse",
    value: "Couvin, Belgique",
    href: undefined,
  },
  {
    icon: Phone,
    label: "T\u00e9l\u00e9phone",
    value: "+32 (0)60 21 52 98",
    href: "tel:+3260215298",
  },
  {
    icon: Mail,
    label: "Email",
    value: "contact@ademkaddour.be",
    href: "mailto:contact@ademkaddour.be",
  },
] as const;

export default function ContactInfoSection() {
  return (
    <section
      className={`${designConfig.layout.sectionPadding} bg-muted/30`}
      aria-labelledby="contact-info-heading"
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
              id="contact-info-heading"
              className="text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              Nos coordonnées
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {contactItems.map((item) => {
              const content = (
                <motion.div
                  key={item.label}
                  className="flex flex-col items-center gap-4 text-center"
                  variants={fadeInUp}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <item.icon className="h-7 w-7 text-primary" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-1 text-base font-semibold text-foreground">{item.value}</p>
                  </div>
                </motion.div>
              );

              if (item.href) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="rounded-[var(--radius)] p-4 transition-colors hover:bg-muted/50"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div key={item.label} className="p-4">
                  {content}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
