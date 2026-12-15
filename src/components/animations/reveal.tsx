"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { DURATION, EASE_OUT, VIEWPORT_ONCE } from "./motion-tokens";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
}

/**
 * Editorial section reveal with viewport-once triggering and reduced-motion fallback.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  scale = 1,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y, scale: scale === 1 ? 1 : scale }
      }
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: reduceMotion ? 0.2 : DURATION.editorial,
        delay: reduceMotion ? 0 : delay / 1000,
        ease: EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
