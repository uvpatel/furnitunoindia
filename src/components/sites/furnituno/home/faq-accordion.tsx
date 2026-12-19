"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { FaqItem } from "@/types/furnituno";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="divide-y divide-black/10 dark:divide-white/10 border-t border-b border-black/10 dark:border-white/10">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.number} className="py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="group flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="font-heading text-[17px] md:text-[18px] font-normal text-[#151311] dark:text-[#f4efe8] brand-link-group">
                {item.number}. {item.question}
              </span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center text-[18px] shrink-0 transition-[background-color,color,transform] duration-200 ${
                  isOpen
                    ? "bg-[var(--color-brand-terracotta)] text-white"
                    : "bg-[#f4f2ef] dark:bg-[#24201c] text-[#151311] dark:text-[#f4efe8] group-hover:text-[var(--color-brand-sage)]"
                }`}
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={
                    reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
                  }
                  animate={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, height: "auto" }
                  }
                  exit={
                    reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
                  }
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 pr-10 text-[15px] leading-[1.65] text-[#6f6962] dark:text-[#a89f95]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
