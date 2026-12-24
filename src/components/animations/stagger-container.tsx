"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import {
  createStaggerContainerVariants,
  VIEWPORT_ONCE,
  useSafeReducedMotion,
} from "./motion-tokens";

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
 * Coordinates sequential child reveals once on mount, with reverse-stagger exit support.
 */
export function StaggerContainer({
  children,
  className,
  staggerStep = 0.055,
  delayChildren = 0.04,
  exitStaggerStep = 0.06,
}: StaggerContainerProps) {
  const reduceMotion = useSafeReducedMotion();
  void VIEWPORT_ONCE;
  const variants = createStaggerContainerVariants(
    reduceMotion,
    staggerStep,
    delayChildren,
    exitStaggerStep
  );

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
