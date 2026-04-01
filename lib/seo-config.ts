import { baseUrl } from "@/lib/config";
import type { Locale } from "@/lib/language-context";

interface PageSeo {
  title: string;
  description: string;
  keywords: string[];
}

type PageKey = "home" | "contact" | "legal" | "privacy" | "about" | "services" | "blog" | "faq";

const seoData: Record<Locale, Record<PageKey, PageSeo>> = {
  en: {
    home: {
      title: "Adem Kaddour - Kinésithérapeute | Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
      description: "Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
      keywords: ["ademkdr"],
    },
    about: {
      title: "About | Adem Kaddour - Kinésithérapeute",
      description: "Learn more about Adem Kaddour - Kinésithérapeute. Discover our team, mission, and values.",
      keywords: ["about ademkdr", "ademkdr team"],
    },
    services: {
      title: "Services | Adem Kaddour - Kinésithérapeute",
      description: "Explore the services offered by Adem Kaddour - Kinésithérapeute. Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
      keywords: ["ademkdr services"],
    },
    blog: {
      title: "Blog | Adem Kaddour - Kinésithérapeute",
      description: "Insights, news, and articles from Adem Kaddour - Kinésithérapeute.",
      keywords: ["ademkdr blog", "ademkdr articles"],
    },
    faq: {
      title: "FAQ | Adem Kaddour - Kinésithérapeute",
      description: "Frequently asked questions about Adem Kaddour - Kinésithérapeute and our services.",
      keywords: ["ademkdr faq", "ademkdr questions"],
    },
    contact: {
      title: "Contact | Adem Kaddour - Kinésithérapeute",
      description: "Get in touch with Adem Kaddour - Kinésithérapeute. We would love to hear from you.",
      keywords: ["contact ademkdr"],
    },
    legal: {
      title: "Legal Notice | Adem Kaddour - Kinésithérapeute",
      description: "Legal notice of Adem Kaddour - Kinésithérapeute.",
      keywords: [],
    },
    privacy: {
      title: "Privacy Policy | Adem Kaddour - Kinésithérapeute",
      description: "Privacy policy and data protection of Adem Kaddour - Kinésithérapeute.",
      keywords: [],
    },
  },
  fr: {
    home: {
      title: "Adem Kaddour - Kinésithérapeute | Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
      description: "Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
      keywords: ["ademkdr"],
    },
    about: {
      title: "A propos | Adem Kaddour - Kinésithérapeute",
      description: "Decouvrez Adem Kaddour - Kinésithérapeute. Notre equipe, notre mission et nos valeurs.",
      keywords: ["a propos ademkdr", "equipe ademkdr"],
    },
    services: {
      title: "Services | Adem Kaddour - Kinésithérapeute",
      description: "Decouvrez les services proposes par Adem Kaddour - Kinésithérapeute. Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
      keywords: ["services ademkdr"],
    },
    blog: {
      title: "Blog | Adem Kaddour - Kinésithérapeute",
      description: "Conseils, actualites et articles de Adem Kaddour - Kinésithérapeute.",
      keywords: ["blog ademkdr", "articles ademkdr"],
    },
    faq: {
      title: "FAQ | Adem Kaddour - Kinésithérapeute",
      description: "Questions frequemment posees sur Adem Kaddour - Kinésithérapeute et nos services.",
      keywords: ["faq ademkdr", "questions ademkdr"],
    },
    contact: {
      title: "Contact | Adem Kaddour - Kinésithérapeute",
      description: "Contactez Adem Kaddour - Kinésithérapeute. Nous serions ravis de vous entendre.",
      keywords: ["contact ademkdr"],
    },
    legal: {
      title: "Mentions legales | Adem Kaddour - Kinésithérapeute",
      description: "Mentions legales de Adem Kaddour - Kinésithérapeute.",
      keywords: [],
    },
    privacy: {
      title: "Politique de confidentialite | Adem Kaddour - Kinésithérapeute",
      description: "Politique de confidentialite et protection des donnees de Adem Kaddour - Kinésithérapeute.",
      keywords: [],
    },
  },
  nl: {
    home: {
      title: "Adem Kaddour - Kinésithérapeute | Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
      description: "Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
      keywords: ["ademkdr"],
    },
    about: {
      title: "Over ons | Adem Kaddour - Kinésithérapeute",
      description: "Ontdek Adem Kaddour - Kinésithérapeute. Ons team, onze missie en onze waarden.",
      keywords: ["over ademkdr", "team ademkdr"],
    },
    services: {
      title: "Diensten | Adem Kaddour - Kinésithérapeute",
      description: "Ontdek de diensten van Adem Kaddour - Kinésithérapeute. Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
      keywords: ["diensten ademkdr"],
    },
    blog: {
      title: "Blog | Adem Kaddour - Kinésithérapeute",
      description: "Inzichten, nieuws en artikelen van Adem Kaddour - Kinésithérapeute.",
      keywords: ["blog ademkdr", "artikelen ademkdr"],
    },
    faq: {
      title: "FAQ | Adem Kaddour - Kinésithérapeute",
      description: "Veelgestelde vragen over Adem Kaddour - Kinésithérapeute en onze diensten.",
      keywords: ["faq ademkdr", "vragen ademkdr"],
    },
    contact: {
      title: "Contact | Adem Kaddour - Kinésithérapeute",
      description: "Neem contact op met Adem Kaddour - Kinésithérapeute. We horen graag van u.",
      keywords: ["contact ademkdr"],
    },
    legal: {
      title: "Juridische vermeldingen | Adem Kaddour - Kinésithérapeute",
      description: "Juridische vermeldingen van Adem Kaddour - Kinésithérapeute.",
      keywords: [],
    },
    privacy: {
      title: "Privacybeleid | Adem Kaddour - Kinésithérapeute",
      description: "Privacybeleid en gegevensbescherming van Adem Kaddour - Kinésithérapeute.",
      keywords: [],
    },
  },
};

export function getLocalizedMetadata(locale: Locale, page: PageKey): PageSeo {
  return seoData[locale]?.[page] ?? seoData.en[page];
}

export function getAlternateUrls(path: string) {
  const cleanPath = path === "/" ? "" : path;
  return {
    "en": `${baseUrl}${cleanPath}`,
    "fr": `${baseUrl}${cleanPath}`,
    "nl": `${baseUrl}${cleanPath}`,
    "x-default": `${baseUrl}${cleanPath}`,
  };
}
