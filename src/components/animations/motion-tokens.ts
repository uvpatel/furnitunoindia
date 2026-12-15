import type { Transition, Variants } from "motion/react";

/**
 * Centralized Furnituno motion tokens calibrated for editorial furniture UX.
 * Curves match the CSS tokens in globals.css (--ease-out, --ease-in-out, --ease-drawer).
 */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const DURATION = {
  press: 0.14,
  fast: 0.18,
  ui: 0.24,
  panel: 0.36,
  panelExit: 0.24,
  editorial: 0.56,
} as const;

export const SPRING_TACTILE: Transition = {
  type: "spring",
  duration: 0.35,
  bounce: 0.18,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.08,
} as const;

export function createStaggerContainerVariants(
  reduceMotion: boolean | null,
  staggerStep = 0.055,
  delayChildren = 0.04
): Variants {
  if (reduceMotion) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.18 },
      },
    };
  }

  return {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerStep,
        delayChildren,
      },
    },
  };
}

export function createStaggerItemVariants(
  reduceMotion: boolean | null,
  distance = 18
): Variants {
  if (reduceMotion) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.2 },
      },
    };
  }

  return {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: EASE_OUT,
      },
    },
  };
}
