"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "@/components/icons";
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
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  /** Responsive object-position tuned per photograph composition & mobile focal point */
  objectPositionClass: string;
  /** Subtle Ken Burns directional travel during display */
  drift: {
    xFrom: string;
    xTo: string;
    yFrom: string;
    yTo: string;
  };
  /** Per-slide contrast scrim tuned to image luminance */
  scrimBottomClass: string;
  scrimLeftClass: string;
}

const AUTOPLAY_DURATION_MS = 6000;
const CROSSFADE_DURATION_S = 1.05;
const KEN_BURNS_DURATION_S = 7.2;
const SWIPE_THRESHOLD_PX = 44;

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;
const EASE_TEXT = [0.23, 1, 0.32, 1] as const;

const HERO_SLIDES: readonly HeroSlideConfig[] = [
  {
    id: "sculpted-living",
    image: "/images/hero/slide-3-trend.webp",
    alt: "Curved white architectural living room with cream and deep teal channeled sofas around an olive tree and sculptural coffee tables",
    eyebrow: "Architectural Living",
    headline: ["Sculpted comfort,", "quietly iconic."],
    description:
      "Bespoke Indian craftsmanship and globally inspired silhouettes shaped for enduring spaces.",
    primaryCta: { label: "Explore Collections", href: "/collections" },
    secondaryCta: { label: "View Our Projects", href: "/our-projects" },
    objectPositionClass: "object-[46%_60%] md:object-[50%_58%]",
    drift: { xFrom: "-1.2%", xTo: "1.2%", yFrom: "0.8%", yTo: "-0.8%" },
    scrimBottomClass:
      "bg-gradient-to-t from-[#292624]/88 via-[#292624]/38 to-[#292624]/15",
    scrimLeftClass:
      "bg-gradient-to-r from-[#292624]/78 via-[#292624]/32 to-transparent",
  },
  {
    id: "curated-atelier",
    image: "/images/hero/hotspot.png",
    alt: "Warm contemporary living interior with forest-green bouclé sofa, terracotta accent pouf, travertine plinth table, and arched niche shelving",
    eyebrow: "Curated Interiors",
    headline: ["Material honesty,", "tailored in detail."],
    description:
      "Natural stone, solid timber, and tactile upholstery composed into rooms with effortless poise.",
    primaryCta: { label: "Explore Collections", href: "/collections" },
    secondaryCta: { label: "Book Consultation", href: "/contacts" },
    objectPositionClass: "object-[45%_56%] md:object-[50%_55%]",
    drift: { xFrom: "1.2%", xTo: "-1.2%", yFrom: "0.6%", yTo: "-0.6%" },
    scrimBottomClass:
      "bg-gradient-to-t from-[#292624]/84 via-[#292624]/32 to-[#292624]/12",
    scrimLeftClass:
      "bg-gradient-to-r from-[#292624]/72 via-[#292624]/28 to-transparent",
  },
  {
    id: "timber-dining",
    image: "/images/hero/slide-4-lounge.jpg",
    alt: "Classic paneled dining atelier with solid walnut table, saddle-leather chairs, travertine sideboard, and floating pendant lights",
    eyebrow: "Dining Atelier",
    headline: ["Crafted timber,", "built for gathering."],
    description:
      "Heirloom joinery and sculpted seating designed for residences, boutique hotels, and studios.",
    primaryCta: { label: "Explore Collections", href: "/collections" },
    secondaryCta: { label: "View Our Projects", href: "/our-projects" },
    objectPositionClass: "object-[50%_58%] md:object-[52%_56%]",
    drift: { xFrom: "-1%", xTo: "1%", yFrom: "-0.6%", yTo: "0.8%" },
    scrimBottomClass:
      "bg-gradient-to-t from-[#292624]/84 via-[#292624]/34 to-[#292624]/12",
    scrimLeftClass:
      "bg-gradient-to-r from-[#292624]/72 via-[#292624]/26 to-transparent",
  },
  {
    id: "private-sanctuary",
    image: "/images/hero/slide-2-bedroom.jpg",
    alt: "Sunlit architectural bedroom featuring a tufted cream bouclé bed, terracotta throw, and travertine bench beside tall garden windows",
    eyebrow: "Private Sanctuaries",
    headline: ["Soft architecture", "for serene living."],
    description:
      "Upholstered forms and calm organic textures crafted to anchor intimate residential retreats.",
    primaryCta: { label: "Explore Collections", href: "/collections" },
    secondaryCta: { label: "Book Consultation", href: "/contacts" },
    objectPositionClass: "object-[40%_58%] md:object-[44%_56%]",
    drift: { xFrom: "1.1%", xTo: "-1.1%", yFrom: "0.8%", yTo: "-0.6%" },
    scrimBottomClass:
      "bg-gradient-to-t from-[#292624]/90 via-[#292624]/42 to-[#292624]/16",
    scrimLeftClass:
      "bg-gradient-to-r from-[#292624]/80 via-[#292624]/36 to-transparent",
  },
  {
    id: "modular-pavilion",
    image: "/images/hero/slide-1-living.jpg",
    alt: "Open architectural pavilion with modular patterned and solid lounge seating, olive side tables, and sunlit desert mountain views",
    eyebrow: "Modular Pavilions",
    headline: ["Global inspiration,", "Indian artistry."],
    description:
      "From Italy and Turkey to our Anand studio—turnkey interiors executed from concept to handover.",
    primaryCta: { label: "Explore Collections", href: "/collections" },
    secondaryCta: { label: "View Our Projects", href: "/our-projects" },
    objectPositionClass: "object-[48%_56%] md:object-[50%_54%]",
    drift: { xFrom: "-1.1%", xTo: "1.1%", yFrom: "-0.5%", yTo: "0.8%" },
    scrimBottomClass:
      "bg-gradient-to-t from-[#292624]/88 via-[#292624]/38 to-[#292624]/14",
    scrimLeftClass:
      "bg-gradient-to-r from-[#292624]/76 via-[#292624]/30 to-transparent",
  },
];

function padSlideNumber(n: number): string {
  return String(n).padStart(2, "0");
}

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const slideCount = HERO_SLIDES.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [visitedIndices, setVisitedIndices] = useState<number[]>([0]);
  const [transitionSeed, setTransitionSeed] = useState(0);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);

  const progressBarRef = useRef<HTMLDivElement>(null);
  const elapsedMsRef = useRef(0);
  const lastFrameMsRef = useRef<number | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const safeIndex = ((activeIndex % slideCount) + slideCount) % slideCount;
  const currentSlide = HERO_SLIDES[safeIndex];
  const isAutoplayPaused =
    Boolean(reduceMotion) || !isPageVisible || isHovering || isFocusWithin;

  const navigateTo = useCallback(
    (targetIndex: number) => {
      const normalized = ((targetIndex % slideCount) + slideCount) % slideCount;
      if (normalized === safeIndex) {
        elapsedMsRef.current = 0;
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = "scaleX(0)";
        }
        return;
      }

      elapsedMsRef.current = 0;
      lastFrameMsRef.current = null;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(0)";
      }

      setPreviousIndex(safeIndex);
      setActiveIndex(normalized);
      setTransitionSeed((prev) => prev + 1);
      setVisitedIndices((prev) =>
        prev.includes(normalized) ? prev : [...prev, normalized]
      );
    },
    [safeIndex, slideCount]
  );

  const goToNext = useCallback(() => {
    navigateTo(safeIndex + 1);
  }, [navigateTo, safeIndex]);

  const goToPrev = useCallback(() => {
    navigateTo(safeIndex - 1);
  }, [navigateTo, safeIndex]);

  // Pause autoplay when browser tab is hidden
  useEffect(() => {
    const onVisibilityChange = () => {
      const visible = document.visibilityState === "visible";
      setIsPageVisible(visible);
      if (visible) {
        lastFrameMsRef.current = null;
      }
    };

    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // Efficiently preload only the upcoming slide after initial render
  useEffect(() => {
    const nextIdx = (safeIndex + 1) % slideCount;
    const nextSlide = HERO_SLIDES[nextIdx];
    if (!nextSlide) return;

    const timer = window.setTimeout(() => {
      preloadResponsiveImage({
        src: nextSlide.image,
        width: 1920,
        height: 1280,
        sizes: IMAGE_SIZES.hero,
        quality: IMAGE_QUALITY.hero,
      });
    }, 450);

    return () => window.clearTimeout(timer);
  }, [safeIndex, slideCount]);

  // Smooth RAF-driven progress bar & 6-second autoplay (zero per-frame React re-renders)
  useEffect(() => {
    if (isAutoplayPaused || slideCount <= 1) {
      lastFrameMsRef.current = null;
      return;
    }

    let rafId = 0;

    const tick = (nowMs: number) => {
      if (lastFrameMsRef.current === null) {
        lastFrameMsRef.current = nowMs;
      }
      const deltaMs = Math.min(nowMs - lastFrameMsRef.current, 100);
      lastFrameMsRef.current = nowMs;
      elapsedMsRef.current += deltaMs;

      const progress = Math.min(elapsedMsRef.current / AUTOPLAY_DURATION_MS, 1);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (elapsedMsRef.current >= AUTOPLAY_DURATION_MS) {
        navigateTo(safeIndex + 1);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isAutoplayPaused, navigateTo, safeIndex, slideCount]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPrev();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (Math.abs(dx) > SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  const handleBlurCapture = (e: React.FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsFocusWithin(false);
    }
  };

  const nextPreMountIndex = (safeIndex + 1) % slideCount;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Furnituno Featured Interior Showcase"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocusCapture={() => setIsFocusWithin(true)}
      onBlurCapture={handleBlurCapture}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative h-[calc(100svh-76px)] lg:h-[calc(100svh-112px)] min-h-[420px] sm:min-h-[500px] max-h-[1080px] w-full overflow-hidden bg-[#292624] text-[#F8F5EF] select-none touch-pan-y"
    >
      {/* =======================================================
          FULL-BLEED CINEMATIC PHOTOGRAPHY LAYER
      ======================================================= */}
      <div className="pointer-events-none absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === safeIndex;
          const isOutgoing = idx === previousIndex && !isActive;
          const shouldMount =
            idx === 0 ||
            idx === nextPreMountIndex ||
            visitedIndices.includes(idx);

          if (!shouldMount) return null;

          const zIndex = isActive ? 2 : isOutgoing ? 1 : 0;

          return (
            <motion.div
              key={slide.id}
              aria-hidden={!isActive}
              initial={false}
              animate={{
                opacity: isActive || isOutgoing ? 1 : 0,
              }}
              transition={{
                opacity: {
                  duration: reduceMotion ? 0.18 : CROSSFADE_DURATION_S,
                  ease: EASE_CINEMATIC,
                },
              }}
              style={{ zIndex }}
              className="absolute inset-0 overflow-hidden will-change-[opacity]"
            >
              {/* Ken Burns zoom + directional drift */}
              <motion.div
                key={isActive ? `kb-${slide.id}-${transitionSeed}` : `kb-${slide.id}-hold`}
                initial={
                  reduceMotion || !isActive
                    ? false
                    : {
                        scale: 1.0,
                        x: slide.drift.xFrom,
                        y: slide.drift.yFrom,
                      }
                }
                animate={
                  reduceMotion
                    ? { scale: 1, x: "0%", y: "0%" }
                    : isActive
                      ? {
                          scale: 1.08,
                          x: slide.drift.xTo,
                          y: slide.drift.yTo,
                        }
                      : isOutgoing
                        ? {
                            scale: 1.08,
                            x: slide.drift.xTo,
                            y: slide.drift.yTo,
                          }
                        : {
                            scale: 1.0,
                            x: slide.drift.xFrom,
                            y: slide.drift.yFrom,
                          }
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

              {/* Slide-calibrated contrast scrims */}
              <div className={`absolute inset-0 ${slide.scrimBottomClass}`} />
              <div className={`absolute inset-0 ${slide.scrimLeftClass}`} />
            </motion.div>
          );
        })}

        {/* Subtle top atmospheric edge to preserve clear framing below sticky header */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-[#292624]/35 to-transparent"
        />
      </div>

      {/* =======================================================
          FOREGROUND EDITORIAL CONTENT & BOTTOM NAVIGATION
      ======================================================= */}
      <div className="relative z-20 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-end px-5 pt-6 sm:pt-8 lg:pt-10 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-10 sm:pb-10 lg:px-20 lg:pb-12">
        {/* Lower-left Editorial Copy & CTAs */}
        <div className="max-w-[680px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentSlide.id}
              className="space-y-4 sm:space-y-5"
            >
              {/* Eyebrow */}
              <motion.div
                initial={
                  reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{
                  duration: reduceMotion ? 0.15 : 0.48,
                  ease: EASE_TEXT,
                }}
                className="flex items-center gap-3"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#A7674B]"
                />
                <span
                  style={{ fontFamily: "var(--font-label), sans-serif" }}
                  className="text-[12px] sm:text-[13px] font-medium tracking-[0.14em] text-[#F8F5EF]/90"
                >
                  {currentSlide.eyebrow}
                </span>
              </motion.div>

              {/* Oversized Editorial Heading with Intentional Line Breaks */}
              <h2
                style={{ fontFamily: "var(--font-heading), sans-serif" }}
                className="text-[clamp(2.35rem,5.4vw,4.85rem)] font-medium leading-[1.01] tracking-[-0.035em] text-[#F8F5EF]"
              >
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={
                      reduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      reduceMotion ? { opacity: 0 } : { opacity: 0, y: "-30%" }
                    }
                    transition={{
                      duration: reduceMotion ? 0.15 : 0.62,
                      delay: reduceMotion ? 0 : 0.06,
                      ease: EASE_CINEMATIC,
                    }}
                  >
                    {currentSlide.headline[0]}
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block text-[#F8F5EF]/92"
                    initial={
                      reduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      reduceMotion ? { opacity: 0 } : { opacity: 0, y: "-30%" }
                    }
                    transition={{
                      duration: reduceMotion ? 0.15 : 0.64,
                      delay: reduceMotion ? 0 : 0.14,
                      ease: EASE_CINEMATIC,
                    }}
                  >
                    {currentSlide.headline[1]}
                  </motion.span>
                </span>
              </h2>

              {/* Short Description */}
              <motion.p
                style={{ fontFamily: "var(--font-body), sans-serif" }}
                initial={
                  reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{
                  duration: reduceMotion ? 0.15 : 0.55,
                  delay: reduceMotion ? 0 : 0.22,
                  ease: EASE_TEXT,
                }}
                className="max-w-[44ch] text-[14.5px] sm:text-[16px] leading-[1.65] text-[#F8F5EF]/82"
              >
                {currentSlide.description}
              </motion.p>

              {/* Primary & Secondary CTAs */}
              <motion.div
                initial={
                  reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{
                  duration: reduceMotion ? 0.15 : 0.52,
                  delay: reduceMotion ? 0 : 0.3,
                  ease: EASE_TEXT,
                }}
                className="flex flex-wrap items-center gap-3.5 pt-1 sm:pt-2"
              >
                <Link
                  href={currentSlide.primaryCta.href}
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                  className="group inline-flex h-11 sm:h-12 items-center gap-2.5 rounded-full bg-[#A7674B] px-6 sm:px-7 text-[14px] font-medium text-[#F8F5EF] no-underline transition-colors duration-250 hover:bg-[#781E24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF] active:scale-[0.98]"
                >
                  <span>{currentSlide.primaryCta.label}</span>
                  <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href={currentSlide.secondaryCta.href}
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                  className="group inline-flex h-11 sm:h-12 items-center gap-2 rounded-full border border-[#F8F5EF]/35 bg-[#292624]/30 px-5 sm:px-6 text-[14px] font-medium text-[#F8F5EF] no-underline backdrop-blur-sm transition-colors duration-250 hover:border-[#F8F5EF]/75 hover:bg-[#292624]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF] active:scale-[0.98]"
                >
                  <span>{currentSlide.secondaryCta.label}</span>
                  <ArrowUpRightIcon className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* =======================================================
            BOTTOM SLIDER NAVIGATION BAR
        ======================================================= */}
        <div className="mt-8 sm:mt-10 flex flex-col gap-4 border-t border-[#F8F5EF]/18 pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:pt-5">
          {/* Left: Counter + Progress Bar + Slide Indicators */}
          <div className="flex flex-1 items-center gap-4 sm:gap-6">
            {/* Animated Slide Counter */}
            <div
              style={{ fontFamily: "var(--font-label), sans-serif" }}
              className="flex items-center gap-1.5 text-[12.5px] font-medium tracking-[0.12em] tabular-nums shrink-0"
              aria-live="polite"
            >
              <span className="relative inline-flex h-5 w-5 items-center justify-center overflow-hidden text-[#F8F5EF]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={safeIndex}
                    initial={
                      reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                    }
                    transition={{
                      duration: reduceMotion ? 0.12 : 0.28,
                      ease: EASE_TEXT,
                    }}
                  >
                    {padSlideNumber(safeIndex + 1)}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-[#81766C]">/</span>
              <span className="text-[#F8F5EF]/60">
                {padSlideNumber(slideCount)}
              </span>
            </div>

            {/* Thin Animated Progress Bar */}
            <div
              aria-hidden="true"
              className="relative h-[2px] flex-1 max-w-[220px] overflow-hidden rounded-full bg-[#F8F5EF]/20"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#A7674B] to-[#F8F5EF]"
                style={{
                  transform: reduceMotion ? "scaleX(1)" : "scaleX(0)",
                }}
              />
            </div>

            {/* Clickable Slide Indicators */}
            <div
              role="tablist"
              aria-label="Select hero slide"
              className="hidden md:flex items-center gap-2"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
                    onClick={() => navigateTo(idx)}
                    className="group relative flex h-6 items-center px-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF]"
                  >
                    <span
                      className={`relative block h-[3px] rounded-full transition-all duration-300 ${
                        isSelected
                          ? "w-7 bg-[#F8F5EF]/30"
                          : "w-3 bg-[#F8F5EF]/30 group-hover:w-4 group-hover:bg-[#F8F5EF]/60"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="hero-slide-shuttle"
                          transition={
                            reduceMotion
                              ? { duration: 0.12 }
                              : { type: "spring", stiffness: 360, damping: 32 }
                          }
                          className="absolute inset-0 rounded-full bg-[#F8F5EF]"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Mobile Indicators + Prev/Next Controls */}
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            {/* Compact Mobile Indicators */}
            <div
              role="tablist"
              aria-label="Select hero slide"
              className="flex md:hidden items-center gap-1.5"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
                    onClick={() => navigateTo(idx)}
                    className="flex h-9 min-w-[20px] items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF]"
                  >
                    <span
                      className={`block h-[3px] rounded-full transition-all duration-300 ${
                        isSelected
                          ? "w-6 bg-[#F8F5EF]"
                          : "w-2.5 bg-[#F8F5EF]/35"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Previous & Next Buttons */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="group inline-flex size-11 items-center justify-center rounded-full border border-[#F8F5EF]/30 bg-[#292624]/35 text-[#F8F5EF] backdrop-blur-sm transition-colors duration-200 hover:border-[#F8F5EF]/75 hover:bg-[#A7674B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF] active:scale-95"
              >
                <ArrowLeftIcon className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="group inline-flex size-11 items-center justify-center rounded-full border border-[#F8F5EF]/30 bg-[#292624]/35 text-[#F8F5EF] backdrop-blur-sm transition-colors duration-200 hover:border-[#F8F5EF]/75 hover:bg-[#A7674B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF] active:scale-95"
              >
                <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
