"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BRAND, HERO_ASSETS } from "@/lib/furnituno-data";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import { useStore } from "./store-provider";
import { CloseIcon } from "./icons";

export function PromoModal() {
  const { promoOpen, setPromoOpen } = useStore();
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPromoOpen(false);
    };
    if (promoOpen) {
      window.addEventListener("keydown", onKey);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        window.removeEventListener("keydown", onKey);
        document.body.style.overflow = prevOverflow;
      };
    }
    return undefined;
  }, [promoOpen, setPromoOpen]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.phone);
    } catch {}
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {promoOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={BRAND.closingHeading}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION.ui, ease: EASE_OUT }}
          className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-6 bg-[#151311]/60 backdrop-blur-[3px]"
          onClick={() => setPromoOpen(false)}
        >
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 4, transition: { duration: DURATION.fast } }
            }
            transition={{ duration: 0.25, ease: EASE_OUT }}
            style={{ transformOrigin: "center" }}
            className="relative flex flex-col sm:flex-row w-full max-w-[760px] max-h-[88dvh] overflow-hidden bg-white dark:bg-[#1d1a17] dark:border dark:border-white/10 rounded-[20px] shadow-[0_2px_6px_rgba(110,80,50,0.05),0_24px_64px_rgba(21,19,17,0.18)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="h-36 sm:h-auto sm:w-[44%] shrink-0 bg-[#ece6de] dark:bg-[#24201c] bg-cover bg-center"
              style={{ backgroundImage: `url(${HERO_ASSETS.modalImage})` }}
            />

            <div className="flex-1 flex flex-col gap-3 sm:gap-3.5 p-5 sm:p-10 min-w-0 overflow-y-auto">
              <div className="eyebrow font-label text-[13px] sm:text-[14px] font-medium tracking-[0.01em] text-[#6f6962] dark:text-[#a89f95]">
                Welcome to {BRAND.fullName}
              </div>
              <BlurRevealHeading
                as="h2"
                tier="section"
                className="font-heading text-[24px] sm:text-[32px] font-normal leading-[1.15] tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8]"
              >
                {BRAND.closingHeading}
              </BlurRevealHeading>
              <BlurRevealParagraph
                tier="section"
                className="text-[14px] sm:text-[15px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95]"
              >
                Bespoke Indian craftsmanship, international furniture sourcing, and turnkey coordination for homes, hotels, and commercial spaces.
              </BlurRevealParagraph>

              <button
                type="button"
                onClick={handleCopy}
                className="group mt-1 flex flex-wrap items-center justify-between gap-2 sm:gap-3 py-3 pl-4 pr-3 bg-[#f4f2ef] dark:bg-[#24201c] rounded-[12px] cursor-pointer text-left border border-transparent hover:border-[var(--color-brand-terracotta)]/30 active:scale-[0.99] transition-[border-color,transform] duration-200"
              >
                <span className="font-body text-[16px] font-medium tracking-[0.02em] text-[#151311] dark:text-[#f4efe8] brand-link-group">
                  {BRAND.phone}
                </span>
                <span
                  className={`inline-flex items-center h-[30px] px-3 rounded-full bg-white dark:bg-[#1d1a17] text-[13px] font-medium whitespace-nowrap transition-colors duration-250 ${
                    copied
                      ? "text-[#3e7b57] dark:text-[#5ca479]"
                      : "text-[#6f6962] dark:text-[#a89f95] group-hover:text-[var(--color-brand-sage)]"
                  }`}
                >
                  {copied ? "Copied ✓" : "Tap to copy"}
                </span>
              </button>

              <Link
                href="/contacts"
                onClick={() => setPromoOpen(false)}
                className="brand-button mt-1.5 flex items-center justify-center h-[52px] px-6 rounded-full text-[15px] font-medium tracking-[0.01em]"
              >
                Get in Touch for Bespoke Furniture
              </Link>
            </div>

            <button
              type="button"
              aria-label="Close"
              onClick={() => setPromoOpen(false)}
              className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#f4f2ef] dark:bg-[#24201c] flex items-center justify-center text-[#151311] dark:text-[#f4efe8] brand-link hover:bg-[#ece6de] dark:hover:bg-[#2d2823] active:scale-95 transition-transform duration-150 cursor-pointer"
            >
              <CloseIcon className="w-3 h-3" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
