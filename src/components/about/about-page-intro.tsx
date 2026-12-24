"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_EDITORIAL } from "@/components/animations/motion-tokens";
import { cn } from "@/lib/utils";

interface AboutPageIntroProps {
  children: ReactNode;
  className?: string;
}

interface AboutPageIntroTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Cohesive initial frosted-glass reveal for the About Us page.
 * Starts behind a subtle, non-blocking architectural glass veil that clears
 * smoothly into the static page, with full reduced-motion and no-JS support.
 */
export function AboutPageIntro({ children, className }: AboutPageIntroProps) {
  const reduceMotion = useReducedMotion();
  const [glassSettled, setGlassSettled] = useState(false);

  return (
    <>
      <noscript>
        <style>{`.about-intro-glass{display:none!important}.about-intro-content,.about-intro-text{opacity:1!important;transform:none!important;filter:none!important}`}</style>
      </noscript>

      {!glassSettled && (
        <motion.div
          aria-hidden="true"
          initial={{
            opacity: 1,
            backdropFilter: "blur(14px)",
          }}
          animate={{
            opacity: 0,
            backdropFilter: "blur(0px)",
          }}
          transition={
            reduceMotion
              ? {
                  opacity: { duration: 0.2, ease: "easeOut" },
                  backdropFilter: { duration: 0 },
                }
              : {
                  duration: 0.78,
                  ease: EASE_EDITORIAL,
                }
          }
          onAnimationComplete={() => setGlassSettled(true)}
          className="about-intro-glass pointer-events-none fixed inset-0 z-30 select-none bg-[#faf8f5]/48 dark:bg-[#151311]/52"
        />
      )}

      <motion.div
        initial={{ opacity: 0.55 }}
        animate={{ opacity: 1 }}
        transition={
          reduceMotion
            ? { duration: 0.2, ease: "easeOut" }
            : { duration: 0.68, delay: 0.06, ease: EASE_EDITORIAL }
        }
        className={cn("about-intro-content", className)}
      >
        {children}
      </motion.div>
    </>
  );
}

/**
 * Refined initial text appearance synchronized with the clearing glass veil.
 * Uses subtle opacity, vertical settle, and blur-to-clear without altering layout.
 */
export function AboutPageIntroText({
  children,
  className,
  delay = 0.14,
}: AboutPageIntroTextProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={
        reduceMotion
          ? {
              opacity: { duration: 0.22, ease: "easeOut" },
              y: { duration: 0 },
              filter: { duration: 0 },
            }
          : {
              duration: 0.62,
              delay,
              ease: EASE_EDITORIAL,
            }
      }
      className={cn("about-intro-text", className)}
    >
      {children}
    </motion.div>
  );
}
