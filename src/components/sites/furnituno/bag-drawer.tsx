"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { DURATION, EASE_DRAWER, EASE_OUT } from "@/components/animations/motion-tokens";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { useStore } from "./store-provider";
import { ArrowRightIcon, CloseIcon } from "./icons";

export function BagDrawer() {
  const { bag, bagOpen, setBagOpen, updateBagQty, removeFromBag } = useStore();
  const reduceMotion = useReducedMotion();
  const totalCount = bag.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBagOpen(false);
    };
    if (bagOpen) {
      window.addEventListener("keydown", onKey);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        window.removeEventListener("keydown", onKey);
        document.body.style.overflow = prevOverflow;
      };
    }
    return undefined;
  }, [bagOpen, setBagOpen]);

  return (
    <AnimatePresence>
      {bagOpen && (
        <div
          className="fixed inset-0 z-[200] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.ui, ease: EASE_OUT }}
            className="fixed inset-0 bg-[#151311]/45 dark:bg-black/65 backdrop-blur-[2px]"
            onClick={() => setBagOpen(false)}
          />

          <motion.aside
            initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { x: "100%", transition: { duration: DURATION.panelExit, ease: EASE_OUT } }
            }
            transition={{ duration: DURATION.panel, ease: EASE_DRAWER }}
            className="relative z-10 flex h-full w-full max-w-[430px] flex-col bg-white dark:bg-[#1d1a17] dark:border-l dark:border-white/10 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-7 pt-5 sm:pt-6 pb-4">
              <BlurRevealHeading
                as="h2"
                tier="section"
                className="font-heading text-[22px] sm:text-[24px] font-normal text-[#151311] dark:text-[#f4efe8]"
              >
                Your bag
              </BlurRevealHeading>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setBagOpen(false)}
                className="w-10 h-10 rounded-full bg-[#f4f2ef] dark:bg-[#24201c] flex items-center justify-center text-[#151311] dark:text-[#f4efe8] brand-link hover:bg-[#ece6de] dark:hover:bg-[#2d2823] active:scale-95 transition-transform duration-150 cursor-pointer"
              >
                <CloseIcon className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-2">
              {bag.length === 0 ? (
                <div className="rounded-[16px] bg-[#f4f2ef] dark:bg-[#24201c] py-12 px-6 text-center">
                  <p className="text-[15px] text-[#6f6962] dark:text-[#a89f95]">Your bag is empty.</p>
                  <Link
                    href="/collections"
                    onClick={() => setBagOpen(false)}
                    className="mt-3 inline-block text-[14px] font-medium text-[#151311] dark:text-[#f4efe8] underline underline-offset-4 brand-link"
                  >
                    Explore our furniture range
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {bag.map((item) => (
                      <motion.div
                        layout={!reduceMotion}
                        key={`${item.slug}-${item.finish}`}
                        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                        exit={
                          reduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.96, transition: { duration: DURATION.fast } }
                        }
                        transition={{ duration: DURATION.ui, ease: EASE_OUT }}
                        className="flex gap-4 rounded-[16px] bg-[#f4f2ef] dark:bg-[#24201c] p-3.5"
                      >
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setBagOpen(false)}
                          className="relative w-20 h-20 rounded-xl bg-white dark:bg-[#e8e2da] overflow-hidden shrink-0"
                        >
                          <OptimizedImage
                            src={item.image}
                            alt={item.name}
                            fill
                            preset="thumbnail"
                            sizes="80px"
                            className="object-contain p-2"
                          />
                        </Link>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/products/${item.slug}`}
                                onClick={() => setBagOpen(false)}
                                className="text-[15px] font-medium text-[#151311] dark:text-[#f4efe8] truncate brand-link"
                              >
                                {item.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeFromBag(item.slug, item.finish)}
                                className="text-[12px] text-[#6f6962] dark:text-[#a89f95] brand-link cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                            <p className="text-[12px] text-[#6f6962] dark:text-[#a89f95]">
                              {item.category} · {item.finish}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <div className="inline-flex items-center rounded-full bg-white dark:bg-[#1d1a17] px-1 h-9 gap-1 text-[13px]">
                              <button
                                type="button"
                                onClick={() => updateBagQty(item.slug, item.finish, -1)}
                                aria-label="Decrease quantity"
                                className="inline-flex h-8 w-8 items-center justify-center text-[#6f6962] dark:text-[#a89f95] brand-link active:scale-90 transition-transform cursor-pointer"
                              >
                                −
                              </button>
                              <span className="min-w-[18px] text-center font-medium text-[#151311] dark:text-[#f4efe8]">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateBagQty(item.slug, item.finish, 1)}
                                aria-label="Increase quantity"
                                className="inline-flex h-8 w-8 items-center justify-center text-[#6f6962] dark:text-[#a89f95] brand-link active:scale-90 transition-transform cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                            <span className="font-label text-[12px] font-medium text-[var(--color-brand-terracotta)]">
                              Bespoke
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-black/8 dark:border-white/10 px-5 sm:px-7 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-4">
              <div className="flex items-center justify-between text-[15px]">
                <span className="text-[#6f6962] dark:text-[#a89f95]">Selected pieces</span>
                <span className="font-medium text-[var(--color-brand-terracotta)]">{totalCount}</span>
              </div>

              <div className="flex flex-col gap-2.5">
                <Link
                  href="/checkout"
                  onClick={() => setBagOpen(false)}
                  className={`group h-12 rounded-full flex items-center justify-center gap-2 text-[15px] font-medium ${
                    bag.length > 0
                      ? "brand-button"
                      : "bg-[#f4f2ef] dark:bg-[#24201c] text-[#6f6962] dark:text-[#a89f95] pointer-events-none"
                  }`}
                >
                  <span>Request quote</span>
                  <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setBagOpen(false)}
                  className="text-center text-[13px] text-[#6f6962] dark:text-[#a89f95] brand-link"
                >
                  View full selection bag
                </Link>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
