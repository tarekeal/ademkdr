import type { Metadata, Viewport } from "next";
import { DM_Sans, Lora } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { StructuredData } from "@/components/structured-data";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { LanguageProvider } from "@/lib/language-context";
import { ThemeProvider } from "@/components/theme-provider";
import { CookieBanner } from "@/components/cookie-banner";
import { SharedLayout } from "@/components/shared-layout";

const baseUrl = "https://ademkaddour.be";

const fontSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontSerif = Lora({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default:
      "Adem Kaddour - Kinésithérapeute | Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
    template: "%s | Adem Kaddour - Kinésithérapeute",
  },
  description:
    "Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
  keywords: ["ademkdr"],
  authors: [{ name: "Adem Kaddour - Kinésithérapeute", url: baseUrl }],
  creator: "Adem Kaddour - Kinésithérapeute",
  publisher: "Adem Kaddour - Kinésithérapeute",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr",
    url: baseUrl,
    siteName: "Adem Kaddour - Kinésithérapeute",
    title:
      "Adem Kaddour - Kinésithérapeute | Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
    description:
      "Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Adem Kaddour - Kinésithérapeute",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Adem Kaddour - Kinésithérapeute | Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
    description:
      "Cabinet de kinésithérapie à Couvin. Soins personnalisés, rééducation et thérapie manuelle.",
    images: ["/og-image.png"],
  },
  icons: [
    { rel: "icon", url: "/favicon.ico" },
    {
      rel: "apple-touch-icon",
      url: "/apple-touch-icon.png",
      sizes: "180x180",
    },
  ],
  manifest: "/site.webmanifest",
  alternates: {
    canonical: baseUrl,
    languages: {
      fr: baseUrl,
      "x-default": baseUrl,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${fontSans.variable} ${fontSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://maps.googleapis.com" />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <SharedLayout>{children}</SharedLayout>
            <Analytics />
            <CookieBanner />
            <StructuredData />
            <BreadcrumbSchema />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
