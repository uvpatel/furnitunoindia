"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { DURATION, EASE_OUT } from "./motion-tokens";

/**
 * Smooth, non-blocking route entrance used by app/template.tsx.
 * Preserves Server Component boundaries across all pages.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0.16 : DURATION.ui,
        ease: EASE_OUT,
      }}
    >
      {children}
    </motion.div>
  );
}
