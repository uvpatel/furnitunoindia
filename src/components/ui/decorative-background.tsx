import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type DecorativeBackgroundVariant =
  | "top-right"
  | "bottom-left"
  | "top-left"
  | "bottom-right"
  | "center-right"
  | "center-left";

export type DecorativeBackgroundSize = "sm" | "md" | "lg";

interface DecorativeBackgroundProps {
  variant?: DecorativeBackgroundVariant;
  size?: DecorativeBackgroundSize;
  opacity?: number;
  hideOnMobile?: boolean;
  className?: string;
}

/**
 * Each variant positions `/pattern.svg` (1247.2 × 870.2) inside quiet
 * whitespace zones. Combined with the radial edge-fading mask on
 * `.bp-pattern-layer`, all four edges dissolve naturally into the background
 * with no hard clipping or rectangular boundaries.
 */
const VARIANT_CLASSES: Record<DecorativeBackgroundVariant, string> = {
  "top-right": "top-0 right-0 translate-x-[12%] -translate-y-[8%] rotate-180",
  "bottom-left": "bottom-0 left-0 -translate-x-[12%] translate-y-[8%]",
  "top-left": "top-0 left-0 -translate-x-[12%] -translate-y-[8%] -scale-y-100",
  "bottom-right":
    "bottom-0 right-0 translate-x-[12%] translate-y-[8%] -scale-x-100",
  "center-right":
    "top-1/2 right-0 translate-x-[14%] -translate-y-1/2 rotate-180",
  "center-left": "top-1/2 left-0 -translate-x-[14%] -translate-y-1/2",
};

const SIZE_CLASSES: Record<DecorativeBackgroundSize, string> = {
  sm: "w-[280px] sm:w-[360px] md:w-[460px] lg:w-[560px]",
  md: "w-[320px] sm:w-[440px] md:w-[580px] lg:w-[720px]",
  lg: "w-[360px] sm:w-[500px] md:w-[700px] lg:w-[880px]",
};

/**
 * Pure-CSS decorative background layer rendering `/pattern.svg` exclusively
 * in empty whitespace with smooth CSS-masked edge fading.
 */
export function DecorativeBackground({
  variant = "top-right",
  size = "md",
  opacity,
  hideOnMobile = false,
  className,
}: DecorativeBackgroundProps) {
  const customStyle =
    opacity !== undefined
      ? ({ "--pattern-custom-opacity": String(opacity) } as CSSProperties)
      : undefined;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden",
        hideOnMobile && "hidden md:block",
        className
      )}
    >
      <div
        style={customStyle}
        className={cn(
          "bp-pattern-layer absolute aspect-[1247/870]",
          SIZE_CLASSES[size],
          VARIANT_CLASSES[variant]
        )}
      />
    </div>
  );
}
