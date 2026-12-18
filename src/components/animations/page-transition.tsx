"use client";

import { useEffect, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { DURATION, EASE_OUT } from "./motion-tokens";

let hasHydratedOnce = false;

/**
 * Smooth, non-blocking route entrance used by app/template.tsx.
 * Skips opacity-0 initial state on first SSR paint so LCP renders immediately,
 * while preserving subtle transitions on client-side route navigations.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const isClientNavigation = hasHydratedOnce;

  useEffect(() => {
    hasHydratedOnce = true;
  }, []);

  if (!isClientNavigation) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0.96 } : { opacity: 0.92, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0.12 : DURATION.ui,
        ease: EASE_OUT,
      }}
    >
      {children}
    </motion.div>
  );
}
