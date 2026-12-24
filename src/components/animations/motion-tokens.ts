import { useSyncExternalStore } from "react";
import { useReducedMotion, type Transition, type Variants } from "motion/react";

const emptySubscribe = () => () => {};

/**
 * Hydration-safe reduced-motion hook: returns false during SSR and initial
 * hydration, then reflects the user's system preference without React #418
 * mismatches or setState-in-effect cascades.
 */
export function useSafeReducedMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const hasMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  return hasMounted && Boolean(prefersReduced);
}

/**
 * Centralized Furnituno motion tokens calibrated for editorial furniture UX.
 * Curves match the CSS tokens in globals.css (--ease-out, --ease-in-out, --ease-drawer).
 */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_EXIT = [0.65, 0, 0.35, 1] as const;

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

export interface StaggerItemVariantOptions {
  initialScale?: number;
  duration?: number;
  ease?: readonly [number, number, number, number];
  exitDistance?: number;
  exitScale?: number;
  exitDuration?: number;
}

export function createStaggerContainerVariants(
  reduceMotion: boolean | null,
  staggerStep = 0.055,
  delayChildren = 0.04,
  exitStaggerStep = 0.06
): Variants {
  if (reduceMotion) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.18 },
      },
      exit: {
        opacity: 0,
        transition: { duration: 0.15 },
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
    exit: {
      opacity: 1,
      transition: {
        staggerChildren: exitStaggerStep,
        staggerDirection: -1,
      },
    },
  };
}

export function createStaggerItemVariants(
  reduceMotion: boolean | null,
  distance = 18,
  options: StaggerItemVariantOptions = {}
): Variants {
  const {
    initialScale = 1,
    duration = 0.5,
    ease = EASE_OUT,
    exitDistance = 24,
    exitScale = 0.97,
    exitDuration = 0.38,
  } = options;

  if (reduceMotion) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.2 },
      },
      exit: {
        opacity: 0,
        transition: { duration: 0.15 },
      },
    };
  }

  return {
    hidden: {
      opacity: 0,
      y: distance,
      ...(initialScale !== 1 ? { scale: initialScale } : {}),
    },
    visible: {
      opacity: 1,
      y: 0,
      ...(initialScale !== 1 ? { scale: 1 } : {}),
      transition: {
        duration,
        ease,
      },
    },
    exit: {
      opacity: 0,
      y: exitDistance,
      ...(exitScale !== 1 ? { scale: exitScale } : {}),
      transition: {
        duration: exitDuration,
        ease: EASE_EXIT,
      },
    },
  };
}
