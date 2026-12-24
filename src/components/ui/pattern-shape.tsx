import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type PatternShapeType =
  | "natural"
  | "circle"
  | "blob"
  | "arch"
  | "half-circle"
  | "quarter-corner"
  | "hexagon"
  | "diagonal-band"
  | "rounded-rect";

export type PatternBreakpoint = "sm" | "md" | "lg" | "xl" | "2xl";

export interface PatternCrop {
  /** CSS mask-position value, e.g. "50% 50%" */
  position?: string;
  /** CSS mask-size value, e.g. "contain" or "120% auto" */
  size?: string;
}

export interface PatternShapeProps {
  /** SVG asset path in `/public`, e.g. "/pattern-wood-burl.svg". */
  pattern?: string;
  shape?: PatternShapeType;
  /** Tailwind positioning classes (e.g. "top-16 -right-24") or inset values. */
  position?: string | { top?: string; right?: string; bottom?: string; left?: string };
  /** Square size string/number or explicit { width, height }. */
  size?: number | string | { width: string; height: string };
  rotation?: number;
  opacity?: number;
  crop?: PatternCrop;
  hideBelow?: PatternBreakpoint;
  drift?: boolean;
  className?: string;
}

const HIDE_BELOW_CLASSES: Record<PatternBreakpoint, string> = {
  sm: "hidden sm:block",
  md: "hidden md:block",
  lg: "hidden lg:block",
  xl: "hidden xl:block",
  "2xl": "hidden 2xl:block",
};

function getShapeGeometryStyle(shape: PatternShapeType): CSSProperties {
  switch (shape) {
    case "natural":
      return {};
    case "circle":
      return { borderRadius: "9999px" };
    case "blob":
      return { borderRadius: "62% 38% 46% 54% / 58% 44% 56% 42%" };
    case "arch":
      return { borderRadius: "9999px 9999px 0 0" };
    case "half-circle":
      return { clipPath: "ellipse(50% 100% at 50% 100%)" };
    case "quarter-corner":
      return { borderRadius: "0 0 0 100%" };
    case "hexagon":
      return {
        clipPath:
          "polygon(25% 4%, 75% 4%, 98% 50%, 75% 96%, 25% 96%, 2% 50%)",
      };
    case "diagonal-band":
      return {
        clipPath: "polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%)",
      };
    case "rounded-rect":
      return { borderRadius: "28px" };
  }
}

/**
 * Renders a crisp, unblurred wood-grain SVG pattern from `/public` tinted by
 * `--pattern-color` (`#425051` in light mode) via CSS `mask-image`.
 */
export function PatternShape({
  pattern = "/pattern.svg",
  shape = "natural",
  position,
  size = 560,
  rotation = 0,
  opacity = 0.28,
  crop,
  hideBelow,
  drift = false,
  className,
}: PatternShapeProps) {
  const positionClass = typeof position === "string" ? position : undefined;
  const positionStyle: CSSProperties =
    typeof position === "object" && position !== null ? position : {};

  const sizeStyle: CSSProperties =
    typeof size === "object"
      ? { width: size.width, height: size.height }
      : {
          width: typeof size === "number" ? `${size}px` : size,
          height: typeof size === "number" ? `${size}px` : size,
        };

  const maskPosition = crop?.position ?? "50% 50%";
  const maskSize = crop?.size ?? "contain";
  const maskUrl = `url("${pattern}")`;

  const wrapperStyle: CSSProperties = {
    ...positionStyle,
    ...sizeStyle,
    opacity,
    transform: rotation ? `rotate(${rotation}deg)` : undefined,
    ...getShapeGeometryStyle(shape),
  };

  const maskStyle: CSSProperties = {
    WebkitMaskImage: maskUrl,
    maskImage: maskUrl,
    WebkitMaskPosition: maskPosition,
    maskPosition,
    WebkitMaskSize: maskSize,
    maskSize,
  };

  return (
    <div
      aria-hidden="true"
      style={wrapperStyle}
      className={cn(
        "pointer-events-none absolute -z-10 select-none overflow-hidden",
        hideBelow && HIDE_BELOW_CLASSES[hideBelow],
        positionClass,
        className
      )}
    >
      <div
        style={maskStyle}
        className={cn(
          "bp-pattern-mask absolute inset-0",
          drift && "bp-pattern-drift"
        )}
      />
    </div>
  );
}
