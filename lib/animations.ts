const ease = [0.25, 0.46, 0.45, 0.94] as const;

export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 600 / 1000, ease },
  },
} as const;

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
} as const;

export const fadeInScale = {
  hidden: { opacity: 0, y: Math.round(20 * 0.8), scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 600 / 1000, ease },
  },
} as const;

export const fadeInLeft = {
  hidden: { opacity: 0, x: -Math.round(20 * 0.4) },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: (600 / 1000) * 0.8, ease },
  },
} as const;

export const sectionVariants = {
  hidden: { opacity: 0, y: Math.round(20 * 0.8) },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 600 / 1000, ease },
  },
} as const;
