"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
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
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  objectPositionClass: string;
  drift: { xFrom: string; xTo: string; yFrom: string; yTo: string };
  scrimBottomClass: string;
  scrimLeftClass: string;
}

const AUTOPLAY_DURATION_MS = 6500;
const REVEAL_DURATION_S = 1.25;
const KEN_BURNS_DURATION_S = 9;
const SWIPE_THRESHOLD_PX = 44;

const EASE_CINEMATIC = [0.76, 0, 0.24, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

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

const GRAIN_SVG =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.5'/></svg>\")";

const pad = (n: number) => String(n).padStart(2, "0");

/** Splits a line into words, each revealed from behind a mask */
function MaskedLine({
  text,
  baseDelay,
  reduceMotion,
  dim,
}: {
  text: string;
  baseDelay: number;
  reduceMotion: boolean;
  dim?: boolean;
}) {
  const words = text.split(" ");
  return (
    <span className={`block ${dim ? "text-[#F8F5EF]/90" : ""}`}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={
              reduceMotion ? { opacity: 0 } : { y: "110%", rotate: 4, opacity: 0 }
            }
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { y: "-60%", opacity: 0, transition: { duration: 0.35, ease: EASE_CINEMATIC } }
            }
            transition={{
              duration: reduceMotion ? 0.15 : 0.9,
              delay: reduceMotion ? 0 : baseDelay + i * 0.07,
              ease: EASE_OUT,
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export  default function HeroSection2() {
  const reduceMotion = Boolean(useReducedMotion());
  const slideCount = HERO_SLIDES.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [seed, setSeed] = useState(0);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);

  const activeBarRef = useRef<HTMLDivElement>(null);
  const elapsedMsRef = useRef(0);
  const lastFrameMsRef = useRef<number | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  // Pointer parallax (desktop mouse only)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 });

  const safeIndex = ((activeIndex % slideCount) + slideCount) % slideCount;
  const currentSlide = HERO_SLIDES[safeIndex];
  const nextIndex = (safeIndex + 1) % slideCount;
  const nextSlide = HERO_SLIDES[nextIndex];
  const isAutoplayPaused =
    reduceMotion || !isPageVisible || isHovering || isFocusWithin;

  const resetProgress = useCallback(() => {
    elapsedMsRef.current = 0;
    lastFrameMsRef.current = null;
    if (activeBarRef.current) {
      activeBarRef.current.style.transform = "scaleX(0)";
    }
  }, []);

  const navigateTo = useCallback(
    (target: number, dir?: 1 | -1) => {
      const normalized = ((target % slideCount) + slideCount) % slideCount;
      resetProgress();
      if (normalized === safeIndex) return;
      setDirection(dir ?? (normalized > safeIndex ? 1 : -1));
      setPreviousIndex(safeIndex);
      setActiveIndex(normalized);
      setSeed((s) => s + 1);
    },
    [resetProgress, safeIndex, slideCount]
  );

  const goToNext = useCallback(() => navigateTo(safeIndex + 1, 1), [navigateTo, safeIndex]);
  const goToPrev = useCallback(() => navigateTo(safeIndex - 1, -1), [navigateTo, safeIndex]);

  // Pause when tab hidden
  useEffect(() => {
    const onVis = () => {
      const visible = document.visibilityState === "visible";
      setIsPageVisible(visible);
      if (visible) lastFrameMsRef.current = null;
    };
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Preload upcoming slide
  useEffect(() => {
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
  }, [nextSlide.image]);

  // RAF autoplay + progress (no per-frame React renders)
  useEffect(() => {
    if (isAutoplayPaused || slideCount <= 1) {
      lastFrameMsRef.current = null;
      return;
    }
    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameMsRef.current === null) lastFrameMsRef.current = now;
      const delta = Math.min(now - lastFrameMsRef.current, 100);
      lastFrameMsRef.current = now;
      elapsedMsRef.current += delta;

      const progress = Math.min(elapsedMsRef.current / AUTOPLAY_DURATION_MS, 1);
      if (activeBarRef.current) {
        activeBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (progress >= 1) {
        navigateTo(safeIndex + 1, 1);
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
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
      if (dx < 0) goToNext();
      else goToPrev();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * -22);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * -14);
  };

  const handleBlurCapture = (e: React.FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsFocusWithin(false);
    }
  };

  const hiddenClip =
    direction === 1 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Furnituno Featured Interior Showcase"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        mx.set(0);
        my.set(0);
      }}
      onFocusCapture={() => setIsFocusWithin(true)}
      onBlurCapture={handleBlurCapture}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerMove={handlePointerMove}
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-[#292624] text-[#F8F5EF] select-none touch-pan-y"
    >
      {/* ================= CINEMATIC IMAGE STACK ================= */}
      <motion.div
        style={reduceMotion ? undefined : { x: sx, y: sy }}
        className="pointer-events-none absolute -inset-[2%]"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === safeIndex;
          const isOutgoing = idx === previousIndex && !isActive;
          if (!isActive && !isOutgoing) return null;

          return (
            <motion.div
              key={slide.id}
              aria-hidden={!isActive}
              initial={
                seed === 0 || reduceMotion
                  ? false
                  : { clipPath: hiddenClip }
              }
              animate={{
                clipPath: "inset(0% 0% 0% 0%)",
                x: isOutgoing
                  ? reduceMotion
                    ? "0%"
                    : direction === 1
                      ? "-14%"
                      : "14%"
                  : "0%",
              }}
              transition={{
                clipPath: {
                  duration: reduceMotion ? 0.2 : REVEAL_DURATION_S,
                  ease: EASE_CINEMATIC,
                },
                x: {
                  duration: reduceMotion ? 0.2 : REVEAL_DURATION_S,
                  ease: EASE_CINEMATIC,
                },
              }}
              onAnimationComplete={() => {
                if (isActive) setPreviousIndex(null);
              }}
              style={{ zIndex: isActive ? 2 : 1 }}
              className="absolute inset-0 overflow-hidden will-change-[clip-path,transform]"
            >
              {/* Settling Ken Burns: begins zoomed-in and eases outward */}
              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { scale: 1.18, x: slide.drift.xFrom, y: slide.drift.yFrom }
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

              <div className={`absolute inset-0 ${slide.scrimBottomClass}`} />
              <div className={`absolute inset-0 ${slide.scrimLeftClass}`} />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Cinematic finishing: vignette, grain, top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(41,38,36,0.55) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.07] mix-blend-overlay"
        style={{ backgroundImage: GRAIN_SVG }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-[#292624]/45 to-transparent"
      />

      {/* Letterbox bars that breathe on every transition */}
      <motion.div
        key={`bar-top-${seed}`}
        aria-hidden="true"
        initial={seed === 0 || reduceMotion ? false : { scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.1, ease: EASE_CINEMATIC }}
        className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-[7svh] origin-top bg-[#292624]"
      />
      <motion.div
        key={`bar-bottom-${seed}`}
        aria-hidden="true"
        initial={seed === 0 || reduceMotion ? false : { scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.1, ease: EASE_CINEMATIC }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[7svh] origin-bottom bg-[#292624]"
      />

      {/* Vertical large counter (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-1/2 z-20 hidden -translate-y-1/2 lg:right-20 lg:block"
      >
        <div
          style={{ fontFamily: "var(--font-heading), sans-serif" }}
          className="relative h-[7.5rem] overflow-hidden text-right text-[7.5rem] font-medium leading-none tracking-[-0.06em] tabular-nums text-[#F8F5EF]/[0.12]"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={safeIndex}
              initial={{ y: direction === 1 ? "100%" : "-100%" }}
              animate={{ y: "0%" }}
              exit={{ y: direction === 1 ? "-100%" : "100%" }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
              className="block"
            >
              {pad(safeIndex + 1)}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* ================= FOREGROUND CONTENT ================= */}
      <div className="relative z-20 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-end px-5 pt-24 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-10 sm:pb-10 lg:px-20 lg:pb-12">
        <div className="max-w-[720px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={currentSlide.id} className="space-y-4 sm:space-y-6">
              {/* Eyebrow with drawing line */}
              <div className="flex items-center gap-3">
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT }}
                  className="block h-px w-10 origin-left bg-[#A7674B] sm:w-14"
                />
                <motion.span
                  style={{ fontFamily: "var(--font-label), sans-serif" }}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT }}
                  className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#F8F5EF]/90 sm:text-[13px]"
                >
                  {currentSlide.eyebrow}
                </motion.span>
              </div>

              {/* Headline: per-word masked rise */}
              <h2
                style={{ fontFamily: "var(--font-heading), sans-serif" }}
                className="text-[clamp(2.5rem,5.8vw,5.25rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#F8F5EF]"
              >
                <MaskedLine
                  text={currentSlide.headline[0]}
                  baseDelay={0.2}
                  reduceMotion={reduceMotion}
                />
                <MaskedLine
                  text={currentSlide.headline[1]}
                  baseDelay={0.38}
                  reduceMotion={reduceMotion}
                  dim
                />
              </h2>

              <motion.p
                style={{ fontFamily: "var(--font-body), sans-serif" }}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
                transition={{ duration: 0.8, delay: reduceMotion ? 0 : 0.7, ease: EASE_OUT }}
                className="max-w-[46ch] text-[14.5px] leading-[1.7] text-[#F8F5EF]/82 sm:text-[16px]"
              >
                {currentSlide.description}
              </motion.p>

              <motion.div
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
                transition={{ duration: 0.7, delay: reduceMotion ? 0 : 0.85, ease: EASE_OUT }}
                className="flex flex-wrap items-center gap-3.5 pt-1 sm:pt-2"
              >
                <Link
                  href={currentSlide.primaryCta.href}
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                  className="group relative inline-flex h-11 items-center gap-2.5 overflow-hidden rounded-full bg-[#A7674B] px-6 text-[14px] font-medium text-[#F8F5EF] no-underline transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF] active:scale-[0.98] sm:h-12 sm:px-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-[#781E24] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0"
                  />
                  <span className="relative">{currentSlide.primaryCta.label}</span>
                  <ArrowRightIcon className="relative size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href={currentSlide.secondaryCta.href}
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                  className="group inline-flex h-11 items-center gap-2 rounded-full border border-[#F8F5EF]/35 bg-[#292624]/30 px-5 text-[14px] font-medium text-[#F8F5EF] no-underline backdrop-blur-md transition-colors duration-300 hover:border-[#F8F5EF]/80 hover:bg-[#F8F5EF]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF] active:scale-[0.98] sm:h-12 sm:px-6"
                >
                  <span>{currentSlide.secondaryCta.label}</span>
                  <ArrowUpRightIcon className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ================= BOTTOM NAV ================= */}
        <div className="mt-8 flex flex-col gap-4 border-t border-[#F8F5EF]/18 pt-4 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:pt-5">
          {/* Segmented progress: one bar per slide */}
          <div
            role="tablist"
            aria-label="Select hero slide"
            className="flex flex-1 items-center gap-3 sm:gap-4"
          >
            <span
              style={{ fontFamily: "var(--font-label), sans-serif" }}
              aria-live="polite"
              className="shrink-0 text-[12.5px] font-medium tracking-[0.12em] tabular-nums"
            >
              {pad(safeIndex + 1)}
              <span className="text-[#81766C]"> / </span>
              <span className="text-[#F8F5EF]/60">{pad(slideCount)}</span>
            </span>

            <div className="flex max-w-[420px] flex-1 items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === safeIndex;
                const isDone = idx < safeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
                    onClick={() => navigateTo(idx)}
                    className="group flex h-8 flex-1 cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF]"
                  >
                    <span className="relative block h-[2px] w-full overflow-hidden rounded-full bg-[#F8F5EF]/22 transition-[height] duration-200 group-hover:h-[4px]">
                      <span
                        ref={isSelected ? activeBarRef : undefined}
                        className="absolute inset-0 origin-left bg-gradient-to-r from-[#A7674B] to-[#F8F5EF]"
                        style={{
                          transform: isDone
                            ? "scaleX(1)"
                            : isSelected && reduceMotion
                              ? "scaleX(1)"
                              : "scaleX(0)",
                        }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Next-slide preview + arrows */}
          <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-5">
            <button
              type="button"
              onClick={goToNext}
              aria-label={`Next: ${nextSlide.eyebrow}`}
              className="group hidden cursor-pointer items-center gap-3 rounded-full border border-[#F8F5EF]/20 bg-[#292624]/35 py-1.5 pl-1.5 pr-5 text-left backdrop-blur-md transition-colors duration-300 hover:border-[#F8F5EF]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF] md:flex"
            >
              <span className="relative block size-11 overflow-hidden rounded-full">
                <Image
                  src={nextSlide.image}
                  alt=""
                  fill
                  sizes="44px"
                  draggable={false}
                  className="object-cover transition-transform duration-700 group-hover:scale-125"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span
                  style={{ fontFamily: "var(--font-label), sans-serif" }}
                  className="text-[10px] uppercase tracking-[0.2em] text-[#F8F5EF]/55"
                >
                  Next
                </span>
                <span
                  style={{ fontFamily: "var(--font-body), sans-serif" }}
                  className="text-[13px] font-medium text-[#F8F5EF]"
                >
                  {nextSlide.eyebrow}
                </span>
              </span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="group inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-[#F8F5EF]/30 bg-[#292624]/35 text-[#F8F5EF] backdrop-blur-md transition-colors duration-200 hover:border-[#F8F5EF]/75 hover:bg-[#A7674B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF] active:scale-95"
              >
                <ArrowLeftIcon className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="group inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-[#F8F5EF]/30 bg-[#292624]/35 text-[#F8F5EF] backdrop-blur-md transition-colors duration-200 hover:border-[#F8F5EF]/75 hover:bg-[#A7674B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF] active:scale-95"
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

