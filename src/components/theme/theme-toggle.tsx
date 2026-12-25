"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MoonIcon, SunIcon } from "@/components/icons";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { resolvedTheme, mounted, toggleTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  const isDark = mounted ? resolvedTheme === "dark" : false;
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="relative inline-flex h-9 w-9 lg:h-8 lg:w-8 cursor-pointer items-center justify-center rounded-full text-[var(--color-text-primary)] transition-colors duration-200 hover:bg-[#f4f2ef] dark:hover:bg-[#24201c] hover:text-[var(--color-brand-terracotta)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)]"
    >
      {!mounted ? (
        <span className="h-[18px] w-[18px]" aria-hidden="true" />
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="sun"
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotate: -45, scale: 0.8 }
              }
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotate: 45, scale: 0.8 }
              }
              transition={{ duration: DURATION.fast, ease: EASE_OUT }}
              className="inline-flex items-center justify-center"
            >
              <SunIcon className="h-[18px] w-[18px]" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotate: 45, scale: 0.8 }
              }
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotate: -45, scale: 0.8 }
              }
              transition={{ duration: DURATION.fast, ease: EASE_OUT }}
              className="inline-flex items-center justify-center"
            >
              <MoonIcon className="h-[18px] w-[18px]" />
            </motion.span>
          )}
        </AnimatePresence>
      )}
    </button>
  );
}
