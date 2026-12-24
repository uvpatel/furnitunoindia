"use client";

import React, { useId, useState } from "react";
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

interface MaskStroke {
  d: string;
  strokeWidth?: number;
  subDelay?: number;
}

interface LetterDef {
  id: string;
  element: React.ReactNode;
  strokes: readonly MaskStroke[];
}

const LETTERS: readonly LetterDef[] = [
  {
    id: "f",
    element: (
      <path d="M308.4 497.8h-7c-7.4 0-13.4-6-13.4-13.4s6-13.4 13.4-13.4h93.9v-31.5h-100.4c-20.1 0-37.2 13.2-42.9 31.5-1.3 4.2-2 8.7-2 13.4s.7 9.2 2 13.4c5.3 16.8 20.2 29.4 38.3 31.3v.2c-.1 0-18.2 31.4-18.2 31.4h42.1l18.1-31.4h63.1v-31.5h-86.9Z" />
    ),
    strokes: [
      { d: "M 397 455.25 H 301 A 29 29 0 0 0 301 513.5 H 397", strokeWidth: 46 },
      { d: "M 314 514 L 291 563", strokeWidth: 48, subDelay: 0.06 },
    ],
  },
  {
    id: "u1",
    element: (
      <path d="M540.6 560.7c1.4 0 2.7-.1 4.1-.3 3.9-.7 7.6-1.9 11.1-3.5 14.9-7 25.2-22.2 25.2-39.7v-77.7h-38.5v74.2c0 8.7-7.1 15.8-15.8 15.8h-57.1c-8.7 0-15.8-7.1-15.8-15.8v-74.2h-38.5v77.7c0 15.1 7.6 28.5 19.3 36.4 5 3.4 10.8 5.8 17 6.9 1.3.2 2.6.3 4 .3h85.1Z" />
    ),
    strokes: [
      {
        d: "M 436.5 438 V 513.5 Q 436.5 545 469.5 545 H 527 Q 561.7 545 561.7 513.5 V 438",
        strokeWidth: 48,
      },
    ],
  },
  {
    id: "r",
    element: (
      <path d="M687.8 497.8h7c7.4 0 13.4-6 13.4-13.4s-6-13.4-13.4-13.4h-93.9v-31.5h100.4c20.1 0 37.2 13.2 42.9 31.5 1.3 4.2 2 8.7 2 13.4s-.7 9.2-2 13.4c-5.3 16.8-20.2 29.4-38.3 31.3v.2c.1 0 18.2 31.4 18.2 31.4h-42.1l-18.1-31.4h-63.1v-31.5h86.9Z" />
    ),
    strokes: [
      { d: "M 599 455.25 H 695 A 29 29 0 0 1 695 513.5 H 599", strokeWidth: 46 },
      { d: "M 682 514 L 705 563", strokeWidth: 48, subDelay: 0.06 },
    ],
  },
  {
    id: "n1",
    element: (
      <polygon points="895.7 439.5 895.7 511.2 804.6 440.1 804.6 439.5 803.9 439.5 790.9 439.5 766.1 439.5 766.1 560.7 804.6 560.7 804.6 489 895.7 560.1 895.7 560.7 896.4 560.7 909.4 560.7 934.2 560.7 934.2 439.5 895.7 439.5" />
    ),
    strokes: [{ d: "M 785.3 561 V 439 L 915 561 V 439", strokeWidth: 58 }],
  },
  {
    id: "i",
    element: <rect x="954.1" y="439.5" width="38.5" height="121.2" />,
    strokes: [{ d: "M 973.35 438 V 562", strokeWidth: 44 }],
  },
  {
    id: "t",
    element: (
      <polygon points="1126.5 439.5 1089.3 439.5 1012.6 439.5 1012.6 471.7 1077.5 471.7 1045.1 560.7 1082.4 560.7 1114.8 471.7 1177.9 471.7 1177.9 439.5 1126.5 439.5" />
    ),
    strokes: [
      { d: "M 1011 455.6 H 1179", strokeWidth: 44 },
      { d: "M 1096 455.6 L 1063 562", strokeWidth: 46, subDelay: 0.06 },
    ],
  },
  {
    id: "u2",
    element: (
      <path d="M1323.2 560.5c1.4 0 2.7-.1 4.1-.3 3.9-.7 7.6-1.9 11.1-3.5 14.9-7 25.2-22.2 25.2-39.7v-77.7h-38.5v74.2c0 8.7-7.1 15.8-15.8 15.8h-57.1c-8.7 0-15.8-7.1-15.8-15.8v-74.2h-38.5v77.7c0 15.1 7.6 28.5 19.3 36.4 5 3.4 10.8 5.8 17 6.9 1.3.2 2.6.3 4 .3h85.1Z" />
    ),
    strokes: [
      {
        d: "M 1219 438 V 513.5 Q 1219 545 1252 545 H 1310 Q 1344.3 545 1344.3 513.5 V 438",
        strokeWidth: 48,
      },
    ],
  },
  {
    id: "n2",
    element: (
      <polygon points="1513 439.5 1513 511.2 1421.9 440.1 1421.9 439.5 1421.2 439.5 1408.2 439.5 1383.4 439.5 1383.4 560.7 1421.9 560.7 1421.9 489 1513 560.1 1513 560.7 1513.7 560.7 1526.7 560.7 1551.5 560.7 1551.5 439.5 1513 439.5" />
    ),
    strokes: [{ d: "M 1402.6 561 V 439 L 1532.3 561 V 439", strokeWidth: 58 }],
  },
  {
    id: "o",
    element: (
      <path d="M1571.4 500.4c0-8.1 1.1-15.8 3.2-23.2 2.1-7.4 5.6-13.8 10.5-19.4 4.8-5.6 11.1-10.1 18.8-13.4 7.7-3.3 17.2-5 28.4-5h56.3c11 0 20.4 1.7 28.2 5.1 7.8 3.4 14.1 7.9 19 13.5 4.9 5.6 8.5 12.1 10.8 19.4 2.3 7.4 3.4 15 3.4 23s-1.1 15.6-3.4 22.9c-2.3 7.3-5.8 13.7-10.8 19.3-4.9 5.6-11.3 10-19 13.2-7.8 3.3-17.1 4.9-28.2 4.9h-56.3c-11.2 0-20.7-1.6-28.4-4.9-7.7-3.3-14-7.6-18.8-13.1-4.8-5.5-8.3-11.9-10.5-19.2-2.2-7.3-3.2-15-3.2-23.1Zm37.8-.2c0 3.8.4 7.5 1.3 10.9.9 3.5 2.5 6.6 5 9.3 2.4 2.7 5.7 4.8 9.8 6.4 4.1 1.6 9.4 2.4 15.9 2.4h38.9c6.3 0 11.5-.8 15.7-2.4 4.2-1.6 7.5-3.7 9.9-6.4 2.4-2.7 4.1-5.8 5.1-9.3 1-3.5 1.5-7.1 1.5-10.9s-.5-7.5-1.5-10.9c-1-3.5-2.7-6.6-5.1-9.3-2.4-2.7-5.7-4.9-9.9-6.5-4.2-1.6-9.4-2.4-15.7-2.4h-38.9c-6.5 0-11.8.8-15.9 2.4-4.1 1.6-7.3 3.7-9.8 6.4-2.4 2.7-4.1 5.8-5 9.3-.9 3.5-1.3 7.2-1.3 11Z" />
    ),
    strokes: [
      {
        d: "M 1660.7 455.3 H 1689 Q 1731.1 455.3 1731.1 500.2 Q 1731.1 545 1689 545 H 1632.3 Q 1590.3 545 1590.3 500.2 Q 1590.3 455.3 1632.3 455.3 Z",
        strokeWidth: 50,
      },
    ],
  },
];

const STAGGER_SECONDS = 0.12;
const STROKE_DURATION = 0.8;

/**
 * Line-drawing reveal of the exact FURNITUNO wordmark from FT Logo-01.svg.
 * Uses per-letter centre-line stroke masks so the final wordmark matches the
 * brand artwork pixel-for-pixel, plays on mount or inView, replays on click,
 * and shows the finished logo immediately when prefers-reduced-motion is set.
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
  const uid = useId().replace(/:/g, "");
  const reduceMotion = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);
  const useViewportTrigger =
    trigger === "inView" && replayKey === 0 && !reduceMotion;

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
        viewBox="248 438 1504 126"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : ariaLabel}
        aria-hidden={decorative ? true : undefined}
        className="block h-auto w-full"
        preserveAspectRatio="xMinYMid meet"
      >
        <defs>
          {LETTERS.map((letter, letterIdx) => (
            <mask
              key={letter.id}
              id={`ft-mask-${uid}-${letter.id}`}
              maskUnits="userSpaceOnUse"
              x="240"
              y="430"
              width="1520"
              height="142"
            >
              {letter.strokes.map((stroke, strokeIdx) => {
                const delay =
                  letterIdx * STAGGER_SECONDS + (stroke.subDelay ?? 0);

                return (
                  <motion.path
                    key={`${letter.id}-${strokeIdx}`}
                    d={stroke.d}
                    fill="none"
                    stroke="white"
                    strokeWidth={stroke.strokeWidth ?? 48}
                    strokeLinecap="square"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={
                      useViewportTrigger
                        ? undefined
                        : { pathLength: 1, opacity: 1 }
                    }
                    whileInView={
                      useViewportTrigger
                        ? { pathLength: 1, opacity: 1 }
                        : undefined
                    }
                    viewport={
                      useViewportTrigger
                        ? { once: true, amount: 0.2 }
                        : undefined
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
            </mask>
          ))}
        </defs>

        <g fill={color ?? "currentColor"}>
          {LETTERS.map((letter) => (
            <g key={letter.id} mask={`url(#ft-mask-${uid}-${letter.id})`}>
              {letter.element}
            </g>
          ))}
        </g>
      </svg>
    </span>
  );
}
