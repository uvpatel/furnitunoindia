import type { Transition, Variants } from "motion/react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const TESTIMONIAL_AUTOPLAY_MS = 7500;

export function getQuickTransition(reducedMotion: boolean): Transition {
  return reducedMotion
    ? { duration: 0.01 }
    : { duration: 0.28, ease: EDITORIAL_EASE };
}

export const sectionHeaderVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.54,
      ease: EDITORIAL_EASE,
    },
  },
};

export const sceneFrameVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    scale: 1.04,
    x: direction >= 0 ? 16 : -16,
  }),
  center: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: {
      opacity: { duration: 0.36, ease: EDITORIAL_EASE },
      scale: { duration: 0.68, ease: EDITORIAL_EASE },
      x: { duration: 0.46, ease: EDITORIAL_EASE },
    },
  },
  exit: (direction: number) => ({
    opacity: 0,
    scale: 0.99,
    x: direction >= 0 ? -12 : 12,
    transition: {
      duration: 0.15,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const quoteContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.012,
      delayChildren: 0.03,
    },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: {
      duration: 0.14,
      ease: EDITORIAL_EASE,
    },
  },
};

export const quoteWordVariants: Variants = {
  hidden: {
    opacity: 0.14,
    y: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.34,
      ease: EDITORIAL_EASE,
    },
  },
};

export const authorSlideVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    y: direction >= 0 ? 10 : -10,
  }),
  center: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      delay: 0.06,
      ease: EDITORIAL_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: {
      duration: 0.14,
      ease: EDITORIAL_EASE,
    },
  },
};
