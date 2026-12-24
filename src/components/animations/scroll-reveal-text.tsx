"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { EASE_EDITORIAL } from "./motion-tokens";

export type ScrollRevealIntensity = "prominent" | "medium" | "subtle";
export type ScrollRevealMode = "scroll" | "inView" | "onLoad";
export type ScrollRevealElement =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "p"
  | "span"
  | "div";

export interface ScrollRevealTextProps {
  children: ReactNode;
  as?: ScrollRevealElement;
  intensity?: ScrollRevealIntensity;
  mode?: ScrollRevealMode;
  /** Initial word opacity before reveal (defaults to 0). */
  initialOpacity?: number;
  /** Initial blur radius in px (overrides intensity preset). */
  initialBlur?: number;
  /** Initial vertical offset in em (overrides intensity preset). */
  initialY?: number;
  /** Duration in seconds for inView mode (defaults to 0.5). */
  duration?: number;
  /** Per-word stagger delay in seconds for inView mode. */
  staggerDelay?: number;
  /** Scroll offset tuple for useScroll (defaults to ["start 0.9", "start 0.35"]). */
  offset?: NonNullable<Parameters<typeof useScroll>[0]>["offset"];
  /** Optional scroll container ref for container-based scroll tracking. */
  containerRef?: RefObject<HTMLElement | null>;
  /** Overlap factor (0–0.85) controlling how much adjacent words overlap in scroll progress. */
  wordOverlap?: number;
  className?: string;
  id?: string;
  style?: CSSProperties;
}

const INTENSITY_PRESETS: Record<
  ScrollRevealIntensity,
  { opacity: number; blur: number; y: number }
> = {
  prominent: { opacity: 0, blur: 10, y: 0.35 },
  medium: { opacity: 0, blur: 8, y: 0.3 },
  subtle: { opacity: 0, blur: 5, y: 0.18 },
};

type Token =
  | { kind: "word"; text: string; wrapper?: ReactElement<{ children?: ReactNode }> }
  | { kind: "space" }
  | { kind: "br" };

function tokenizeNodes(
  nodes: ReactNode,
  wrapper?: ReactElement<{ children?: ReactNode }>
): Token[] {
  const tokens: Token[] = [];

  Children.forEach(nodes, (child) => {
    if (child === null || child === undefined || typeof child === "boolean") {
      return;
    }

    if (typeof child === "string" || typeof child === "number") {
      const parts = String(child).split(/(\s+)/);
      for (const part of parts) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          tokens.push({ kind: "space" });
        } else {
          tokens.push({ kind: "word", text: part, wrapper });
        }
      }
      return;
    }

    if (isValidElement<{ children?: ReactNode }>(child)) {
      if (child.type === "br") {
        tokens.push({ kind: "br" });
        return;
      }

      const childNodes = child.props.children;
      if (childNodes !== undefined) {
        tokens.push(...tokenizeNodes(childNodes, child));
      }
    }
  });

  return tokens;
}

interface ScrollWordProps {
  text: string;
  wrapper?: ReactElement<{ children?: ReactNode }>;
  progress: MotionValue<number>;
  range: [number, number];
  initialOpacity: number;
  initialBlur: number;
  initialY: number;
}

function ScrollWord({
  text,
  wrapper,
  progress,
  range,
  initialOpacity,
  initialBlur,
  initialY,
}: ScrollWordProps) {
  const opacity = useTransform(progress, range, [initialOpacity, 1]);
  const blur = useTransform(progress, range, [initialBlur, 0]);
  const yVal = useTransform(progress, range, [initialY, 0]);
  const filter = useMotionTemplate`blur(${blur}px)`;
  const y = useMotionTemplate`${yVal}em`;

  const inner = (
    <motion.span
      style={{
        opacity,
        filter,
        y,
        willChange: "opacity, filter, transform",
      }}
      className="inline-block"
    >
      {text}
    </motion.span>
  );

  if (wrapper) {
    return cloneElement(wrapper, undefined, inner);
  }
  return inner;
}

interface InViewWordProps {
  text: string;
  wrapper?: ReactElement<{ children?: ReactNode }>;
  index: number;
  active: boolean;
  duration: number;
  staggerDelay: number;
  initialOpacity: number;
  initialBlur: number;
  initialY: number;
}

function InViewWord({
  text,
  wrapper,
  index,
  active,
  duration,
  staggerDelay,
  initialOpacity,
  initialBlur,
  initialY,
}: InViewWordProps) {
  const inner = (
    <motion.span
      initial={{
        opacity: initialOpacity,
        filter: `blur(${initialBlur}px)`,
        y: `${initialY}em`,
      }}
      animate={
        active
          ? {
              opacity: 1,
              filter: "blur(0px)",
              y: "0em",
            }
          : {
              opacity: initialOpacity,
              filter: `blur(${initialBlur}px)`,
              y: `${initialY}em`,
            }
      }
      transition={{
        duration,
        delay: index * staggerDelay,
        ease: EASE_EDITORIAL,
      }}
      style={{ willChange: "opacity, filter, transform" }}
      className="inline-block"
    >
      {text}
    </motion.span>
  );

  if (wrapper) {
    return cloneElement(wrapper, undefined, inner);
  }
  return inner;
}

/**
 * Scroll-linked word-by-word blur-to-focus typography reveal.
 * Preserves a complete accessible text node for screen readers and respects
 * `prefers-reduced-motion`.
 */
export function ScrollRevealText({
  children,
  as = "p",
  intensity = "medium",
  mode = "inView",
  initialOpacity,
  initialBlur,
  initialY,
  duration = 0.5,
  staggerDelay = 0.035,
  offset = ["start 0.9", "start 0.35"],
  containerRef,
  wordOverlap = 0.55,
  className,
  id,
  style,
}: ScrollRevealTextProps) {
  const targetRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(targetRef, { once: true, amount: 0.05 });

  const preset = INTENSITY_PRESETS[intensity];
  const resolvedOpacity = initialOpacity ?? preset.opacity;
  const resolvedBlur = initialBlur ?? preset.blur;
  const resolvedY = initialY ?? preset.y;

  const { scrollYProgress } = useScroll({
    target: targetRef,
    container: containerRef,
    offset,
  });

  const Component = as;

  if (shouldReduceMotion) {
    return (
      <Component id={id} className={className} style={style}>
        {children}
      </Component>
    );
  }

  const tokens = tokenizeNodes(children);
  const totalWords = tokens.reduce(
    (count, t) => (t.kind === "word" ? count + 1 : count),
    0
  );
  const clampedOverlap = Math.min(0.85, Math.max(0, wordOverlap));

  let wordIdx = 0;

  return (
    <Component
      ref={targetRef as RefObject<never>}
      id={id}
      className={className}
      style={style}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {tokens.map((token, idx) => {
          if (token.kind === "space") {
            return " ";
          }
          if (token.kind === "br") {
            return <br key={`br-${idx}`} />;
          }

          const currentIndex = wordIdx++;

          if (mode === "inView" || mode === "onLoad") {
            return (
              <span key={`w-${idx}`} className="inline">
                <InViewWord
                  text={token.text}
                  wrapper={token.wrapper}
                  index={currentIndex}
                  active={mode === "onLoad" ? true : isInView}
                  duration={duration}
                  staggerDelay={staggerDelay}
                  initialOpacity={resolvedOpacity}
                  initialBlur={resolvedBlur}
                  initialY={resolvedY}
                />
              </span>
            );
          }

          const step = totalWords > 1 ? 1 / totalWords : 1;
          const windowSize = Math.min(1, step / (1 - clampedOverlap));
          const start = Math.min(1 - windowSize, currentIndex * step * (1 - clampedOverlap * 0.45));
          const end = Math.min(1, start + windowSize);

          return (
            <span key={`w-${idx}`} className="inline">
              <ScrollWord
                text={token.text}
                wrapper={token.wrapper}
                progress={scrollYProgress}
                range={[start, end]}
                initialOpacity={resolvedOpacity}
                initialBlur={resolvedBlur}
                initialY={resolvedY}
              />
            </span>
          );
        })}
      </span>
    </Component>
  );
}
