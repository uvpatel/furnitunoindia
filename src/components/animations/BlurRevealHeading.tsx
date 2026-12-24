"use client";

import { memo } from "react";
import { BlurReveal, type BlurRevealProps } from "./BlurReveal";

export type BlurRevealHeadingProps = Omit<BlurRevealProps, "as" | "variant"> & {
  as?: "h1" | "h2" | "h3" | "h4";
};

/**
 * Initial-load / mount-only staggered word-by-word blur-to-focus reveal
 * calibrated for all editorial and display headings.
 */
function BlurRevealHeadingBase({
  as = "h2",
  tier = "section",
  ...rest
}: BlurRevealHeadingProps) {
  return (
    <BlurReveal
      as={as}
      variant="heading"
      tier={tier}
      {...rest}
    />
  );
}

export const BlurRevealHeading = memo(BlurRevealHeadingBase);
