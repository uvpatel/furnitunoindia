"use client";

import {
  ScrollRevealText,
  type ScrollRevealTextProps,
} from "./scroll-reveal-text";

export type ScrollRevealHeadingProps = Omit<ScrollRevealTextProps, "as"> & {
  as?: "h1" | "h2" | "h3" | "h4";
};

/**
 * Scroll-linked blur-to-focus reveal tuned for editorial headings and display
 * statements.
 */
export function ScrollRevealHeading({
  as = "h2",
  intensity = "medium",
  offset = ["start 0.9", "start 0.4"],
  duration = 0.5,
  ...rest
}: ScrollRevealHeadingProps) {
  return (
    <ScrollRevealText
      as={as}
      intensity={intensity}
      offset={offset}
      duration={duration}
      {...rest}
    />
  );
}
