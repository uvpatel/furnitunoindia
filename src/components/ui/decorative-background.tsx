import { cn } from "@/lib/utils";
import {
  TopographicPattern,
  type TopographicVariant,
} from "@/components/ui/topographic-pattern";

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
  seed?: number;
  className?: string;
}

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
  sm: "clamp(240px, 38vw, 560px)",
  md: "clamp(280px, 46vw, 720px)",
  lg: "clamp(320px, 56vw, 880px)",
};

const PATTERN_VARIANTS: Record<
  DecorativeBackgroundVariant,
  { geometry: TopographicVariant; seed: number }
> = {
  "top-right": { geometry: "cluster", seed: 3191 },
  "bottom-left": { geometry: "ridge", seed: 8243 },
  "top-left": { geometry: "landmass", seed: 4597 },
  "bottom-right": { geometry: "cluster", seed: 6929 },
  "center-right": { geometry: "ridge", seed: 1733 },
  "center-left": { geometry: "landmass", seed: 9403 },
};

/**
 * Places a seeded topographic composition in a page's quiet edge whitespace.
 */
export function DecorativeBackground({
  variant = "top-right",
  size = "md",
  opacity,
  hideOnMobile = false,
  seed,
  className,
}: DecorativeBackgroundProps) {
  const { geometry, seed: defaultSeed } = PATTERN_VARIANTS[variant];

  return (
    <TopographicPattern
      variant={geometry}
      position={VARIANT_CLASSES[variant]}
      size={SIZE_CLASSES[size]}
      opacity={opacity ?? 0.12}
      contourCount={12}
      seed={seed ?? defaultSeed}
      hideBelow={hideOnMobile ? "md" : undefined}
      className={cn(hideOnMobile && "hidden md:block", className)}
    />
  );
}
