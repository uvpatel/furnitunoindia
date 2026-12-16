"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { HeroSlide } from "@/types/furnituno";
import { EASE_OUT } from "@/components/animations/motion-tokens";

export interface EditorialHeroProps {
  slides: HeroSlide[];
  intervalMs?: number;
}

function FurnitunoMonogramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 473.46 570"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M178.62,211.25c0,34.87,28.25,63.12,63.08,63.12h231.76v148.16h-86.79l-85.14,147.47H103.81l85.15-147.47.62-1.09c-85.07-8.69-155.2-67.86-180-147.07C3.36,254.45,0,233.24,0,211.25s3.36-43.17,9.58-63.09C36.45,62.29,116.59,0,211.25,0h262.21v148.16h-231.76c-34.83,0-63.08,28.25-63.08,63.09Z" />
    </svg>
  );
}

export function EditorialHero({
  slides,
  intervalMs = 1500,
}: EditorialHeroProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = slides.length;
  const safeIndex = slideCount > 0 ? activeIndex % slideCount : 0;
  const currentSlide = slides[safeIndex];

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

  // Preload the next slide image to prevent blank frames during crossfades
  useEffect(() => {
    if (slideCount <= 1) return;
    const nextSlide = slides[(safeIndex + 1) % slideCount];
    if (!nextSlide) return;
    const preloader = new window.Image();
    preloader.src = nextSlide.image;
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
      className="relative w-full overflow-hidden bg-[#f4f2ef]"
    >
      {/* Mobile Editorial Top Strip (recomposed cleanly above image on narrow screens) */}
      <div className="flex items-center justify-between bg-white px-5 py-3.5 sm:hidden">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#151311] shrink-0"
          />
          <h1 className="font-label text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#151311]">
            Bespoke Design Studio
          </h1>
        </div>

        <Link
          href="/collections"
          aria-label="Explore Furnituno Collections"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-[#f4f2ef] text-[#151311] transition-colors duration-200 hover:bg-[#ece6de]"
        >
          <FurnitunoMonogramIcon className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Main Cinematic Hero Stage (~850px at 2048px viewport) */}
      <div className="relative aspect-[3/2] w-full sm:aspect-auto sm:h-[520px] md:h-[560px] lg:h-[clamp(580px,41.5vw,850px)]">
        {/* Stacked pre-decoded slides for zero-flicker crossfade */}
        {slides.map((slide, idx) => {
          const isActive = idx === safeIndex;
          return (
            <motion.div
              key={slide.id}
              aria-hidden={!isActive}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: reduceMotion ? 1 : isActive ? 1 : 1.025,
              }}
              transition={{
                opacity: { duration: reduceMotion ? 0.15 : 0.7, ease: EASE_OUT },
                scale: { duration: reduceMotion ? 0 : 0.75, ease: EASE_OUT },
              }}
              style={{ zIndex: isActive ? 1 : 0 }}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                loading={idx <= 1 ? "eager" : "lazy"}
                sizes="100vw"
                style={{ objectPosition: slide.objectPosition ?? "50% 55%" }}
                className="object-cover select-none"
              />
            </motion.div>
          );
        })}

        {/* Subtle Architectural Grid Hairlines on Desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden lg:grid lg:grid-cols-5"
        >
          <div className="border-r border-white/25" />
          <div className="border-r border-white/20" />
          <div className="border-r border-white/20" />
          <div className="border-r border-white/20" />
          <div />
        </div>

        {/* Left Architectural Panel Overlay (Tablet & Desktop) */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.55, ease: EASE_OUT }}
          className={`pointer-events-none absolute inset-y-0 left-0 z-20 hidden sm:flex sm:w-[190px] md:w-[216px] lg:w-[20%] flex-col justify-start px-6 pt-7 md:px-8 md:pt-9 transition-colors duration-700 ${
            currentSlide.hasArchitecturalLightWall
              ? "bg-gradient-to-r from-white/55 via-white/15 to-transparent"
              : "bg-gradient-to-r from-white/85 via-white/45 to-transparent"
          }`}
        >
          <div className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-[6px] h-[5px] w-[5px] rounded-full bg-[#151311] shrink-0"
            />
            <h1 className="font-label text-[12px] md:text-[13px] lg:text-[14px] font-medium uppercase leading-[1.45] tracking-[0.16em] text-[#151311]">
              Bespoke Design
              <br />
              Studio
            </h1>
          </div>
        </motion.div>

        {/* Top-Right Floating Brand Icon (Tablet & Desktop) */}
        <div className="absolute right-6 top-6 z-20 hidden sm:block md:right-9 md:top-8">
          <Link
            href="/collections"
            aria-label="Explore Furnituno Collections"
            title="Explore Collections"
            className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/85 text-[#151311] shadow-[0_4px_16px_rgba(21,19,17,0.08)] backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)]"
          >
            <FurnitunoMonogramIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-105" />
          </Link>
        </div>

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
        <div className="pointer-events-none absolute bottom-6 right-6 z-20 hidden sm:block md:bottom-8 md:right-10 text-right">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: reduceMotion ? 0.15 : 0.38, ease: EASE_OUT }}
            >
              <p
                className={`font-body text-[15px] md:text-[17px] font-normal tracking-[-0.01em] transition-colors duration-300 ${
                  isDarkCaption
                    ? "text-[#151311]"
                    : "text-white drop-shadow-[0_1px_12px_rgba(21,19,17,0.5)]"
                }`}
              >
                {currentSlide.title}
              </p>
              {currentSlide.subtitle && (
                <p
                  className={`font-label mt-0.5 text-[11.5px] uppercase tracking-[0.08em] ${
                    isDarkCaption
                      ? "text-[#151311]/65"
                      : "text-white/85 drop-shadow-[0_1px_8px_rgba(21,19,17,0.45)]"
                  }`}
                >
                  {currentSlide.subtitle}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Bottom Caption & Slide Controls Bar */}
      <div className="flex items-center justify-between gap-4 bg-[#f4f2ef] px-5 py-3.5 sm:hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.3, ease: EASE_OUT }}
            className="min-w-0"
          >
            <p className="font-body truncate text-[14px] font-medium text-[#151311]">
              {currentSlide.title}
            </p>
            {currentSlide.subtitle && (
              <p className="font-label text-[11px] uppercase tracking-[0.06em] text-[#6f6962]">
                {currentSlide.subtitle}
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {slideCount > 1 && (
          <div className="flex items-center gap-1.5 shrink-0" role="tablist" aria-label="Hero interior slides">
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
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    selected ? "w-5 bg-[#151311]" : "w-1.5 bg-[#151311]/25"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
