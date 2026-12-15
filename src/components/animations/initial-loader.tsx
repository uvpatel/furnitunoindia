"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "./motion-tokens";

const INTRO_KEY = "furnituno_intro_seen_v1";

/**
 * Refined initial brand curtain shown once per browser session.
 * Short duration (~550ms) so it establishes brand craft without blocking navigation.
 */
export function InitialLoader() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem(INTRO_KEY));
    } catch {
      seen = false;
    }

    if (seen || reduceMotion) {
      return;
    }

    const showTimer = window.setTimeout(() => {
      setVisible(true);
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        // ignore storage restrictions
      }
    }, 0);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 620);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="furnituno-initial-loader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.32, ease: EASE_OUT } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="flex flex-col items-center gap-5 px-6"
          >
            <Image
              src="/images/logo.png"
              alt="Furnituno"
              width={184}
              height={15}
              priority
              className="block h-auto w-[184px]"
            />

            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[#f4f2ef]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.54, ease: EASE_OUT }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full rounded-full bg-gradient-to-r from-[var(--color-brand-sage)] to-[var(--color-brand-terracotta)]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
