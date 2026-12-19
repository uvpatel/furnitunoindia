"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
} from "motion/react";

import { VIEWPORT_ONCE } from "@/components/animations/motion-tokens";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  QuoteIcon,
} from "@/components/sites/furnituno/icons";
import { cn } from "@/lib/utils";
import { TESTIMONIAL_STORIES, type TestimonialStory } from "./testimonial-data";
import {
  authorSlideVariants,
  EDITORIAL_EASE,
  quoteContainerVariants,
  quoteWordVariants,
  sceneFrameVariants,
  sectionHeaderVariants,
  TESTIMONIAL_AUTOPLAY_MS,
} from "./testimonial-motion";

interface SlideState {
  index: number;
  direction: number;
}

const SWIPE_OFFSET_THRESHOLD = 48;
const SWIPE_VELOCITY_THRESHOLD = 280;

function AnimatedQuote({
  quote,
  storyId,
  reducedMotion,
}: {
  quote: string;
  storyId: string;
  reducedMotion: boolean;
}) {
  const words = quote.split(" ");

  if (reducedMotion) {
    return (
      <motion.blockquote
        key={storyId}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.01 }}
        className="font-heading max-w-[34ch] text-[#171411] dark:text-[#f4efe8] tracking-[-0.022em]"
        style={{
          fontSize: "clamp(1.25rem, 2.1vw, 1.98rem)",
          lineHeight: 1.36,
        }}
      >
        &ldquo;{quote}&rdquo;
      </motion.blockquote>
    );
  }

  return (
    <motion.blockquote
      key={storyId}
      variants={quoteContainerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="font-heading max-w-[34ch] text-[#171411] tracking-[-0.022em]"
      style={{
        fontSize: "clamp(1.25rem, 2.1vw, 1.98rem)",
        lineHeight: 1.36,
      }}
    >
      <motion.span
        variants={quoteWordVariants}
        className="mr-0.5 inline-block text-[#a56247]"
        aria-hidden="true"
      >
        &ldquo;
      </motion.span>
      {words.map((word, idx) => (
        <motion.span
          key={`${storyId}-w-${idx}`}
          variants={quoteWordVariants}
          className="inline-block will-change-transform"
        >
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
      <motion.span
        variants={quoteWordVariants}
        className="ml-0.5 inline-block text-[#a56247]"
        aria-hidden="true"
      >
        &rdquo;
      </motion.span>
    </motion.blockquote>
  );
}

export function TestimonialEditorialSection({
  stories = TESTIMONIAL_STORIES,
}: {
  stories?: TestimonialStory[];
}) {
  const [slide, setSlide] = useState<SlideState>({ index: 0, direction: 1 });
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.25 });
  const headerInView = useInView(sectionRef, VIEWPORT_ONCE);
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  const total = stories.length;
  const activeIndex = total > 0 ? ((slide.index % total) + total) % total : 0;
  const activeStory = stories[activeIndex];

  const progress = useMotionValue(0);
  const elapsedRef = useRef(0);

  const goToIndex = useCallback(
    (nextIndex: number, explicitDirection?: number) => {
      if (total <= 1) return;
      elapsedRef.current = 0;
      progress.set(0);

      setSlide((prev) => {
        const normalizedNext = ((nextIndex % total) + total) % total;
        if (normalizedNext === prev.index) {
          return prev;
        }
        const computedDirection =
          explicitDirection ?? (normalizedNext > prev.index ? 1 : -1);
        return {
          index: normalizedNext,
          direction: computedDirection,
        };
      });
    },
    [progress, total],
  );

  const handleNext = useCallback(() => {
    goToIndex(activeIndex + 1, 1);
  }, [activeIndex, goToIndex]);

  const handlePrev = useCallback(() => {
    goToIndex(activeIndex - 1, -1);
  }, [activeIndex, goToIndex]);

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const isAutoplayPaused =
    reducedMotion ||
    total <= 1 ||
    !isInView ||
    isHovered ||
    isFocusWithin ||
    isTabHidden ||
    isDragging;

  useEffect(() => {
    if (isAutoplayPaused) {
      return;
    }

    let frameId = 0;
    let lastTimestamp = performance.now();

    const step = (now: number) => {
      const delta = now - lastTimestamp;
      lastTimestamp = now;
      elapsedRef.current += delta;

      const ratio = Math.min(elapsedRef.current / TESTIMONIAL_AUTOPLAY_MS, 1);
      progress.set(ratio);

      if (ratio >= 1) {
        elapsedRef.current = 0;
        progress.set(0);
        setSlide((prev) => ({
          index: (prev.index + 1) % total,
          direction: 1,
        }));
        return;
      }

      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [activeIndex, isAutoplayPaused, progress, total]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrev();
      }
    },
    [handleNext, handlePrev],
  );

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      setIsDragging(false);
      if (total <= 1) return;

      const swipedLeft =
        info.offset.x < -SWIPE_OFFSET_THRESHOLD ||
        info.velocity.x < -SWIPE_VELOCITY_THRESHOLD;
      const swipedRight =
        info.offset.x > SWIPE_OFFSET_THRESHOLD ||
        info.velocity.x > SWIPE_VELOCITY_THRESHOLD;

      if (swipedLeft) {
        handleNext();
      } else if (swipedRight) {
        handlePrev();
      }
    },
    [handleNext, handlePrev, total],
  );

  if (!activeStory) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="testimonial-heading"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
      className="space-y-8 md:space-y-12"
    >
      {/* Editorial Section Header */}
      <motion.div
        variants={sectionHeaderVariants}
        initial={reducedMotion ? false : "hidden"}
        animate={headerInView || reducedMotion ? "visible" : "hidden"}
        className="flex flex-col gap-6 border-b border-[#e5dfd7] dark:border-white/10 pb-6 md:flex-row md:items-end md:justify-between md:pb-8"
      >
        <div className="space-y-3">
          <p className="font-body text-[11px] font-medium uppercase tracking-[0.22em] text-[#a56247]">
            Customer Stories
          </p>
          <h2
            id="testimonial-heading"
            className="font-heading max-w-[18ch] text-[#151311] dark:text-[#f4efe8] tracking-[-0.03em]"
            style={{
              fontSize: "clamp(2rem, 3.8vw, 3.35rem)",
              lineHeight: 1.06,
            }}
          >
            Trusted by architects and discerning homes
          </h2>
        </div>

        {/* Counter & Editorial Prev / Next Controls */}
        <div className="flex items-center justify-between gap-6 md:justify-end">
          <div className="font-body flex items-center gap-3 text-[12px] font-medium tracking-[0.14em] text-[#6f6962] dark:text-[#a89f95]">
            <span className="tabular-nums text-[#151311] dark:text-[#f4efe8]">
              {activeStory.indexLabel}
            </span>
            <span className="h-[1px] w-6 bg-[#d6cfc6] dark:bg-white/20" aria-hidden="true" />
            <span className="tabular-nums">
              {String(total).padStart(2, "0")}
            </span>
            <span className="sr-only">
              Story {activeIndex + 1} of {total}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous customer story"
              className="font-body inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d9d1c7] dark:border-white/15 bg-white dark:bg-[#24201c] text-[#151311] dark:text-[#f4efe8] transition-colors duration-200 hover:border-[#a56247] hover:text-[#a56247] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a56247] focus-visible:ring-offset-2 active:scale-[0.97]"
            >
              <ArrowLeftIcon size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next customer story"
              className="font-body inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d9d1c7] dark:border-white/15 bg-white dark:bg-[#24201c] text-[#151311] dark:text-[#f4efe8] transition-colors duration-200 hover:border-[#a56247] hover:text-[#a56247] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a56247] focus-visible:ring-offset-2 active:scale-[0.97]"
            >
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Main Single-Story Asymmetric Stage */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Architectural Scene Frame */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden border border-[#e5dfd7] dark:border-white/10 bg-[#f4f2ef] dark:bg-[#24201c]">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f4f2ef] dark:bg-[#24201c] sm:aspect-[16/10] lg:aspect-[4/5]">
              <AnimatePresence
                mode="wait"
                initial={false}
                custom={slide.direction}
              >
                <motion.div
                  key={activeStory.id}
                  custom={slide.direction}
                  variants={reducedMotion ? undefined : sceneFrameVariants}
                  initial={reducedMotion ? { opacity: 0 } : "enter"}
                  animate={reducedMotion ? { opacity: 1 } : "center"}
                  exit={reducedMotion ? { opacity: 0 } : "exit"}
                  transition={reducedMotion ? { duration: 0.01 } : undefined}
                  className="absolute inset-0 will-change-transform"
                >
                  <Image
                    src={activeStory.image.src}
                    alt={activeStory.image.alt}
                    fill
                    quality={80}
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Clean Architectural Caption Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e5dfd7] dark:border-white/10 bg-white dark:bg-[#1d1a17] px-4 py-3">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={`${activeStory.id}-caption`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: reducedMotion ? 0.01 : 0.24,
                    ease: EDITORIAL_EASE,
                  }}
                  className="font-body text-[12px] tracking-[0.02em] text-[#6f6962] dark:text-[#a89f95]"
                >
                  {activeStory.image.caption}
                </motion.p>
              </AnimatePresence>
              <span className="font-body shrink-0 text-[11px] font-medium uppercase tracking-[0.14em] text-[#a56247]">
                Studio {activeStory.indexLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Quote & Story Selector Column */}
        <div className="flex flex-col justify-between gap-8 lg:col-span-7 lg:py-2">
          {/* Draggable / Swipeable Quote Region */}
          <motion.div
            drag={reducedMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={handleDragEnd}
            aria-live="polite"
            aria-atomic="true"
            className="touch-pan-y cursor-grab select-none space-y-7 active:cursor-grabbing lg:space-y-9"
          >
            <div className="flex items-center justify-between">
              <span
                className="inline-flex items-center gap-2 text-[#a56247]"
                aria-hidden="true"
              >
                <QuoteIcon size={18} />
                <span className="h-[1px] w-10 bg-[#ded8d0]" />
              </span>

              <span className="font-body text-[11px] uppercase tracking-[0.16em] text-[#777069] dark:text-[#a89f95]">
                {isHovered ? "Paused on hover" : "Architect Perspective"}
              </span>
            </div>

            <div className="min-h-[180px] sm:min-h-[200px] lg:min-h-[250px]">
              <AnimatePresence mode="wait" initial={false}>
                <AnimatedQuote
                  key={activeStory.id}
                  quote={activeStory.quote}
                  storyId={activeStory.id}
                  reducedMotion={reducedMotion}
                />
              </AnimatePresence>
            </div>

            {/* Author Identity */}
            <div className="min-h-[54px]">
              <AnimatePresence
                mode="wait"
                initial={false}
                custom={slide.direction}
              >
                <motion.div
                  key={`${activeStory.id}-author`}
                  custom={slide.direction}
                  variants={reducedMotion ? undefined : authorSlideVariants}
                  initial={reducedMotion ? { opacity: 0 } : "enter"}
                  animate={reducedMotion ? { opacity: 1 } : "center"}
                  exit={reducedMotion ? { opacity: 0 } : "exit"}
                  transition={reducedMotion ? { duration: 0.01 } : undefined}
                  className="flex items-start gap-4"
                >
                  <span
                    className="mt-2.5 h-[1.5px] w-8 shrink-0 bg-[#a56247]"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <p className="font-body text-[16px] font-medium tracking-[-0.01em] text-[#151311] dark:text-[#f4efe8] md:text-[17px]">
                      {activeStory.author}
                    </p>
                    <p className="font-body text-[13.5px] leading-[1.45] text-[#6f6962] dark:text-[#a89f95]">
                      {activeStory.role}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Clickable Story Indicators with Live Progress Track */}
          <div className="space-y-3 border-t border-[#e5dfd7] dark:border-white/10 pt-6">
            <div
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              role="tablist"
              aria-label="Choose customer story"
            >
              {stories.map((story, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={story.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => goToIndex(idx)}
                    className={cn(
                      "font-body group relative flex items-center gap-3.5 overflow-hidden border px-3.5 py-3 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a56247] focus-visible:ring-offset-2",
                      isActive
                        ? "border-[#151311] dark:border-[#b87356] bg-[#f4f2ef] dark:bg-[#24201c]"
                        : "border-[#e5dfd7] dark:border-white/10 bg-white dark:bg-[#1d1a17] hover:border-[#cfc7bc] dark:hover:border-white/20 hover:bg-[#faf8f5] dark:hover:bg-[#24201c]",
                    )}
                  >
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden bg-[#ece8e1] dark:bg-[#2d2823]">
                      <Image
                        src={story.image.src}
                        alt=""
                        fill
                        quality={70}
                        sizes="44px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "font-body text-[10px] font-medium uppercase tracking-[0.16em] tabular-nums",
                            isActive ? "text-[#a56247]" : "text-[#8a8278] dark:text-[#a89f95]",
                          )}
                        >
                          {story.indexLabel}
                        </span>
                        <span className="font-body truncate text-[13.5px] font-medium text-[#151311] dark:text-[#f4efe8]">
                          {story.author}
                        </span>
                      </div>
                      <p className="font-body truncate text-[12px] text-[#6f6962] dark:text-[#a89f95]">
                        {story.role}
                      </p>
                    </div>

                    {/* Active Autoplay Progress Bar */}
                    <span
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#ded8d0]/60"
                      aria-hidden="true"
                    >
                      {isActive ? (
                        reducedMotion ? (
                          <span className="block h-full w-full bg-[#a56247]" />
                        ) : (
                          <motion.span
                            className="block h-full origin-left bg-[#a56247]"
                            style={{ scaleX: progress }}
                          />
                        )
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="font-body text-[11.5px] text-[#777069] dark:text-[#a89f95]">
              Use arrow keys, swipe, or select a studio story above.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
