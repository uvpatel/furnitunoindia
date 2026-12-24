"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EASE_OUT, useSafeReducedMotion } from "./motion-tokens";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
}

/**
 * Lightweight opacity + optional subtle rise entrance triggered once on mount.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.45,
  y = 0,
}: FadeInProps) {
  const reduceMotion = useSafeReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0.18 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
