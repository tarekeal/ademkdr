"use client";

import { motion } from "motion/react";
import { Phone, Mail, UserPlus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { BookingForm } from "@/components/booking-form";

export default function BookingSection() {
  return (
    <section className={`${designConfig.layout.sectionPadding}`} aria-labelledby="booking-heading">
      <div className={`mx-auto max-w-${designConfig.layout.maxWidth} px-4 sm:px-6`}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="mb-12 text-center" variants={fadeInUp}>
            <h2
              id="booking-heading"
              className="text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              Prendre rendez-vous
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Réservez votre consultation en quelques clics
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Booking form — spans 2 columns */}
            <motion.div className="lg:col-span-2" variants={fadeInUp}>
              <Card className="rounded-[var(--radius)] shadow-[var(--shadow-md)]">
                <CardContent className="p-6">
                  <BookingForm />
                </CardContent>
              </Card>
            </motion.div>

            {/* Right column: Direct contact */}
            <motion.div variants={fadeInUp}>
              <div className="space-y-4">
                <Card className="rounded-[var(--radius)] shadow-[var(--shadow-sm)]">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Contact direct</CardTitle>
                    <CardDescription>Vous préférez nous appeler ?</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <a
                      href="tel:+3260215298"
                      className="flex items-center gap-3 rounded-[var(--radius)] p-3 transition-colors hover:bg-muted"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        +32 (0)60 21 52 98
                      </span>
                    </a>
                    <a
                      href="mailto:contact@ademkaddour.be"
                      className="flex items-center gap-3 rounded-[var(--radius)] p-3 transition-colors hover:bg-muted"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        contact@ademkaddour.be
                      </span>
                    </a>
                  </CardContent>
                </Card>

                <Card className="rounded-[var(--radius)] border-primary/20 bg-primary/5 shadow-none">
                  <CardContent className="flex items-start gap-3 p-4">
                    <UserPlus className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">Nouveau patient ?</strong> Pensez à
                      apporter votre prescription médicale et votre carte d'identité lors de votre
                      première visite.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
