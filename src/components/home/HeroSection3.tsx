"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRightIcon } from "@/components/icons";
import {
  IMAGE_QUALITY,
  IMAGE_SIZES,
  preloadResponsiveImage,
} from "@/lib/assets/images";

interface HeroSlideConfig {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  headline: [string, string];
  cta: { label: string; href: string };
  objectPositionClass: string;
  drift: { xFrom: string; xTo: string; yFrom: string; yTo: string };
}

const AUTOPLAY_INTERVAL_MS = 5500;
const REVEAL_DURATION_S = 1.35;
const KEN_BURNS_DURATION_S = 7.5;

const EASE_CINEMATIC = [0.76, 0, 0.24, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const HERO_SLIDES: readonly HeroSlideConfig[] = [
  {
    id: "sculpted-living",
    image: "/images/hero/slide-3-trend.webp",
    alt: "Curved white architectural living room with cream and deep teal channeled sofas around an olive tree and sculptural coffee tables",
    eyebrow: "Architectural Living",
    headline: ["Sculpted comfort,", "quietly iconic."],
    cta: { label: "Explore Collections", href: "/collections" },
    objectPositionClass: "object-[46%_60%] md:object-[50%_58%]",
    drift: { xFrom: "-1.2%", xTo: "1.2%", yFrom: "0.8%", yTo: "-0.8%" },
  },
  {
    id: "curated-atelier",
    image: "/images/hero/hotspot.png",
    alt: "Warm contemporary living interior with forest-green bouclé sofa, terracotta accent pouf, travertine plinth table, and arched niche shelving",
    eyebrow: "Curated Interiors",
    headline: ["Material honesty,", "tailored in detail."],
    cta: { label: "Book Consultation", href: "/contacts" },
    objectPositionClass: "object-[45%_56%] md:object-[50%_55%]",
    drift: { xFrom: "1.2%", xTo: "-1.2%", yFrom: "0.6%", yTo: "-0.6%" },
  },
  {
    id: "timber-dining",
    image: "/images/hero/slide-4-lounge.jpg",
    alt: "Classic paneled dining atelier with solid walnut table, saddle-leather chairs, travertine sideboard, and floating pendant lights",
    eyebrow: "Dining Atelier",
    headline: ["Crafted timber,", "built for gathering."],
    cta: { label: "View Our Projects", href: "/our-projects" },
    objectPositionClass: "object-[50%_58%] md:object-[52%_56%]",
    drift: { xFrom: "-1%", xTo: "1%", yFrom: "-0.6%", yTo: "0.8%" },
  },
  {
    id: "private-sanctuary",
    image: "/images/hero/slide-2-bedroom.jpg",
    alt: "Sunlit architectural bedroom featuring a tufted cream bouclé bed, terracotta throw, and travertine bench beside tall garden windows",
    eyebrow: "Private Sanctuaries",
    headline: ["Soft architecture", "for serene living."],
    cta: { label: "Book Consultation", href: "/contacts" },
    objectPositionClass: "object-[40%_58%] md:object-[44%_56%]",
    drift: { xFrom: "1.1%", xTo: "-1.1%", yFrom: "0.8%", yTo: "-0.6%" },
  },
  {
    id: "modular-pavilion",
    image: "/images/hero/slide-1-living.jpg",
    alt: "Open architectural pavilion with modular patterned and solid lounge seating, olive side tables, and sunlit desert mountain views",
    eyebrow: "Modular Pavilions",
    headline: ["Global inspiration,", "Indian artistry."],
    cta: { label: "Explore Collections", href: "/collections" },
    objectPositionClass: "object-[48%_56%] md:object-[50%_54%]",
    drift: { xFrom: "-1.1%", xTo: "1.1%", yFrom: "-0.5%", yTo: "0.8%" },
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function HeroSection3() {
  const reduceMotion = Boolean(useReducedMotion());
  const slideCount = HERO_SLIDES.length;

  const [state, setState] = useState<{
    active: number;
    prev: number | null;
    seed: number;
  }>({ active: 0, prev: null, seed: 0 });
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [isCtaHovered, setIsCtaHovered] = useState(false);

  const { active, prev, seed } = state;
  const currentSlide = HERO_SLIDES[active];
  const isPaused = !isPageVisible || isCtaHovered;

  // Pause when tab is hidden
  useEffect(() => {
    const onVis = () =>
      setIsPageVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Auto-advance slides at a measured pace
  useEffect(() => {
    if (isPaused || slideCount <= 1) return;
    const id = window.setInterval(() => {
      setState((s) => ({
        active: (s.active + 1) % slideCount,
        prev: s.active,
        seed: s.seed + 1,
      }));
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [isPaused, slideCount]);

  // Preload the upcoming slide
  useEffect(() => {
    const next = HERO_SLIDES[(active + 1) % slideCount];
    preloadResponsiveImage({
      src: next.image,
      width: 1920,
      height: 1280,
      sizes: IMAGE_SIZES.hero,
      quality: IMAGE_QUALITY.hero,
    });
  }, [active, slideCount]);

  const textIn = reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 };
  const textOut = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, y: -8, transition: { duration: 0.25 } };
  const textTransition = (delay = 0) => ({
    duration: reduceMotion ? 0.12 : 0.55,
    delay: reduceMotion ? 0 : delay,
    ease: EASE_OUT,
  });

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Furnituno Featured Interior Showcase"
      className="relative h-[calc(100svh-76px)] lg:h-[calc(100svh-112px)] min-h-[420px] sm:min-h-[520px] max-h-[1080px] w-full select-none overflow-hidden bg-[#292624] text-[#F8F5EF]"
    >
      {/* ================= CINEMATIC IMAGE STACK ================= */}
      <div className="pointer-events-none absolute -inset-[2%]">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === active;
          const isOutgoing = idx === prev && !isActive;
          if (!isActive && !isOutgoing) return null;

          return (
            <motion.div
              key={slide.id}
              aria-hidden={!isActive}
              initial={
                seed === 0 || reduceMotion
                  ? false
                  : { clipPath: "inset(0% 0% 0% 100%)" }
              }
              animate={{
                clipPath: "inset(0% 0% 0% 0%)",
                x: isOutgoing ? (reduceMotion ? "0%" : "-14%") : "0%",
              }}
              transition={{
                duration: reduceMotion ? 0.2 : REVEAL_DURATION_S,
                ease: EASE_CINEMATIC,
              }}
              onAnimationComplete={() => {
                if (isActive) {
                  setState((s) => (s.prev === null ? s : { ...s, prev: null }));
                }
              }}
              style={{ zIndex: isActive ? 2 : 1 }}
              className="absolute inset-0 overflow-hidden will-change-[clip-path,transform]"
            >
              {/* Ken Burns: starts zoomed in and settles */}
              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : {
                        scale: 1.18,
                        x: slide.drift.xFrom,
                        y: slide.drift.yFrom,
                      }
                }
                animate={
                  reduceMotion
                    ? { scale: 1, x: "0%", y: "0%" }
                    : { scale: 1.05, x: slide.drift.xTo, y: slide.drift.yTo }
                }
                transition={{
                  duration: reduceMotion ? 0 : KEN_BURNS_DURATION_S,
                  ease: "linear",
                }}
                className="relative h-full w-full will-change-transform"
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
                  draggable={false}
                  className={`object-cover ${slide.objectPositionClass}`}
                />
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* ================= CINEMATIC FINISHING ================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 45%, transparent 50%, rgba(41,38,36,0.5) 100%)",
        }}
      />
      {/* Corner scrims keep the small typography legible on any photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-[#292624]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-64 bg-gradient-to-t from-[#292624]/75 via-[#292624]/30 to-transparent"
      />

      {/* ================= CORNER TYPOGRAPHY ================= */}
      <div className="pointer-events-none absolute inset-0 z-20 mx-auto flex w-full max-w-[1440px] flex-col justify-between px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24 sm:px-10 sm:pb-9 lg:px-20 lg:pb-11">
        {/* Top row: eyebrow (left) / counter (right) */}
        <div className="flex items-start justify-between">
          <div className="relative h-5 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentSlide.id}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: "0%" }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: "-100%", transition: { duration: 0.25 } }
                }
                transition={textTransition()}
                style={{ fontFamily: "var(--font-label), sans-serif" }}
                className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#F8F5EF]/85"
              >
                <span
                  aria-hidden="true"
                  className="inline-block size-1.5 rounded-full bg-[#A7674B]"
                />
                {currentSlide.eyebrow}
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            aria-live="off"
            style={{ fontFamily: "var(--font-label), sans-serif" }}
            className="flex items-center gap-2 text-[11px] font-medium tabular-nums tracking-[0.2em]"
          >
            <span className="relative inline-block h-4 w-5 overflow-hidden text-[#F8F5EF]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={active}
                  initial={reduceMotion ? { opacity: 0 } : { y: "100%" }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { y: "-100%" }}
                  transition={{ duration: reduceMotion ? 0.1 : 0.45, ease: EASE_OUT }}
                  className="absolute inset-0 block leading-4"
                >
                  {pad(active + 1)}
                </motion.span>
              </AnimatePresence>
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-[#F8F5EF]/35" />
            <span className="text-[#F8F5EF]/55">{pad(slideCount)}</span>
          </div>
        </div>

        {/* Bottom row: headline (left) / CTA (right) */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <AnimatePresence mode="wait" initial={false}>
            <motion.h2
              key={currentSlide.id}
              style={{ fontFamily: "var(--font-heading), sans-serif" }}
              className="max-w-[26ch] text-[clamp(1.5rem,2.6vw,2.4rem)] font-medium leading-[1.12] tracking-[-0.03em]"
            >
              <motion.span
                className="block"
                initial={textIn}
                animate={{ opacity: 1, y: 0 }}
                exit={textOut}
                transition={textTransition(0.02)}
              >
                {currentSlide.headline[0]}
              </motion.span>
              <motion.span
                className="block text-[#F8F5EF]/65"
                initial={textIn}
                animate={{ opacity: 1, y: 0 }}
                exit={textOut}
                transition={textTransition(0.08)}
              >
                {currentSlide.headline[1]}
              </motion.span>
            </motion.h2>
          </AnimatePresence>

          <div className="flex items-center justify-between gap-6 sm:justify-end sm:gap-8">
            {/* Tick indicators */}
            <div
              aria-hidden="true"
              className="flex items-center gap-1.5"
            >
              {HERO_SLIDES.map((slide, idx) => (
                <span
                  key={slide.id}
                  className={`block h-[2px] rounded-full transition-all duration-300 ${
                    idx === active
                      ? "w-6 bg-[#F8F5EF]"
                      : "w-2.5 bg-[#F8F5EF]/35"
                  }`}
                />
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentSlide.id}
                initial={textIn}
                animate={{ opacity: 1, y: 0 }}
                exit={textOut}
                transition={textTransition(0.1)}
                className="pointer-events-auto"
              >
                <Link
                  href={currentSlide.cta.href}
                  onMouseEnter={() => setIsCtaHovered(true)}
                  onMouseLeave={() => setIsCtaHovered(false)}
                  onFocus={() => setIsCtaHovered(true)}
                  onBlur={() => setIsCtaHovered(false)}
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                  className="group inline-flex items-center gap-2 border-b border-[#F8F5EF]/40 pb-1 text-[13px] font-medium tracking-[0.02em] text-[#F8F5EF] no-underline transition-colors duration-300 hover:border-[#F8F5EF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F8F5EF]"
                >
                  <span>{currentSlide.cta.label}</span>
                  <ArrowUpRightIcon className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

