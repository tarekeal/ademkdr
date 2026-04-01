"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "Soins", href: "/soins" },
  { label: "\u00C0 propos", href: "/a-propos" },
  { label: "Rendez-vous", href: "/rendez-vous" },
  { label: "Contact", href: "/contact" },
];

const hours = [
  { days: "Lun-Ven", time: "08:00 - 19:00" },
  { days: "Samedi", time: "08:00 - 13:00" },
  { days: "Dimanche", time: "Ferm\u00E9" },
];

export function Footer() {
  return (
    <footer className="bg-[hsl(var(--foreground))] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Cabinet */}
          <div>
            <p className="text-lg font-semibold">Adem Kaddour</p>
            <p className="mt-1 text-sm text-white/70">Kin\u00E9sith\u00E9rapeute</p>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Votre sant\u00E9, notre priorit\u00E9. Cabinet de kin\u00E9sith\u00E9rapie \u00E0
              Couvin.
            </p>
          </div>

          {/* Column 2 — Navigation */}
          <div>
            <h3 className="mb-4 font-semibold">Navigation</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Horaires */}
          <div>
            <h3 className="mb-4 font-semibold">Horaires</h3>
            <ul className="space-y-2">
              {hours.map((entry) => (
                <li key={entry.days} className="flex justify-between text-sm text-white/70">
                  <span>{entry.days}</span>
                  <span>{entry.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="mb-4 font-semibold">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+32060215298"
                  className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                  aria-label="Appeler le cabinet au +32 (0)60 21 52 98"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>+32 (0)60 21 52 98</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@ademkaddour.be"
                  className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                  aria-label="Envoyer un email a contact@ademkaddour.be"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>contact@ademkaddour.be</span>
                </a>
              </li>
              <li>
                <span className="inline-flex items-center gap-2 text-sm text-white/70">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Couvin, Belgique</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-white/70">
              © 2026 Adem Kaddour. Tous droits réservés.
            </p>
            <div className="flex gap-6">
              <Link
                href="/legal"
                className="text-sm text-white/70 transition-colors hover:text-white"
              >
                Mentions légales
              </Link>
              <Link
                href="/privacy"
                className="text-sm text-white/70 transition-colors hover:text-white"
              >
                Politique de confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
