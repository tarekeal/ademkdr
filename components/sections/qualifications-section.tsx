"use client";

import { motion } from "motion/react";
import { GraduationCap, Award, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const qualifications = [
  {
    icon: GraduationCap,
    title: "Master en Kin\u00e9sith\u00e9rapie",
    institution: "Universit\u00e9 de Li\u00e8ge, Belgique",
    year: "2013",
    details: "Dipl\u00f4me sup\u00e9rieur en kin\u00e9sith\u00e9rapie et r\u00e9adaptation",
  },
  {
    icon: Award,
    title: "Formation en Th\u00e9rapie Manuelle",
    institution: "Institut de Formation Maitenant",
    year: "2015",
    details: "Certification avanc\u00e9e en mobilisation articulaire et techniques manuelles",
  },
  {
    icon: Award,
    title: "Formation en Kin\u00e9sith\u00e9rapie Sportive",
    institution: "Association Belge de Kin\u00e9sith\u00e9rapie",
    year: "2016",
    details: "Sp\u00e9cialisation dans la pr\u00e9vention et le traitement des blessures sportives",
  },
  {
    icon: Award,
    title: "Formation en Drainage Lymphatique",
    institution: "\u00c9cole de Drainage Lymphatique Professionnel",
    year: "2017",
    details: "M\u00e9thode Vodder \u2014 Technique sp\u00e9cialis\u00e9e de drainage lymphatique",
  },
  {
    icon: ShieldCheck,
    title: "Agr\u00e9ment INAMI",
    institution: "Institut national d\u2019assurance maladie-invalidit\u00e9",
    year: "2013",
    details: "Couverture par les organismes de s\u00e9curit\u00e9 sociale belges",
  },
];

export function QualificationsSection() {
  return (
    <section
      className={`${designConfig.layout.sectionPadding} bg-muted/50`}
      aria-labelledby="qualifications-heading"
    >
      <div className={`mx-auto max-w-${designConfig.layout.maxWidth} px-6`}>
        {/* Section heading */}
        <motion.div
          className="mb-12 text-center"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2
            id="qualifications-heading"
            className="text-3xl font-semibold tracking-tight text-foreground md:text-[2.25rem] md:leading-[1.2]"
            style={{ letterSpacing: "-0.01em" }}
          >
            Diplômes et certifications
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Un parcours de formation continue pour vous offrir les soins les plus adaptés et
            les plus efficaces.
          </p>
        </motion.div>

        {/* Qualifications list */}
        <motion.div
          className="mx-auto flex max-w-3xl flex-col gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {qualifications.map((qual) => (
            <motion.div key={qual.title} variants={fadeInUp}>
              <Card className="duration-[var(--duration-micro)] ease-[var(--ease-default)] border-border/60 shadow-[var(--shadow-sm)] transition-shadow hover:shadow-[var(--shadow-md)]">
                <CardContent className="flex items-start gap-4 p-5 sm:p-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius)] bg-primary/10">
                    <qual.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-foreground">{qual.title}</h3>
                      <Badge variant="secondary" className="rounded-full text-xs">
                        {qual.year}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm font-medium text-primary/80">{qual.institution}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {qual.details}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
