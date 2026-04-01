"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer, fadeInLeft } from "@/lib/animations";

export function AboutPreview() {
  return (
    <section className={designConfig.layout.sectionPadding} aria-labelledby="about-heading">
      <div className={`mx-auto max-w-${designConfig.layout.maxWidth} px-6`}>
        <motion.div
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Left: Image */}
          <motion.div
            className="relative aspect-[3/4] w-full max-w-md overflow-hidden rounded-[var(--radius)] lg:max-w-none"
            variants={fadeInLeft}
          >
            <Image
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&h=900&fit=crop&q=80"
              alt="Portrait professionnel d'Adem Kaddour"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          {/* Right: Text content */}
          <motion.div className="flex flex-col gap-6" variants={fadeInUp}>
            <h2
              id="about-heading"
              className="text-3xl font-semibold tracking-tight text-foreground md:text-[2.25rem] md:leading-[1.2]"
              style={{ letterSpacing: "-0.01em" }}
            >
              À votre service depuis plus de 10 ans
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Diplômé d'un master en kinésithérapie, je mets à profit mon expertise et ma passion
              pour vous accompagner vers une meilleure santé. Chaque patient bénéficie d'un suivi
              personnalisé basé sur les meilleures pratiques thérapeutiques.
            </p>
            <div>
              <Button asChild variant="outline" size="lg" className="rounded-[var(--radius)]">
                <Link href="/a-propos">
                  Découvrir mon parcours
                  <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
