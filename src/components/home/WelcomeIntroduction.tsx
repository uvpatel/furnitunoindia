"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { HERO_ASSETS, SERVICES } from "@/lib/furnituno-data";
import { IMAGE_SIZES } from "@/lib/assets/images";
import { OptimizedImage } from "@/components/ui/optimized-image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ServiceGlyph,
} from "@/components/sites/furnituno/icons";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import {
  DURATION,
  EASE_EDITORIAL,
  VIEWPORT_ONCE,
} from "@/components/animations/motion-tokens";

const SERVICE_DISPLAY_TITLES: Record<string, string> = {
  bespoke: "Bespoke Furniture & Design Studio",
  sourcing: "International Sourcing",
  interior: "Interior Design & Styling",
  turnkey: "Turnkey Solutions & Coordination",
};

const HERITAGE_HIGHLIGHTS = [
  { value: "1981", label: "Craft Heritage" },
  { value: "5 Countries", label: "Global Sourcing" },
  { value: "Made to Order", label: "Custom Studio" },
] as const;

export function WelcomeIntroduction() {
  const reduceMotion = useReducedMotion();
  const imageWrapRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-16, 16]);

  return (
    <section
      aria-labelledby="welcome-furnituno-heading"
      className="bp-container py-20 md:py-28 lg:py-32"
    >
      {/* Top Architectural Split: Image + Aligned Story */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
        {/* Left: Parallax Framed Studio Photograph */}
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
          <div className="group relative h-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto min-h-[260px] lg:min-h-[500px] overflow-hidden rounded-[22px] bg-[#f4f2ef] dark:bg-[#24201c]">
            <motion.div
              style={reduceMotion ? undefined : { y: imageParallaxY }}
              className="absolute inset-x-0 -top-[6%] h-[112%] w-full"
            >
              <OptimizedImage
                src={HERO_ASSETS.aboutRoom}
                alt="Warm tailored living interior by Furnituno"
                fill
                preset="editorial"
                sizes={IMAGE_SIZES.halfSplit}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
            </motion.div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/50 via-transparent to-transparent"
            />

            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#151311]/72 px-3.5 py-1.5 font-label text-[11px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[#939E80]"
                />
                <span>Anand Studio · Est. 1981</span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right: Balanced Story Column (aligned top-to-bottom with image) */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{
            duration: reduceMotion ? 0.2 : DURATION.editorial,
            delay: reduceMotion ? 0 : 0.08,
            ease: EASE_EDITORIAL,
          }}
          className="lg:col-span-6 flex flex-col justify-between gap-8 lg:py-2"
        >
          {/* Eyebrow + Headline + Body */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[var(--color-brand-terracotta)]"
              />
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

          {/* Aligned Heritage Highlights + CTAs */}
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 border-y border-black/10 dark:border-white/10 py-4">
              {HERITAGE_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="min-w-0 space-y-0.5">
                  <p className="font-heading text-[14px] sm:text-[18px] font-medium leading-tight tracking-[-0.015em] text-[#151311] dark:text-[#f4efe8]">
                    {item.value}
                  </p>
                  <p className="font-label text-[10.5px] sm:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#6f6962] dark:text-[#a89f95]">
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
                className="group inline-flex items-center gap-1.5 border-b border-black/25 dark:border-white/25 pb-1 font-body text-[14px] font-medium text-[#151311] dark:text-[#f4efe8] no-underline transition-colors hover:border-[var(--color-brand-terracotta)] hover:text-[var(--color-brand-terracotta)]"
              >
                <span>View Our Projects</span>
                <ArrowUpRightIcon className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated Hairline Separator */}
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
        whileInView={reduceMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{
          duration: reduceMotion ? 0.2 : 0.72,
          ease: EASE_EDITORIAL,
        }}
        style={{ transformOrigin: "left center" }}
        className="mt-14 mb-10 h-px w-full bg-black/10 dark:bg-white/10 md:mt-16 md:mb-12"
      />

      {/* 4 Services Pillars Grid */}
      <StaggerContainer
        staggerStep={0.07}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
      >
        {SERVICES.map((svc, idx) => (
          <StaggerItem key={svc.id} distance={16} className="h-full">
            <div className="group flex h-full flex-col justify-between rounded-[18px] border border-black/[0.06] dark:border-white/[0.08] bg-[#f4f2ef]/70 dark:bg-[#1d1a17] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-brand-terracotta)]/35 hover:bg-white dark:hover:bg-[#24201c] hover:shadow-[0_14px_34px_rgba(21,19,17,0.06)] dark:hover:shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-white dark:bg-[#24201c] text-[var(--color-brand-terracotta)] shadow-[0_2px_8px_rgba(21,19,17,0.04)] transition-colors duration-300 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
                    <ServiceGlyph type={svc.icon} className="h-5 w-5" />
                  </div>

                  <span className="font-label text-[11px] font-medium tabular-nums tracking-[0.14em] text-[#6f6962]/75 dark:text-[#a89f95]/80 transition-colors duration-300 group-hover:text-[var(--color-brand-terracotta)]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-[16px] font-medium leading-[1.3] tracking-[-0.015em] text-[#151311] dark:text-[#f4efe8]">
                  {SERVICE_DISPLAY_TITLES[svc.id] ?? svc.title}
                </h3>

                <p className="mt-2 font-body text-[13.5px] leading-[1.65] text-[#6f6962] dark:text-[#a89f95]">
                  {svc.description}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="mt-6 h-[2px] w-8 rounded-full bg-[var(--color-brand-terracotta)]/30 transition-all duration-300 group-hover:w-14 group-hover:bg-[var(--color-brand-terracotta)]"
              />
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}

export default WelcomeIntroduction;
