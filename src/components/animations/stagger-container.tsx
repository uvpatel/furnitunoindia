"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { createStaggerContainerVariants, VIEWPORT_ONCE } from "./motion-tokens";

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerStep?: number;
  delayChildren?: number;
  immediate?: boolean;
}

/**
 * Coordinates sequential child reveals once on mount or viewport entry.
 */
export function StaggerContainer({
  children,
  className,
  staggerStep = 0.055,
  delayChildren = 0.04,
  immediate = false,
}: StaggerContainerProps) {
  const reduceMotion = useReducedMotion();
  const variants = createStaggerContainerVariants(
    reduceMotion,
    staggerStep,
    delayChildren
  );

  if (immediate) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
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
      viewport={VIEWPORT_ONCE}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
