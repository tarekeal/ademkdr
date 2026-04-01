"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Ear, UserCheck, BookOpen, RefreshCw } from "lucide-react";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer, fadeInLeft } from "@/lib/animations";

const values = [
  { icon: Ear, label: "Ecoute attentive" },
  { icon: UserCheck, label: "Approche personnalisee" },
  { icon: BookOpen, label: "Techniques evidences-based" },
  { icon: RefreshCw, label: "Suivi continu" },
];

export function AboutContent() {
  return (
    <section className={designConfig.layout.sectionPadding} aria-labelledby="about-content-heading">
      <div className={`mx-auto max-w-${designConfig.layout.maxWidth} px-6`}>
        <motion.div
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Left: Practitioner portrait */}
          <motion.div
            className="relative aspect-[3/4] w-full max-w-md overflow-hidden rounded-2xl lg:max-w-none"
            variants={fadeInLeft}
          >
            <Image
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700&h=900&fit=crop&q=80"
              alt="Portrait professionnel d'Adem Kaddour en cabinet"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          {/* Right: Bio text */}
          <motion.div className="flex flex-col gap-6" variants={fadeInUp}>
            <h2
              id="about-content-heading"
              className="text-3xl font-semibold tracking-tight text-foreground md:text-[2.25rem] md:leading-[1.2]"
              style={{ letterSpacing: "-0.01em" }}
            >
              Votre kinésithérapeute à Couvin
            </h2>

            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Diplômé d'un Master en Kinésithérapie, j'ai développé au fil des années une
                expertise particulière dans la rééducation post-opératoire, la kinésithérapie
                sportive et la thérapie manuelle. Mon approche se base sur l'écoute du patient et
                l'application des meilleures pratiques thérapeutiques actuelles.
              </p>
              <p>
                Je suis convaincu que chaque patient mérite un traitement personnalisé, adapté à sa
                situation spécifique et à ses objectifs. C'est pourquoi je consacre du temps à
                comprendre vos besoins avant de proposer un plan de rééducation optimal.
              </p>
            </div>

            {/* Key values */}
            <motion.ul
              className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {values.map((item) => (
                <motion.li
                  key={item.label}
                  className="flex items-center gap-3 text-sm font-medium text-foreground"
                  variants={fadeInUp}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius)] bg-primary/10">
                    <item.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  </span>
                  {item.label}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
