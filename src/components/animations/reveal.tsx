"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  DURATION,
  EASE_EXIT,
  EASE_OUT,
  VIEWPORT_ONCE,
} from "./motion-tokens";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
  duration?: number;
  ease?: readonly [number, number, number, number];
  exitY?: number;
  exitScale?: number;
  exitDuration?: number;
  viewportAmount?: number;
}

/**
 * Editorial section reveal with viewport-once triggering, exit support, and reduced-motion fallback.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  scale = 1,
  duration = DURATION.editorial,
  ease = EASE_OUT,
  exitY = 16,
  exitScale = 1,
  exitDuration = 0.32,
  viewportAmount = VIEWPORT_ONCE.amount,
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
      exit={
        reduceMotion
          ? { opacity: 0, transition: { duration: 0.15 } }
          : {
              opacity: 0,
              y: exitY,
              scale: exitScale,
              transition: { duration: exitDuration, ease: EASE_EXIT },
            }
      }
      viewport={{ once: true, amount: viewportAmount }}
      transition={{
        duration: reduceMotion ? 0.2 : duration,
        delay: reduceMotion ? 0 : delay / 1000,
        ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
