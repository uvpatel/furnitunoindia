"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { HeroSlide } from "@/types/furnituno";
import { EASE_OUT } from "@/components/animations/motion-tokens";
import { IMAGE_QUALITY, IMAGE_SIZES, preloadOptimizedImage } from "@/lib/assets/images";

export interface EditorialHeroProps {
  slides: HeroSlide[];
  intervalMs?: number;
}



export function EditorialHero({
  slides,
  intervalMs = 1000,
}: EditorialHeroProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [visitedIndices, setVisitedIndices] = useState<number[]>([0]);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = slides.length;
  const safeIndex = slideCount > 0 ? activeIndex % slideCount : 0;
  const currentSlide = slides[safeIndex];

  if (!visitedIndices.includes(safeIndex)) {
    setVisitedIndices((prev) => [...prev, safeIndex]);
  }

  // Pause autoplay when browser tab/page is hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };
    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Preload only the next slide's optimized variant after mount to avoid raw JPEG downloads
  useEffect(() => {
    if (slideCount <= 1) return;
    const nextSlide = slides[(safeIndex + 1) % slideCount];
    if (!nextSlide) return;
    const timer = window.setTimeout(() => {
      preloadOptimizedImage(nextSlide.image, {
        width: 1920,
        quality: IMAGE_QUALITY.hero,
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [safeIndex, slideCount, slides]);

  // Automatic crossfade slider
  useEffect(() => {
    if (slideCount <= 1 || !isPageVisible || isPaused || reduceMotion) {
      return undefined;
    }
    const timerId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, intervalMs);

    return () => {
      window.clearInterval(timerId);
    };
  }, [intervalMs, isPageVisible, isPaused, reduceMotion, slideCount]);

  if (!currentSlide) return null;

  const isDarkCaption = currentSlide.captionTone !== "light";

  return (
    <section
      aria-label="Featured Interiors"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-[#f4f2ef] dark:bg-[#1d1a17]"
    >
      {/* Mobile Editorial Top Strip (recomposed cleanly above image on narrow screens) */}
      <div className="flex items-center justify-between bg-white dark:bg-[#151311] px-5 py-3.5 sm:hidden">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#151311] dark:bg-[#f4efe8] shrink-0"
          />
          <h1 className="font-label text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#151311] dark:text-[#f4efe8]">
            Bespoke Design Studio
          </h1>
        </div>
      </div>

      {/* Main Cinematic Hero Stage — preserves full 3:2 framing without cropping */}
      <div className="relative aspect-[3/2] w-full bg-[#f4f2ef] dark:bg-[#1d1a17]">
        {/* Render active slide + already-viewed slides so offscreen slides don't compete with LCP */}
        {slides.map((slide, idx) => {
          const isActive = idx === safeIndex;
          const isMounted = idx === 0 || visitedIndices.includes(idx);
          if (!isMounted) return null;

          return (
            <motion.div
              key={slide.id}
              aria-hidden={!isActive}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
              }}
              transition={{
                opacity: { duration: reduceMotion ? 0.15 : 0.7, ease: EASE_OUT },
              }}
              style={{ zIndex: isActive ? 1 : 0 }}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                preload={idx === 0}
                fetchPriority={idx === 0 ? "high" : "low"}
                loading={idx === 0 ? "eager" : "lazy"}
                quality={IMAGE_QUALITY.hero}
                sizes={IMAGE_SIZES.hero}
                className="object-contain object-center select-none"
              />
            </motion.div>
          );
        })}

        {/* Left Architectural Panel Overlay (Tablet & Desktop) */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.55, ease: EASE_OUT }}
          className={`pointer-events-none absolute inset-y-0 left-0 z-20 hidden sm:flex sm:w-[190px] md:w-[216px] lg:w-[20%] flex-col justify-start px-6 pt-7 md:px-8 md:pt-9 transition-colors duration-700 ${
            currentSlide.hasArchitecturalLightWall
              ? "bg-gradient-to-r from-white/55 via-white/15 to-transparent dark:from-[#151311]/70 dark:via-[#151311]/25 dark:to-transparent"
              : "bg-gradient-to-r from-white/85 via-white/45 to-transparent dark:from-[#151311]/85 dark:via-[#151311]/45 dark:to-transparent"
          }`}
        >
          <div className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-[6px] h-[5px] w-[5px] rounded-full bg-[#151311] dark:bg-[#f4efe8] shrink-0"
            />
            <h1 className="font-label text-[12px] md:text-[13px] lg:text-[14px] font-medium uppercase leading-[1.45] tracking-[0.16em] text-[#151311] dark:text-[#f4efe8]">
              Bespoke Design
              <br />
              Studio
            </h1>
          </div>
        </motion.div>

        {/* Bottom-Left Minimal Slide Selector Controls (Tablet & Desktop) */}
        {slideCount > 1 && (
          <div
            role="tablist"
            aria-label="Hero interior slides"
            className="absolute bottom-6 left-6 z-20 hidden sm:flex items-center gap-2 md:bottom-8 md:left-8"
          >
            {slides.map((slide, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Show ${slide.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)] ${
                    selected
                      ? isDarkCaption
                        ? "w-6 bg-[#151311]"
                        : "w-6 bg-white"
                      : isDarkCaption
                        ? "w-1.5 bg-[#151311]/25 hover:bg-[#151311]/55"
                        : "w-1.5 bg-white/45 hover:bg-white/80"
                  }`}
                />
              );
            })}
          </div>
        )}

        {/* Bottom-Right Project Caption (Tablet & Desktop) */}
      </div>

      {/* Mobile Bottom Caption & Slide Controls Bar */}
    </section>
  );
}
