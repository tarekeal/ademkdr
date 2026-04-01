"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/soins", label: "Soins" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;

const PHONE_NUMBER = "+32 (0)60 21 52 98";
const PHONE_TEL = "tel:+3260215298";

export function Nav() {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm"
      aria-label="Navigation principale"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col leading-tight"
            aria-label="Adem Kaddour - Accueil"
          >
            <span className="text-lg font-semibold text-primary">Adem Kaddour</span>
            <span className="text-xs text-muted-foreground">Kinésithérapeute</span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-[var(--radius)] px-3 py-2 text-sm font-medium transition-colors",
                    isActive ? "text-primary" : "text-foreground hover:text-primary"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop right side: phone + CTA */}
          <div className="hidden items-center gap-4 md:flex">
            <a
              href={PHONE_TEL}
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
              aria-label={`Appeler le ${PHONE_NUMBER}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{PHONE_NUMBER}</span>
            </a>
            <Button asChild>
              <Link href="/rendez-vous">Prendre rendez-vous</Link>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Ouvrir le menu de navigation">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="flex flex-col">
                <SheetHeader>
                  <SheetTitle className="text-left">
                    <span className="text-primary">Adem Kaddour</span>
                  </SheetTitle>
                </SheetHeader>

                <nav className="mt-6 flex flex-col gap-1" aria-label="Menu mobile">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setSheetOpen(false)}
                        className={cn(
                          "rounded-[var(--radius)] px-3 py-3 text-base font-medium transition-colors",
                          isActive
                            ? "bg-primary/5 text-primary"
                            : "text-foreground hover:bg-muted hover:text-primary"
                        )}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>

                <a
                  href={PHONE_TEL}
                  className="mt-2 flex items-center gap-2 px-3 py-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                  aria-label={`Appeler le ${PHONE_NUMBER}`}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{PHONE_NUMBER}</span>
                </a>

                <div className="mt-auto pt-6">
                  <Button asChild className="w-full">
                    <Link href="/rendez-vous" onClick={() => setSheetOpen(false)}>
                      Prendre rendez-vous
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
