"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface AnimatedLogoProps {
  className?: string;
  color?: string;
  barColor?: string;
  showTopBar?: boolean;
  trigger?: "mount" | "inView";
  ariaLabel?: string;
  decorative?: boolean;
}

interface LetterStroke {
  d: string;
  letterIndex: number;
  subDelay?: number;
}

const LETTER_STROKES: readonly LetterStroke[] = [
  // F — custom wide geometric rounded loop + angled lower stem
  { d: "M 50 12 H 21 A 7 7 0 0 0 21 26 H 50", letterIndex: 0 },
  { d: "M 26 26 L 18 40", letterIndex: 0, subDelay: 0.06 },
  // U
  { d: "M 62 12 V 33 Q 62 40 69 40 H 91 Q 98 40 98 33 V 12", letterIndex: 1 },
  // R
  { d: "M 109 12 H 135 A 7 7 0 0 1 135 26 H 109", letterIndex: 2 },
  { d: "M 129 26 L 139 40", letterIndex: 2, subDelay: 0.06 },
  // N
  { d: "M 156 40 V 12 L 196 40 V 12", letterIndex: 3 },
  // I
  { d: "M 216 12 V 40", letterIndex: 4 },
  // T
  { d: "M 228 12 H 275", letterIndex: 5 },
  { d: "M 253 12 L 243 40", letterIndex: 5, subDelay: 0.06 },
  // U
  { d: "M 287 12 V 33 Q 287 40 294 40 H 316 Q 323 40 323 33 V 12", letterIndex: 6 },
  // N
  { d: "M 340 40 V 12 L 377 40 V 12", letterIndex: 7 },
  // O
  {
    d: "M 414.5 12 H 425 Q 435 12 435 22 V 30 Q 435 40 425 40 H 404 Q 394 40 394 30 V 22 Q 394 12 404 12 Z",
    letterIndex: 8,
  },
];

const STAGGER_SECONDS = 0.12;
const STROKE_DURATION = 0.8;

/**
 * Line-drawing reveal of the FURNITUNO wordmark using single centre-line paths.
 * Plays once on mount, replays on click, and renders the finished logo immediately
 * when the user prefers reduced motion.
 */
export function AnimatedLogo({
  className = "w-[196px]",
  color,
  barColor = "#4a3638",
  showTopBar = true,
  trigger = "mount",
  ariaLabel = "Furnituno",
  decorative = false,
}: AnimatedLogoProps) {
  const reduceMotion = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);
  const useViewportTrigger = trigger === "inView" && replayKey === 0 && !reduceMotion;

  const handleReplay = () => {
    if (reduceMotion) return;
    setReplayKey((prev) => prev + 1);
  };

  return (
    <span
      onClick={handleReplay}
      style={color ? { color } : undefined}
      className={cn(
        "relative inline-flex flex-col select-none cursor-pointer",
        !color && "text-[#465350]",
        className
      )}
    >
      {showTopBar && (
        <motion.span
          key={`bar-${replayKey}`}
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={useViewportTrigger ? undefined : { scaleX: 1 }}
          whileInView={useViewportTrigger ? { scaleX: 1 } : undefined}
          viewport={useViewportTrigger ? { once: true, amount: 0.2 } : undefined}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: STROKE_DURATION, ease: "easeInOut" }
          }
          style={{ backgroundColor: barColor, transformOrigin: "left" }}
          className="mb-1 block h-[2px] w-full rounded-full"
        />
      )}

      <svg
        key={`svg-${replayKey}`}
        viewBox="0 0 448 48"
        fill="none"
        stroke="currentColor"
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : ariaLabel}
        aria-hidden={decorative ? true : undefined}
        className="block h-auto w-full overflow-visible"
        preserveAspectRatio="xMinYMid meet"
      >
        {LETTER_STROKES.map((stroke, idx) => {
          const delay =
            stroke.letterIndex * STAGGER_SECONDS + (stroke.subDelay ?? 0);

          return (
            <motion.path
              key={`${idx}-${stroke.d}`}
              d={stroke.d}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                useViewportTrigger ? undefined : { pathLength: 1, opacity: 1 }
              }
              whileInView={
                useViewportTrigger ? { pathLength: 1, opacity: 1 } : undefined
              }
              viewport={
                useViewportTrigger ? { once: true, amount: 0.2 } : undefined
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      pathLength: {
                        duration: STROKE_DURATION,
                        delay,
                        ease: "easeInOut",
                      },
                      opacity: {
                        duration: 0.01,
                        delay,
                      },
                    }
              }
            />
          );
        })}
      </svg>
    </span>
  );
}
