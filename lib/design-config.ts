/**
 * Design configuration — resolved values from the design system.
 * Generated from the corporate archetype.
 * Import this to make layout/style decisions at runtime.
 */

export const designConfig = {
  archetype: "corporate",

  typography: {
    headingFont: "sans" as "sans" | "serif",
  },

  layout: {
    navClasses:
      "sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[hsl(var(--border))]",
    footerClasses: "bg-[hsl(var(--foreground))] text-white",
    sectionPadding: "py-20 md:py-28",
    maxWidth: "7xl",
  },

  shape: {
    borderRadius: "11px",
  },

  shadows: {
    sm: "0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.03)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.06), 0 2px 4px -2px rgba(0, 0, 0, 0.04)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.07), 0 4px 6px -4px rgba(0, 0, 0, 0.04)",
  },

  motion: {
    durationMicro: 200,
    durationPage: 600,
    ease: [0.25, 0.46, 0.45, 0.94],
    distance: 20,
    stagger: 0.08,
  },
} as const;

export type DesignConfig = typeof designConfig;
