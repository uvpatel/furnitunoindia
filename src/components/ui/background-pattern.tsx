import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type PatternId = "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08";

export type PatternPosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "center"
  | "custom";

export type PatternSize = "small" | "medium" | "large" | "oversized";

export type PatternMirror = "none" | "x" | "y" | "both";

export type PatternTone = "auto" | "light" | "dark";

export interface BackgroundPatternProps {
  /** Which topographic SVG asset under /public/images/patterns/ to render. */
  pattern?: PatternId;
  /** Preset corner/center placement, or "custom" when positioning via className. */
  position?: PatternPosition;
  /** Responsive footprint of the decorative pattern layer. */
  size?: PatternSize;
  /** Opacity between 0 and 1 (recommended 0.10 - 0.24). */
  opacity?: number;
  /** Optional rotation in degrees. */
  rotate?: number;
  /** Optional horizontal/vertical mirroring. */
  mirror?: PatternMirror;
  /** Stroke color adaptation: "auto" follows light/dark theme, "dark" forces light strokes for dark surfaces. */
  tone?: PatternTone;
  /** Hide on small mobile viewports when whitespace is tight. */
  hideOnMobile?: boolean;
  /** Additional positioning, sizing, or responsive classes. */
  className?: string;
}

const POSITION_CLASSES: Record<PatternPosition, string> = {
  "top-left": "-top-12 -left-16 sm:-top-16 sm:-left-20 lg:-top-24 lg:-left-28",
  "top-right":
    "-top-12 -right-16 sm:-top-16 sm:-right-20 lg:-top-24 lg:-right-28",
  "bottom-left":
    "-bottom-12 -left-16 sm:-bottom-16 sm:-left-20 lg:-bottom-24 lg:-left-28",
  "bottom-right":
    "-bottom-12 -right-16 sm:-bottom-16 sm:-right-20 lg:-bottom-24 lg:-right-28",
  center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
  custom: "",
};

const SIZE_CLASSES: Record<PatternSize, string> = {
  small: "w-[260px] h-[182px] sm:w-[360px] sm:h-[252px] lg:w-[440px] lg:h-[308px]",
  medium:
    "w-[340px] h-[238px] sm:w-[500px] sm:h-[350px] lg:w-[660px] lg:h-[462px]",
  large:
    "w-[420px] h-[294px] sm:w-[660px] sm:h-[462px] lg:w-[920px] lg:h-[644px]",
  oversized:
    "w-[500px] h-[350px] sm:w-[820px] sm:h-[574px] lg:w-[1160px] lg:h-[812px]",
};

const TONE_CLASSES: Record<PatternTone, string> = {
  auto: "text-[#151311] dark:text-[#f4efe8]",
  light: "text-[#151311]",
  dark: "text-[#f4efe8]",
};

function buildTransform(rotate?: number, mirror: PatternMirror = "none"): string | undefined {
  const parts: string[] = [];
  if (mirror === "x" || mirror === "both") parts.push("scaleX(-1)");
  if (mirror === "y" || mirror === "both") parts.push("scaleY(-1)");
  if (typeof rotate === "number" && rotate !== 0) parts.push(`rotate(${rotate}deg)`);
  return parts.length > 0 ? parts.join(" ") : undefined;
}

/**
 * Pure-CSS decorative topographic contour layer.
 * Uses CSS mask-image + currentColor so every SVG adapts cleanly to light/dark surfaces
 * with zero client-side JavaScript and zero interaction interference.
 */
export function BackgroundPattern({
  pattern = "01",
  position = "top-right",
  size = "large",
  opacity = 0.14,
  rotate,
  mirror = "none",
  tone = "auto",
  hideOnMobile = false,
  className,
}: BackgroundPatternProps) {
  const src = `/images/patterns/pattern-${pattern}.svg`;
  const transform = buildTransform(rotate, mirror);

  const maskStyle: CSSProperties = {
    opacity,
    transform,
    WebkitMaskImage: `url(${src})`,
    maskImage: `url(${src})`,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    WebkitMaskSize: "contain",
    maskSize: "contain",
    backgroundColor: "currentColor",
  };

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none absolute z-0",
        hideOnMobile && "hidden sm:block",
        POSITION_CLASSES[position],
        SIZE_CLASSES[size],
        TONE_CLASSES[tone],
        className
      )}
      style={maskStyle}
    />
  );
}
