"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { createStaggerItemVariants } from "./motion-tokens";

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  distance?: number;
  scale?: number;
  duration?: number;
  ease?: readonly [number, number, number, number];
  exitDistance?: number;
  exitScale?: number;
  exitDuration?: number;
}

/**
 * Child item paired with StaggerContainer for crisp cascading grids and lists.
 */
export function StaggerItem({
  children,
  className,
  distance = 18,
  scale,
  duration,
  ease,
  exitDistance,
  exitScale,
  exitDuration,
}: StaggerItemProps) {
  const reduceMotion = useReducedMotion();
  const variants = createStaggerItemVariants(reduceMotion, distance, {
    initialScale: scale,
    duration,
    ease,
    exitDistance,
    exitScale,
    exitDuration,
  });

  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  );
}
