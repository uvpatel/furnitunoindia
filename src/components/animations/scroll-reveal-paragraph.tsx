"use client";

import {
  ScrollRevealText,
  type ScrollRevealTextProps,
} from "./scroll-reveal-text";

export type ScrollRevealParagraphProps = Omit<ScrollRevealTextProps, "as"> & {
  as?: "p" | "div" | "span";
};

/**
 * Subtle scroll-linked blur-to-focus reveal tuned for editorial paragraphs and
 * supporting descriptions.
 */
export function ScrollRevealParagraph({
  as = "p",
  intensity = "subtle",
  offset = ["start 0.92", "start 0.45"],
  duration = 0.5,
  wordOverlap = 0.65,
  ...rest
}: ScrollRevealParagraphProps) {
  return (
    <ScrollRevealText
      as={as}
      intensity={intensity}
      offset={offset}
      duration={duration}
      wordOverlap={wordOverlap}
      {...rest}
    />
  );
}
