"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer, fadeInLeft } from "@/lib/animations";

export function HeroSection() {
  return (
    <section
      className={`${designConfig.layout.sectionPadding} overflow-hidden`}
      aria-labelledby="hero-heading"
    >
      <div className={`mx-auto max-w-${designConfig.layout.maxWidth} px-6`}>
        <motion.div
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Left: Text content */}
          <motion.div className="flex flex-col gap-6" variants={fadeInUp}>
            <motion.div variants={fadeInUp}>
              <Badge className="rounded-full border-transparent bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                Kinésithérapeute à Couvin
              </Badge>
            </motion.div>

            <motion.h1
              id="hero-heading"
              className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-[3rem] lg:leading-[1.15]"
              style={{ letterSpacing: "-0.02em" }}
              variants={fadeInUp}
            >
              Retrouvez votre mobilité et votre bien-être
            </motion.h1>

            <motion.p
              className="max-w-lg text-lg leading-relaxed text-muted-foreground"
              variants={fadeInUp}
            >
              Kinésithérapie professionnelle à Couvin. Soins personnalisés pour tous les patients,
              du sportif au patient en rééducation.
            </motion.p>

            <motion.div className="flex flex-col gap-3 sm:flex-row sm:gap-4" variants={fadeInUp}>
              <Button asChild size="lg" className="rounded-[var(--radius)]">
                <Link href="/rendez-vous">
                  Prendre rendez-vous
                  <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-[var(--radius)]">
                <Link href="/soins">Découvrir nos soins</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl lg:aspect-[3/4]"
            variants={fadeInLeft}
          >
            <Image
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=1000&fit=crop&q=80"
              alt="Kinésithérapeute effectuant un soin sur un patient"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
