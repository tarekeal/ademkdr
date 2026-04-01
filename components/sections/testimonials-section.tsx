"use client";

import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const testimonials = [
  {
    text: "J\u2019ai \u00e9t\u00e9 pris en charge rapidement apr\u00e8s mon op\u00e9ration du genou. Le suivi de Adem a \u00e9t\u00e9 tr\u00e8s professionnel et bienveillant. Je recommande vivement.",
    author: "Marie D.",
    context: "R\u00e9\u00e9ducation post-op\u00e9ratoire",
  },
  {
    text: "Gr\u00e2ce \u00e0 la kin\u00e9sith\u00e9rapie sportive, j\u2019ai pu reprendre mon activit\u00e9 de football sans douleur. Excellent professionnel\u00a0!",
    author: "Tom B.",
    context: "Kin\u00e9sith\u00e9rapie sportive",
  },
  {
    text: "Les douleurs au dos qui me paralysaient ont disparu apr\u00e8s quelques s\u00e9ances. L\u2019approche est douce et vraiment efficace.",
    author: "Patricia L.",
    context: "Kin\u00e9sith\u00e9rapie g\u00e9n\u00e9rale",
  },
  {
    text: "Je suis tr\u00e8s satisfaite du traitement re\u00e7u pour mon probl\u00e8me de circulation. Adem explique bien et prend le temps avec chaque patient.",
    author: "Sylvie M.",
    context: "Drainage lymphatique",
  },
  {
    text: "Apr\u00e8s une entorse, j\u2019ai suivi plusieurs s\u00e9ances pour retrouver ma mobilit\u00e9. Tr\u00e8s professionnel et sympathique\u00a0!",
    author: "Luc R.",
    context: "R\u00e9\u00e9ducation post-traumatique",
  },
];

export function TestimonialsSection() {
  return (
    <section
      className={`${designConfig.layout.sectionPadding} bg-[hsl(var(--muted))]`}
      aria-labelledby="testimonials-heading"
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
            id="testimonials-heading"
            className="text-3xl font-semibold tracking-tight text-foreground md:text-[2.25rem] md:leading-[1.2]"
            style={{ letterSpacing: "-0.01em" }}
          >
            Ce que disent nos patients
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Témoignages de patients ayant bénéficié de nos soins.
          </p>
        </motion.div>

        {/* Horizontal scrollable on mobile, grid on desktop */}
        <motion.div
          className="scrollbar-none flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {testimonials.map((testimonial) => (
            <motion.article
              key={testimonial.author}
              className="w-[85vw] flex-shrink-0 snap-center sm:w-[70vw] md:w-auto"
              variants={fadeInUp}
            >
              <Card
                className="flex h-full flex-col border bg-card shadow-[var(--shadow-sm)]"
                style={{
                  transitionDuration: "var(--duration-micro)",
                  transitionTimingFunction: "var(--ease-default)",
                }}
              >
                <CardContent className="flex flex-1 flex-col gap-4 p-6">
                  <Quote className="h-8 w-8 text-primary/20" aria-hidden="true" />
                  <blockquote className="flex-1 text-base leading-relaxed text-foreground">
                    « {testimonial.text} »
                  </blockquote>
                  <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                    <span className="text-sm font-semibold text-foreground">
                      {testimonial.author}
                    </span>
                    <Badge variant="secondary" className="rounded-full text-xs">
                      {testimonial.context}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
