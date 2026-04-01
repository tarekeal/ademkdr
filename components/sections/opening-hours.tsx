"use client";

import { motion } from "motion/react";
import { Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const schedule = [
  { day: "Lundi", hours: "08:00 - 19:00" },
  { day: "Mardi", hours: "08:00 - 19:00" },
  { day: "Mercredi", hours: "08:00 - 19:00" },
  { day: "Jeudi", hours: "08:00 - 19:00" },
  { day: "Vendredi", hours: "08:00 - 19:00" },
  { day: "Samedi", hours: "08:00 - 13:00" },
  { day: "Dimanche", hours: "Ferm\u00e9", closed: true },
] as const;

export default function OpeningHours() {
  return (
    <section
      className={`${designConfig.layout.sectionPadding}`}
      aria-labelledby="opening-hours-heading"
    >
      <div className={`mx-auto max-w-${designConfig.layout.maxWidth} px-6`}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="mb-12 text-center" variants={fadeInUp}>
            <span className="mb-4 flex justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Clock className="h-7 w-7 text-primary" aria-hidden="true" />
              </span>
            </span>
            <h2
              id="opening-hours-heading"
              className="text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              Horaires d'ouverture
            </h2>
          </motion.div>

          <motion.div className="mx-auto max-w-lg" variants={fadeInUp}>
            <Card className="rounded-[var(--radius)] shadow-[var(--shadow-md)]">
              <CardContent className="p-6">
                <table className="w-full" aria-label="Horaires d'ouverture du cabinet">
                  <thead className="sr-only">
                    <tr>
                      <th>Jour</th>
                      <th>Horaires</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {schedule.map((row) => (
                      <tr key={row.day}>
                        <td className="py-3 text-sm font-medium text-foreground">{row.day}</td>
                        <td
                          className={`py-3 text-right text-sm ${
                            "closed" in row && row.closed
                              ? "font-medium text-destructive"
                              : "text-muted-foreground"
                          }`}
                        >
                          {row.hours}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p className="mt-4 border-t border-border pt-4 text-center text-sm text-muted-foreground">
                  Consultations sur rendez-vous uniquement
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
