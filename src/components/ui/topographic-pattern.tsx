import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type TopographicVariant = "landmass" | "ridge" | "cluster";
export type PatternBreakpoint = "sm" | "md" | "lg" | "xl" | "2xl";

type PatternSize =
  | number
  | string
  | { width: CSSProperties["width"]; height: CSSProperties["height"] };

export interface TopographicPatternProps {
  variant?: TopographicVariant;
  size?: PatternSize;
  opacity?: number;
  strokeColor?: string;
  rotation?: number;
  position?: string | CSSProperties;
  contourCount?: number;
  seed?: number;
  hideBelow?: PatternBreakpoint;
  className?: string;
}

interface Formation {
  centerX: number;
  centerY: number;
  radiusX: number;
  radiusY: number;
  contours: number;
  seed: number;
}

const HIDE_BELOW_CLASSES: Record<PatternBreakpoint, string> = {
  sm: "hidden sm:block",
  md: "hidden md:block",
  lg: "hidden lg:block",
  xl: "hidden xl:block",
  "2xl": "hidden 2xl:block",
};

function createRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function smoothClosedPath(points: { x: number; y: number }[]) {
  const format = (value: number) => value.toFixed(1);
  let path = `M ${format(points[0].x)} ${format(points[0].y)}`;

  points.forEach((point, index) => {
    const previous = points[(index - 1 + points.length) % points.length];
    const next = points[(index + 1) % points.length];
    const following = points[(index + 2) % points.length];
    const controlOne = {
      x: point.x + (next.x - previous.x) / 6,
      y: point.y + (next.y - previous.y) / 6,
    };
    const controlTwo = {
      x: next.x - (following.x - point.x) / 6,
      y: next.y - (following.y - point.y) / 6,
    };

    path += ` C ${format(controlOne.x)} ${format(controlOne.y)}, ${format(controlTwo.x)} ${format(controlTwo.y)}, ${format(next.x)} ${format(next.y)}`;
  });

  return `${path} Z`;
}

function createFormationPaths({
  centerX,
  centerY,
  radiusX,
  radiusY,
  contours,
  seed,
}: Formation) {
  const random = createRandom(seed);
  const phase = random() * Math.PI * 2;
  const secondPhase = random() * Math.PI * 2;
  const thirdPhase = random() * Math.PI * 2;
  const fourthPhase = random() * Math.PI * 2;
  const pointsPerContour = 36;

  return Array.from({ length: contours }, (_, contourIndex) => {
    const inset = (contourIndex + 1) / (contours + 1);
    const scale = 1 - inset * 0.84;
    const centerDrift = (inset - 0.5) * 13;
    const points = Array.from({ length: pointsPerContour }, (_, pointIndex) => {
      const angle = (pointIndex / pointsPerContour) * Math.PI * 2;
      const warpedAngle =
        angle + Math.sin(angle * 2 + phase) * 0.075 + Math.cos(angle * 3 + secondPhase) * 0.035;
      const broadBends =
        1 +
        Math.sin(angle * 2 + secondPhase) * 0.2 +
        Math.cos(angle * 3 + phase) * 0.14 +
        Math.sin(angle * 5 + thirdPhase) * 0.085;
      const finerBends =
        1 +
        Math.sin(angle * 4 + fourthPhase + contourIndex * 0.16) * 0.018 +
        Math.cos(angle * 6 + thirdPhase - contourIndex * 0.12) * 0.012;

      return {
        x:
          centerX +
          centerDrift +
          Math.cos(warpedAngle) * radiusX * scale * broadBends * finerBends,
        y:
          centerY -
          centerDrift * 0.45 +
          Math.sin(warpedAngle) * radiusY * scale * broadBends * finerBends,
      };
    });

    return {
      d: smoothClosedPath(points),
      isDeep: contourIndex >= Math.floor(contours * 0.65),
    };
  });
}

function getFormations(
  variant: TopographicVariant,
  seed: number,
  contourCount: number
): Formation[] {
  const random = createRandom(seed ^ 0x41c64e6d);
  const centerX = 270 + random() * 100;
  const centerY = 205 + random() * 110;

  if (variant === "ridge") {
    const vertical = seed % 2 !== 0;
    return [
      {
        centerX,
        centerY,
        radiusX: vertical ? 135 : 275,
        radiusY: vertical ? 255 : 132,
        contours: contourCount,
        seed,
      },
    ];
  }

  const main: Formation = {
    centerX,
    centerY,
    radiusX: 230 + random() * 30,
    radiusY: 190 + random() * 24,
    contours: contourCount,
    seed,
  };

  if (variant === "landmass") {
    return [main];
  }

  return [
    main,
    {
      centerX: 440 + random() * 55,
      centerY: 135 + random() * 80,
      radiusX: 92 + random() * 24,
      radiusY: 72 + random() * 20,
      contours: Math.max(7, Math.round(contourCount * 0.65)),
      seed: seed + 733,
    },
  ];
}

function getSizeStyle(size: PatternSize): CSSProperties {
  if (typeof size === "object") {
    return { width: size.width, height: size.height };
  }

  const dimension = typeof size === "number" ? `${size}px` : size;
  return { width: dimension, height: dimension };
}

export function TopographicPattern({
  variant = "landmass",
  size = "clamp(220px, 42vw, 580px)",
  opacity = 0.14,
  strokeColor = "var(--pattern-color)",
  rotation = 0,
  position,
  contourCount = 12,
  seed = 1,
  hideBelow,
  className,
}: TopographicPatternProps) {
  const normalizedContourCount = Math.min(16, Math.max(7, Math.round(contourCount)));
  const positionClass = typeof position === "string" ? position : undefined;
  const positionStyle: CSSProperties =
    typeof position === "object" && position !== null ? position : {};
  const style: CSSProperties = {
    ...positionStyle,
    ...getSizeStyle(size),
    opacity,
  };
  const formations = getFormations(variant, seed, normalizedContourCount);

  return (
    <div
      aria-hidden="true"
      style={style}
      className={cn(
        "pointer-events-none absolute -z-10 select-none",
        hideBelow && HIDE_BELOW_CLASSES[hideBelow],
        positionClass,
        className
      )}
    >
      <svg
        className="topographic-pattern"
        viewBox="0 0 640 520"
        width="100%"
        height="100%"
        fill="none"
        aria-hidden="true"
        focusable="false"
        style={{ color: strokeColor }}
      >
        <g transform={rotation ? `rotate(${rotation} 320 260)` : undefined}>
          {formations.map((formation, formationIndex) => (
            <g
              key={`formation-${formationIndex}`}
              className={
                formationIndex > 0 ? "topographic-formation--secondary" : undefined
              }
            >
              {createFormationPaths(formation).map(({ d, isDeep }, contourIndex) => (
                <path
                  key={`${formationIndex}-${contourIndex}`}
                  d={d}
                  stroke="currentColor"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  className={isDeep ? "topographic-contour--deep" : undefined}
                />
              ))}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
