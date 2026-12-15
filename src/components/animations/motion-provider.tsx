"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/**
 * Global Motion configuration honoring system reduced-motion preferences.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.23, 1, 0.32, 1] }}>
      {children}
    </MotionConfig>
  );
}
