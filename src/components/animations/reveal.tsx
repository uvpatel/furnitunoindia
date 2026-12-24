"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import {
  DURATION,
  EASE_EXIT,
  EASE_OUT,
  VIEWPORT_ONCE,
  useSafeReducedMotion,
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
 * Editorial section reveal with mount-only triggering, exit support, and reduced-motion fallback.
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
}: RevealProps) {
  const reduceMotion = useSafeReducedMotion();
  void VIEWPORT_ONCE;

  return (
    <motion.div
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y, scale: scale === 1 ? 1 : scale }
      }
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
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
