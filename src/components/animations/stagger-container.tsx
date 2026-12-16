"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { createStaggerContainerVariants, VIEWPORT_ONCE } from "./motion-tokens";

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerStep?: number;
  delayChildren?: number;
  exitStaggerStep?: number;
  viewportAmount?: number;
  immediate?: boolean;
}

/**
 * Coordinates sequential child reveals once on mount or viewport entry, with reverse-stagger exit support.
 */
export function StaggerContainer({
  children,
  className,
  staggerStep = 0.055,
  delayChildren = 0.04,
  exitStaggerStep = 0.06,
  viewportAmount = VIEWPORT_ONCE.amount,
  immediate = false,
}: StaggerContainerProps) {
  const reduceMotion = useReducedMotion();
  const variants = createStaggerContainerVariants(
    reduceMotion,
    staggerStep,
    delayChildren,
    exitStaggerStep
  );

  if (immediate) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={variants}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      exit="exit"
      viewport={{ once: true, amount: viewportAmount }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
