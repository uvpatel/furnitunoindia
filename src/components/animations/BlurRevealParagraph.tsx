"use client";

import { memo } from "react";
import { BlurReveal, type BlurRevealProps } from "./BlurReveal";

export type BlurRevealParagraphProps = Omit<
  BlurRevealProps,
  "as" | "variant"
> & {
  as?: "p" | "div" | "span";
};

/**
 * Initial-load / mount-only subtle staggered word-by-word blur-to-focus reveal
 * calibrated for body text, descriptions, and editorial paragraphs.
 */
function BlurRevealParagraphBase({
  as = "p",
  tier = "section",
  ...rest
}: BlurRevealParagraphProps) {
  return (
    <BlurReveal
      as={as}
      variant="paragraph"
      tier={tier}
      {...rest}
    />
  );
}

export const BlurRevealParagraph = memo(BlurRevealParagraphBase);
