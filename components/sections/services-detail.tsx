"use client";

import { motion } from "motion/react";
import { Activity, Zap, Heart, Droplets, Wind, Hand, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { designConfig } from "@/lib/design-config";
import { fadeInUp, staggerContainer, fadeInLeft } from "@/lib/animations";
import type { LucideIcon } from "lucide-react";

interface ServiceDetail {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
}

const services: ServiceDetail[] = [
  {
    id: "kinesitherapie-generale",
    icon: Activity,
    title: "Kinésithérapie générale",
    description:
      "Notre approche généraliste traite une large variété de conditions : douleurs lombaires, cervicales, arthrose, entorses et autres limitations fonctionnelles. Chaque séance est conçue pour réduire la douleur, améliorer votre mobilité et restaurer votre indépendance.",
    bullets: [
      "Évaluation complète de votre situation",
      "Traitement adapté à vos besoins spécifiques",
      "Exercices de réadaptation progressifs",
      "Conseils pour prévenir les récidives",
    ],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop&q=80",
    imageAlt: "Séance de kinésithérapie générale",
  },
  {
    id: "kinesitherapie-sportive",
    icon: Zap,
    title: "Kinésithérapie sportive",
    description:
      "Que vous soyez athlète professionnel ou amateur, nous offrons une prise en charge spécialisée pour les blessures liées au sport. Notre approche combine traitement des blessures et prévention, pour vous permettre de retrouver rapidement vos performances.",
    bullets: [
      "Traitement des entorses et élongations",
      "Réadaptation après blessure sportive",
      "Programme de prévention personnalisé",
      "Amélioration des performances athlétiques",
    ],
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop&q=80",
    imageAlt: "Kinésithérapie sportive pour athlètes",
  },
  {
    id: "reeducation-post-operatoire",
    icon: Heart,
    title: "Rééducation post-opératoire",
    description:
      "Après une intervention chirurgicale, une rééducation appropriée est essentielle pour une récupération optimale. Nous offrons un suivi complet et progressif, en coordination avec votre chirurgien, pour vous permettre de retrouver votre indépendance fonctionnelle.",
    bullets: [
      "Rééducation après chirurgie articulaire",
      "Récupération de la force et de la mobilité",
      "Gestion de la douleur et de l'inflammation",
      "Retour progressif aux activités quotidiennes",
    ],
    image: "https://images.unsplash.com/photo-1666214280557-091e3a741cfc?w=800&h=600&fit=crop&q=80",
    imageAlt: "Rééducation post-opératoire en cabinet",
  },
  {
    id: "drainage-lymphatique",
    icon: Droplets,
    title: "Drainage lymphatique",
    description:
      "Le drainage lymphatique est une technique douce et efficace pour améliorer la circulation lymphatique et réduire les gonflements. Particulièrement bénéfique après une chirurgie ou en cas de problèmes de circulation.",
    bullets: [
      "Réduction des gonflements et œdèmes",
      "Amélioration de la circulation lymphatique",
      "Soulagement de la sensation de lourdeur",
      "Approche douce et relaxante",
    ],
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&h=600&fit=crop&q=80",
    imageAlt: "Séance de drainage lymphatique",
  },
  {
    id: "kinesitherapie-respiratoire",
    icon: Wind,
    title: "Kinésithérapie respiratoire",
    description:
      "Notre approche spécialisée aide à améliorer la fonction respiratoire, particulièrement utile après une intervention pulmonaire, pour les patients asthmatiques ou ceux souffrant de maladies respiratoires chroniques.",
    bullets: [
      "Amélioration de la capacité respiratoire",
      "Drainage bronchique efficace",
      "Techniques de respiration adaptées",
      "Suivi post-opératoire pulmonaire",
    ],
    image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&h=600&fit=crop&q=80",
    imageAlt: "Kinésithérapie respiratoire",
  },
  {
    id: "therapie-manuelle",
    icon: Hand,
    title: "Thérapie manuelle",
    description:
      "La thérapie manuelle utilise des techniques spécialisées pour traiter les dysfonctionnements articulaires et musculaires. Une approche efficace pour diminuer la douleur et améliorer la mobilité.",
    bullets: [
      "Mobilisation articulaire douce",
      "Traitement des restrictions de mouvement",
      "Soulagement des tensions musculaires",
      "Amélioration de la posture et de l'alignement",
    ],
    image: "https://images.unsplash.com/photo-1573883431205-98b5f10aaedb?w=800&h=600&fit=crop&q=80",
    imageAlt: "Thérapie manuelle spécialisée",
  },
];

function ServiceRow({ service, index }: { service: ServiceDetail; index: number }) {
  const isReversed = index % 2 !== 0;

  return (
    <motion.div
      id={service.id}
      className="scroll-mt-20"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      <div
        className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
          isReversed ? "lg:[direction:rtl]" : ""
        }`}
      >
        {/* Image */}
        <motion.div
          className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius)] lg:[direction:ltr]"
          variants={fadeInLeft}
        >
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>

        {/* Text content */}
        <motion.div className="flex flex-col gap-5 lg:[direction:ltr]" variants={fadeInUp}>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius)] bg-primary/10">
              <service.icon className="h-5 w-5 text-primary" aria-hidden="true" />
            </span>
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">
              {service.title}
            </h3>
          </div>

          <p className="text-base leading-relaxed text-muted-foreground">{service.description}</p>

          <ul className="space-y-2" role="list">
            {service.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
                {bullet}
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <Button asChild className="rounded-[var(--radius)]" size="lg">
              <Link href="/rendez-vous">
                Prendre rendez-vous
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function ServicesDetail() {
  return (
    <section
      className={designConfig.layout.sectionPadding}
      aria-labelledby="services-detail-heading"
    >
      <div className={`mx-auto max-w-${designConfig.layout.maxWidth} px-6`}>
        <h2 id="services-detail-heading" className="sr-only">
          Détail de nos services
        </h2>

        <div className="flex flex-col gap-20 lg:gap-28">
          {services.map((service, index) => (
            <ServiceRow key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
