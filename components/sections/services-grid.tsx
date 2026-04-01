"use client";

import { motion } from "motion/react";
import { Activity, Zap, Heart, Droplets } from "lucide-react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const services = [
  {
    icon: Activity,
    title: "Kin\u00e9sith\u00e9rapie g\u00e9n\u00e9rale",
    description:
      "Traitement des douleurs, raideurs et limitations de mobilit\u00e9. R\u00e9\u00e9ducation adapt\u00e9e \u00e0 votre situation.",
    href: "/soins#kinesitherapie-generale",
  },
  {
    icon: Zap,
    title: "Kin\u00e9sith\u00e9rapie sportive",
    description:
      "Pr\u00e9vention et traitement des blessures li\u00e9es au sport. Am\u00e9lioration des performances athl\u00e9tiques.",
    href: "/soins#kinesitherapie-sportive",
  },
  {
    icon: Heart,
    title: "R\u00e9\u00e9ducation post-op\u00e9ratoire",
    description:
      "Suivi professionnel apr\u00e8s chirurgie. R\u00e9cup\u00e9ration optimale et retour aux activit\u00e9s.",
    href: "/soins#reeducation-post-operatoire",
  },
  {
    icon: Droplets,
    title: "Drainage lymphatique",
    description:
      "Technique douce pour am\u00e9liorer la circulation et r\u00e9duire les gonflements.",
    href: "/soins#drainage-lymphatique",
  },
];

export function ServicesGrid() {
  return (
    <section
      className={`${designConfig.layout.sectionPadding} bg-[hsl(var(--muted))]`}
      aria-labelledby="services-heading"
    >
      <div className={`mx-auto max-w-${designConfig.layout.maxWidth} px-6`}>
        {/* Section header */}
        <motion.div
          className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2
            id="services-heading"
            className="text-3xl font-semibold tracking-tight text-foreground md:text-[2.25rem] md:leading-[1.2]"
            style={{ letterSpacing: "-0.01em" }}
          >
            Nos soins
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Des soins adaptés à vos besoins, pour retrouver mobilité et confort
            au quotidien.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={fadeInUp}>
              <Card
                className="group h-full border bg-card shadow-[var(--shadow-sm)] transition-shadow hover:shadow-[var(--shadow-md)]"
                style={{
                  transitionDuration: "var(--duration-micro)",
                  transitionTimingFunction: "var(--ease-default)",
                }}
              >
                <CardHeader>
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-[var(--radius)] bg-primary/10 text-primary">
                    <service.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between gap-4">
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <Link
                    href={service.href}
                    className="inline-flex items-center text-sm font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    En savoir plus
                    <span className="ml-1" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
