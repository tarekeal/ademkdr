"use client";

import { motion } from "motion/react";
import { Clock, CalendarDays, FileText, CreditCard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const infoCards = [
  {
    icon: Clock,
    title: "Dur\u00e9e",
    description: "S\u00e9ance de 30 \u00e0 45 minutes selon le traitement",
  },
  {
    icon: CalendarDays,
    title: "Fr\u00e9quence",
    description: "Selon votre plan de traitement personnalis\u00e9",
  },
  {
    icon: FileText,
    title: "Documents",
    description: "Prescription m\u00e9dicale, carte d\u2019identit\u00e9, carte mutuelle",
  },
  {
    icon: CreditCard,
    title: "Paiement",
    description: "Tiers payant, paiement par carte ou esp\u00e8ces",
  },
];

export default function BookingInfo() {
  return (
    <section
      className={`${designConfig.layout.sectionPadding} bg-muted/30`}
      aria-labelledby="booking-info-heading"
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
              id="booking-info-heading"
              className="text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              Informations pratiques
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Tout ce que vous devez savoir avant votre consultation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {infoCards.map((card) => (
              <motion.div key={card.title} variants={fadeInUp}>
                <Card className="h-full rounded-[var(--radius)] text-center shadow-[var(--shadow-sm)]">
                  <CardContent className="flex flex-col items-center gap-4 p-6">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                      <card.icon className="h-7 w-7 text-primary" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-semibold text-foreground">{card.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {card.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
