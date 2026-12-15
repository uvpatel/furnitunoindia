"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { createStaggerItemVariants } from "./motion-tokens";

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  distance?: number;
}

/**
 * Child item paired with StaggerContainer for crisp cascading grids and lists.
 */
export function StaggerItem({
  children,
  className,
  distance = 18,
}: StaggerItemProps) {
  const reduceMotion = useReducedMotion();
  const variants = createStaggerItemVariants(reduceMotion, distance);

  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  );
}
