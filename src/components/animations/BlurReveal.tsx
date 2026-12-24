"use client";

import React, {
  Children,
  cloneElement,
  isValidElement,
  memo,
  useMemo,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  motion,
  stagger,
  type Variants,
} from "motion/react";
import { useSafeReducedMotion } from "./motion-tokens";
import {
  BLUR_REVEAL_CONFIG,
  type BlurRevealTier,
} from "./blur-reveal-config";

export type BlurRevealElement =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "p"
  | "span"
  | "div";

export type BlurRevealVariant = "heading" | "paragraph";

export interface BlurRevealProps {
  children: ReactNode;
  as?: BlurRevealElement;
  variant?: BlurRevealVariant;
  tier?: BlurRevealTier;
  delay?: number;
  duration?: number;
  staggerDuration?: number;
  blur?: number;
  y?: number;
  ease?: readonly [number, number, number, number];
  disabled?: boolean;
  className?: string;
  id?: string;
  style?: CSSProperties;
}

const MOTION_ELEMENTS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  p: motion.p,
  span: motion.span,
  div: motion.div,
} as const;

const INTERACTIVE_TAGS = new Set(["a", "button", "input", "select", "textarea"]);
const VOID_TAGS = new Set(["br", "hr", "img", "input", "wbr"]);

function resolveTierDelay(
  variant: BlurRevealVariant,
  tier: BlurRevealTier
): number {
  switch (tier) {
    case "hero":
      return variant === "heading"
        ? BLUR_REVEAL_CONFIG.timing.heroHeading
        : BLUR_REVEAL_CONFIG.timing.heroBody;
    case "section":
      return variant === "heading"
        ? BLUR_REVEAL_CONFIG.timing.sectionHeading
        : BLUR_REVEAL_CONFIG.timing.sectionBody;
    case "card":
      return variant === "heading"
        ? BLUR_REVEAL_CONFIG.timing.cardHeading
        : BLUR_REVEAL_CONFIG.timing.cardBody;
    case "footer":
      return variant === "heading"
        ? BLUR_REVEAL_CONFIG.timing.footerHeading
        : BLUR_REVEAL_CONFIG.timing.footerBody;
    default:
      return variant === "heading"
        ? BLUR_REVEAL_CONFIG.timing.sectionHeading
        : BLUR_REVEAL_CONFIG.timing.sectionBody;
  }
}

function isInteractiveElement(el: ReactElement<Record<string, unknown>>): boolean {
  if (typeof el.type === "string" && INTERACTIVE_TAGS.has(el.type)) {
    return true;
  }
  if (typeof el.props?.href === "string") {
    return true;
  }
  return false;
}

function inspectChildren(nodes: ReactNode): {
  wordCount: number;
  plainText: string;
  hasInteractive: boolean;
} {
  let wordCount = 0;
  let plainText = "";
  let hasInteractive = false;

  const walk = (node: ReactNode) => {
    Children.forEach(node, (child) => {
      if (child === null || child === undefined || typeof child === "boolean") {
        return;
      }

      if (typeof child === "string" || typeof child === "number") {
        const text = String(child);
        plainText += text;
        const tokens = text.split(/(\s+)/);
        for (const token of tokens) {
          if (token && !/^\s+$/.test(token)) {
            wordCount += 1;
          }
        }
        return;
      }

      if (isValidElement<Record<string, unknown>>(child)) {
        if (child.type === "br") {
          plainText += " ";
          return;
        }
        if (isInteractiveElement(child)) {
          hasInteractive = true;
          wordCount += 1;
          return;
        }
        if (child.props?.children !== undefined) {
          walk(child.props.children as ReactNode);
        }
      }
    });
  };

  walk(nodes);
  return {
    wordCount,
    plainText: plainText.replace(/\s+/g, " ").trim(),
    hasInteractive,
  };
}

function splitIntoWordNodes(
  nodes: ReactNode,
  wordVariants: Variants,
  keyPrefix: string
): ReactNode {
  return Children.map(nodes, (child, index) => {
    const key = `${keyPrefix}-${index}`;

    if (child === null || child === undefined || typeof child === "boolean") {
      return child;
    }

    if (typeof child === "string" || typeof child === "number") {
      const tokens = String(child).split(/(\s+)/);
      return tokens.map((token, tokenIdx) => {
        if (!token) return null;
        if (/^\s+$/.test(token)) {
          return " ";
        }
        return (
          <motion.span
            key={`${key}-w-${tokenIdx}`}
            variants={wordVariants}
            className="inline-block will-change-[transform,opacity,filter]"
          >
            {token}
          </motion.span>
        );
      });
    }

    if (isValidElement<Record<string, unknown>>(child)) {
      if (typeof child.type === "string" && VOID_TAGS.has(child.type)) {
        return child;
      }

      // Preserve interactive elements (links, buttons) without breaking their text or focus
      if (isInteractiveElement(child)) {
        return (
          <motion.span
            key={`${key}-i`}
            variants={wordVariants}
            className="inline-block will-change-[transform,opacity,filter]"
          >
            {child}
          </motion.span>
        );
      }

      const nested = child.props?.children as ReactNode | undefined;
      if (nested !== undefined) {
        return cloneElement(
          child,
          { key },
          splitIntoWordNodes(nested, wordVariants, key)
        );
      }
      return child;
    }

    return child;
  });
}

function BlurRevealBase({
  children,
  as = "div",
  variant,
  tier = "section",
  delay,
  duration,
  staggerDuration,
  blur,
  y,
  ease = BLUR_REVEAL_CONFIG.easing,
  disabled = false,
  className,
  id,
  style,
}: BlurRevealProps) {
  const reduceMotion = useSafeReducedMotion();

  const resolvedVariant: BlurRevealVariant =
    variant ?? (as === "h1" || as === "h2" || as === "h3" || as === "h4" ? "heading" : "paragraph");

  const preset = BLUR_REVEAL_CONFIG[resolvedVariant];
  const resolvedDelay = delay ?? resolveTierDelay(resolvedVariant, tier);
  const resolvedDuration = duration ?? preset.duration;
  const resolvedBlur = blur ?? preset.initialBlur;
  const resolvedY = y ?? preset.yOffset;
  const requestedStagger = staggerDuration ?? preset.stagger;

  const { wordCount, plainText, hasInteractive } = useMemo(
    () => inspectChildren(children),
    [children]
  );

  const effectiveStagger = useMemo(() => {
    if (reduceMotion || wordCount <= 1) return 0;
    return Math.min(
      requestedStagger,
      preset.maxTotalStagger / Math.max(1, wordCount - 1)
    );
  }, [reduceMotion, wordCount, requestedStagger, preset.maxTotalStagger]);

  const containerVariants = useMemo<Variants>(() => {
    if (reduceMotion) {
      return {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.16, ease: "easeOut" },
        },
      };
    }

    return {
      hidden: { opacity: 1 },
      visible: {
        opacity: 1,
        transition: {
          delayChildren: stagger(effectiveStagger, {
            startDelay: resolvedDelay,
          }),
        },
      },
    };
  }, [reduceMotion, effectiveStagger, resolvedDelay]);

  const wordVariants = useMemo<Variants>(() => {
    if (reduceMotion) {
      return {
        hidden: { opacity: 0, filter: "blur(0px)", y: 0 },
        visible: {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          transition: { duration: 0.16, ease: "easeOut" },
        },
      };
    }

    return {
      hidden: {
        opacity: 0,
        filter: `blur(${resolvedBlur}px)`,
        y: resolvedY,
      },
      visible: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: {
          duration: resolvedDuration,
          ease: ease as [number, number, number, number],
        },
      },
    };
  }, [reduceMotion, resolvedBlur, resolvedY, resolvedDuration, ease]);

  const splitContent = useMemo(
    () => splitIntoWordNodes(children, wordVariants, "br"),
    [children, wordVariants]
  );

  if (disabled) {
    const StaticTag = as as React.ElementType;
    return (
      <StaticTag id={id} className={className} style={style}>
        {children}
      </StaticTag>
    );
  }

  const MotionTag = MOTION_ELEMENTS[as];
  const useAriaLabel = !hasInteractive && Boolean(plainText);

  return (
    <MotionTag
      id={id}
      style={style}
      className={className}
      data-blur-reveal="true"
      aria-label={useAriaLabel ? plainText : undefined}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {useAriaLabel ? (
        <span aria-hidden="true" className="contents">
          {splitContent}
        </span>
      ) : (
        splitContent
      )}
    </MotionTag>
  );
}

export const BlurReveal = memo(BlurRevealBase);
