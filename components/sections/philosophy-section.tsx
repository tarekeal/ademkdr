"use client";

import { motion } from "motion/react";
import { Ear, Target, GraduationCap, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const philosophyCards = [
  {
    icon: Ear,
    title: "\u00c9coute attentive",
    description:
      "Je prends le temps d\u2019\u00e9couter vos pr\u00e9occupations et de comprendre votre situation pour proposer le meilleur traitement.",
  },
  {
    icon: Target,
    title: "Objectifs clairs",
    description:
      "Ensemble, nous d\u00e9finissons des objectifs r\u00e9alistes et mesurables pour votre r\u00e9\u00e9ducation.",
  },
  {
    icon: GraduationCap,
    title: "Expertise continue",
    description:
      "Je me forme r\u00e9guli\u00e8rement aux nouvelles techniques et approches en kin\u00e9sith\u00e9rapie pour vous offrir le meilleur.",
  },
  {
    icon: Heart,
    title: "Bien-\u00eatre global",
    description:
      "Au-del\u00e0 du traitement, je vous accompagne vers une meilleure sant\u00e9 et une meilleure qualit\u00e9 de vie.",
  },
];

export function PhilosophySection() {
  return (
    <section className={designConfig.layout.sectionPadding} aria-labelledby="philosophy-heading">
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
            id="philosophy-heading"
            className="text-3xl font-semibold tracking-tight text-foreground md:text-[2.25rem] md:leading-[1.2]"
            style={{ letterSpacing: "-0.01em" }}
          >
            Notre approche
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Une philosophie de soin centrée sur le patient, combinant expertise et
            bienveillance.
          </p>
        </motion.div>

        {/* 4-card grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {philosophyCards.map((card) => (
            <motion.div key={card.title} variants={fadeInUp}>
              <Card className="duration-[var(--duration-micro)] ease-[var(--ease-default)] h-full border-border/60 shadow-[var(--shadow-sm)] transition-shadow hover:shadow-[var(--shadow-md)]">
                <CardContent className="flex flex-col items-start gap-4 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[var(--radius)] bg-primary/10">
                    <card.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
