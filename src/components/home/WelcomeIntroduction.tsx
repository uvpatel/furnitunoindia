"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { SERVICES } from "@/lib/furnituno-data";
import { IMAGE_SIZES } from "@/lib/assets/images";
import { OptimizedImage } from "@/components/ui/optimized-image";

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "@/components/sites/furnituno/icons";

import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import { DecorativeBackground } from "@/components/ui/decorative-background";

import {
  DURATION,
  EASE_EDITORIAL,
  VIEWPORT_ONCE,
} from "@/components/animations/motion-tokens";

const HERITAGE_HIGHLIGHTS = [
  { value: "1981", label: "Craft Heritage" },
  { value: "5 Countries", label: "Global Sourcing" },
  { value: "Made to Order", label: "Custom Studio" },
] as const;

const STUDIO_IMAGES = [
  {
    src: "/home/brushing.png",
    alt: "Artisan hand-brushing wood grain at Furnituno studio",
  },
  {
    src: "/home/spraying.png",
    alt: "Precision wood finishing and spraying at Furnituno studio",
  },
  {
    src: "/home/carving.jpg",
    alt: "Detailed traditional wood carving by Furnituno craftsmen",
  },
] as const;

const AUTOPLAY_INTERVAL_MS = 2000;
const SWIPE_CONFIDENCE_THRESHOLD = 50;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
  }),
  center: {
    x: 0,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
  }),
};

/* =========================================
    SERVICE CARD
========================================= */

type ServiceCardProps = {
  index: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  badge?: string;
  href?: string;
};

function ServiceCard({
  index,
  title,
  description,
  image,
  imageAlt,
  objectPosition = "object-center",
  badge,
  href,
}: ServiceCardProps) {
  return (
    <article className="group relative flex h-full w-full flex-col rounded-[24px] border border-black/[0.07] bg-[#F4F2EF] p-2 transition-all duration-500 ease-out hover:border-[#A56247]/35 hover:bg-white hover:shadow-[0_24px_48px_-20px_rgba(21,19,17,0.22)] motion-safe:hover:-translate-y-1.5 motion-reduce:transition-none dark:border-white/[0.08] dark:bg-[#1D1A17] dark:hover:bg-[#24201C] dark:hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.6)]">
      {/* Photo */}
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-[18px] bg-[#EAE5DE] dark:bg-[#29241F] sm:aspect-[4/4.4]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
          quality={85}
          className={`object-cover ${objectPosition} transition-transform duration-[900ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.06] motion-reduce:transition-none`}
        />

        {badge && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#151311]/55 to-transparent"
            />
            <span className="absolute bottom-3 left-3 rounded-full border border-white/25 bg-[#151311]/55 px-3 py-1.5 font-label text-[10px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md">
              {badge}
            </span>
          </>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-[21px] font-medium leading-[1.25] tracking-[-0.025em] text-[#151311] dark:text-[#F4F2EF]">
            {href ? (
              <Link
                href={href}
                className="no-underline after:absolute after:inset-0 after:rounded-[24px] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[#A56247]"
              >
                {title}
              </Link>
            ) : (
              title
            )}
          </h3>

          <span
            aria-hidden="true"
            className="pt-1 font-label text-[11px] font-medium tracking-[0.14em] text-[#A56247]"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="my-3.5 h-px w-8 bg-[#A56247] transition-all duration-500 group-hover:w-16 motion-reduce:transition-none"
        />

        <p className="font-body text-[13.5px] leading-[1.75] text-[#625B54] dark:text-[#A89F95]">
          {description}
        </p>

        {href && (
          <span
            aria-hidden="true"
            className="mt-auto flex items-center gap-1.5 pt-5 font-body text-[13px] font-medium text-[#A56247]"
          >
            Explore
            <ArrowUpRightIcon className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </article>
  );
}

/* =========================================
    MAIN SECTION
========================================= */

export function WelcomeIntroduction() {
  const reduceMotion = useReducedMotion();
  const imageWrapRef = useRef<HTMLDivElement>(null);

  const [[activeIndex, direction], setSlide] = useState<[number, number]>([
    0,
    1,
  ]);

  const [isPaused, setIsPaused] = useState(false);

  const paginate = useCallback((newDirection: number) => {
    setSlide(([prevIndex]) => [
      (prevIndex + newDirection + STUDIO_IMAGES.length) %
        STUDIO_IMAGES.length,
      newDirection,
    ]);
  }, []);

  const goToSlide = useCallback((targetIndex: number) => {
    setSlide(([prevIndex]) => {
      if (targetIndex === prevIndex) return [prevIndex, 1];

      return [targetIndex, targetIndex > prevIndex ? 1 : -1];
    });
  }, []);

  useEffect(() => {
    if (isPaused || reduceMotion) return;

    const timer = setInterval(() => {
      paginate(1);
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isPaused, paginate, reduceMotion]);

  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-16, 16]);

  return (
    <section
      aria-labelledby="welcome-furnituno-heading"
      className="bp-container relative isolate py-20 md:py-28 lg:py-32"
    >
      <DecorativeBackground variant="editorial-right" />
      {/* =========================================
          INTRODUCTION — IMAGE + STORY
      ========================================= */}

      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
        {/* Studio Image Carousel */}

        <motion.div
          ref={imageWrapRef}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{
            duration: reduceMotion ? 0.2 : DURATION.editorial,
            ease: EASE_EDITORIAL,
          }}
          className="lg:col-span-6"
        >
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="group relative h-full aspect-[4/3] min-h-[260px] overflow-hidden rounded-[22px] bg-[#f4f2ef] touch-pan-y dark:bg-[#24201c] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[500px]"
          >
            <motion.div
              style={reduceMotion ? undefined : { y: imageParallaxY }}
              className="absolute inset-x-0 -top-[6%] h-[112%] w-full"
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={STUDIO_IMAGES[activeIndex].src}
                  custom={direction}
                  variants={reduceMotion ? undefined : slideVariants}
                  initial={reduceMotion ? { opacity: 0 } : "enter"}
                  animate={reduceMotion ? { opacity: 1 } : "center"}
                  exit={reduceMotion ? { opacity: 0 } : "exit"}
                  transition={
                    reduceMotion
                      ? { duration: 0.2 }
                      : {
                          x: {
                            type: "tween",
                            duration: 0.55,
                            ease: EASE_EDITORIAL,
                          },
                        }
                  }
                  drag={reduceMotion ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (
                      info.offset.x < -SWIPE_CONFIDENCE_THRESHOLD ||
                      info.velocity.x < -400
                    ) {
                      paginate(1);
                    } else if (
                      info.offset.x > SWIPE_CONFIDENCE_THRESHOLD ||
                      info.velocity.x > 400
                    ) {
                      paginate(-1);
                    }
                  }}
                  className="absolute inset-0 cursor-grab active:cursor-grabbing"
                >
                  <OptimizedImage
                    src={STUDIO_IMAGES[activeIndex].src}
                    alt={STUDIO_IMAGES[activeIndex].alt}
                    fill
                    preset="editorial"
                    sizes={IMAGE_SIZES.halfSplit}
                    draggable={false}
                    className="select-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/50 via-transparent to-transparent"
            />

            {/* Carousel Controls */}

            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#151311]/72 px-3.5 py-1.5 font-label text-[11px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-[#939E80]" />
                Anand Studio · Est. 1981
              </span>

              <div
                className="flex items-center gap-1.5 rounded-full bg-[#151311]/60 px-2.5 py-1.5 backdrop-blur-md"
                role="tablist"
                aria-label="Studio craft photos"
              >
                {STUDIO_IMAGES.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show image ${idx + 1} of ${STUDIO_IMAGES.length}`}
                    onClick={() => goToSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-5 bg-white"
                        : "w-1.5 bg-white/45 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Introduction Content */}

        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{
            duration: reduceMotion ? 0.2 : DURATION.editorial,
            delay: reduceMotion ? 0 : 0.08,
            ease: EASE_EDITORIAL,
          }}
          className="flex flex-col justify-between gap-8 lg:col-span-6 lg:py-2"
        >
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--color-brand-terracotta)]" />

              <p className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--color-brand-terracotta)]">
                Who We Are
              </p>
            </div>

            <h2
              id="welcome-furnituno-heading"
              className="font-heading text-[clamp(2.2rem,3.6vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#151311] dark:text-[#f4efe8]"
            >
              Welcome to{" "}
              <span className="text-[var(--color-brand-terracotta)]">
                Furnituno
              </span>
            </h2>

            <div className="max-w-[54ch] space-y-4 font-body text-[15.5px] leading-[1.7] text-[#6f6962] dark:text-[#a89f95]">
              <p>
                We specialize in blending bespoke Indian artistry with
                world-class designs, offering tailored solutions for homes,
                hotels, and commercial spaces. Our commitment to quality is
                matched only by our passion for creating pieces that elevate
                every space they enter. From exclusive international sourcing to
                state-of-the-art manufacturing, every Furnituno creation is a
                statement of refined taste and timeless style.
              </p>

              <p>
                Discover the perfect balance of design and function — Welcome to
                Furnituno, where your dream interiors take shape.
              </p>
            </div>
          </div>

          {/* Heritage Highlights + Links */}

          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-2.5 border-y border-black/10 py-4 dark:border-white/10 sm:gap-4">
              {HERITAGE_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="min-w-0 space-y-0.5">
                  <p className="font-heading text-[14px] font-medium leading-tight tracking-[-0.015em] text-[#151311] dark:text-[#f4efe8] sm:text-[18px]">
                    {item.value}
                  </p>

                  <p className="font-label text-[10.5px] uppercase tracking-[0.06em] text-[#6f6962] dark:text-[#a89f95] sm:text-[11px] sm:tracking-[0.08em]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/about-us"
                className="brand-button group inline-flex h-11 items-center gap-2.5 rounded-full px-7 text-[14px] font-medium no-underline"
              >
                <span>Discover More</span>

                <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/our-projects"
                className="group inline-flex items-center gap-1.5 border-b border-black/25 pb-1 font-body text-[14px] font-medium text-[#151311] no-underline transition-colors hover:border-[var(--color-brand-terracotta)] hover:text-[var(--color-brand-terracotta)] dark:border-white/25 dark:text-[#f4efe8]"
              >
                <span>View Our Projects</span>

                <ArrowUpRightIcon className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* =========================================
          SECTION SEPARATOR
      ========================================= */}

      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
        whileInView={
          reduceMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 }
        }
        viewport={VIEWPORT_ONCE}
        transition={{
          duration: reduceMotion ? 0.2 : 0.72,
          ease: EASE_EDITORIAL,
        }}
        style={{ transformOrigin: "left center" }}
        className="mb-10 mt-14 h-px w-full bg-black/10 dark:bg-white/10 md:mb-12 md:mt-16"
      />

      {/* =========================================
          SERVICES
      ========================================= */}

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end md:mb-10">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-7 bg-[#A56247]" />

            <p className="font-label text-[11px] font-medium uppercase tracking-[0.2em] text-[#A56247]">
              What We Offer
            </p>
          </div>

          <h2 className="font-heading text-3xl font-medium leading-tight tracking-[-0.035em] text-[#151311] dark:text-[#F4F2EF] md:text-4xl">
            Our Expertise
          </h2>
        </div>

        <p className="max-w-[380px] font-body text-[14px] leading-[1.8] text-[#6f6962] dark:text-[#A89F95]">
          From bespoke creations to international sourcing and complete
          interior transformations, we bring every detail together.
        </p>
      </div>

      <StaggerContainer
        staggerStep={0.1}
        className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6"
      >
        {SERVICES.map((svc, idx) => (
          <StaggerItem
            key={svc.id}
            distance={reduceMotion ? 0 : 20}
            className="flex h-full"
          >
            <ServiceCard
              index={idx}
              title={svc.title}
              description={svc.description}
              image={svc.image}
              imageAlt={svc.imageAlt}
              objectPosition={svc.objectPosition}
              badge={
                svc.id === "fabric-protection"
                  ? "Powered by Vetro Power"
                  : undefined
              }
            />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}

export default WelcomeIntroduction;