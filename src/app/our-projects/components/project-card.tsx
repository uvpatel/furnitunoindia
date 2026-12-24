"use client";

import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import { IMAGE_QUALITY } from "@/lib/assets/images";
import type { PortfolioProject } from "@/lib/projects/types";
import { cn } from "@/lib/utils";

const FOLIO_EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  isLcp?: boolean;
  eager?: boolean;
}

export function ProjectCard({
  project,
  index,
  isLcp = false,
  eager = false,
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const formattedIndex = String(index + 1).padStart(2, "0");
  const isReversed = index % 2 === 1;
  const isPortrait = project.heroImage.orientation === "portrait";
  const leadSpec = project.specifications?.[1]?.value ?? project.specifications?.[0]?.value;
  const skipInitialHide = isLcp || eager;

  const cardInner = (
    <Link
      href={`/our-projects/${project.slug}`}
      className={cn(
        "group flex flex-col gap-7 rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-4 lg:items-center lg:gap-14",
        isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
      )}
    >
      {/* Architectural Photo Plate — sized cleanly to natural landscape/portrait orientation */}
      <ViewTransition
        name={`project-image-${project.slug}`}
        share="morph"
        default="none"
      >
        <div
          className={cn(
            "relative w-full shrink-0 overflow-hidden rounded-[24px] bg-[#ece6de] dark:bg-[#24201c] ring-1 ring-black/[0.06] dark:ring-white/10",
            isPortrait
              ? "aspect-[4/5] sm:max-w-[480px] lg:w-[44%] lg:max-w-none"
              : "aspect-[3/2] lg:w-[56%]"
          )}
        >
          <Image
            src={project.thumbnailImage.src}
            alt={project.heroImage.alt}
            fill
            preload={isLcp}
            fetchPriority={isLcp ? "high" : undefined}
            loading={isLcp ? undefined : eager ? "eager" : "lazy"}
            quality={IMAGE_QUALITY.editorial}
            sizes={
              isPortrait
                ? "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 480px, (max-width: 1439px) 40vw, 564px"
                : "(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 80px), (max-width: 1439px) 52vw, 720px"
            }
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none md:group-hover:scale-[1.035] motion-reduce:md:group-hover:scale-100"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/35 via-transparent to-transparent opacity-65 transition-opacity duration-400 md:group-hover:opacity-85"
          />

          {/* Top Category Pill & Arrow Indicator */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-2 sm:top-5 sm:left-5 sm:right-5">
            <span className="font-label rounded-full bg-white/94 px-3.5 py-1 text-[12px] font-medium text-[#151311] shadow-xs">
              {project.category}
            </span>

            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/94 text-[#151311] shadow-xs transition-all duration-300 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white md:group-hover:scale-105">
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </ViewTransition>

      {/* Editorial Margin Notes */}
      <div className="min-w-0 flex-1 space-y-5">
        {/* Index + Location + Optional Year */}
        <div className="flex items-baseline justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-3">
          <div className="flex items-baseline gap-3 min-w-0">
            <span className="font-heading shrink-0 text-[34px] sm:text-[42px] font-normal leading-none tracking-[-0.04em] text-[#151311]/18 dark:text-[#f4efe8]/20 tabular-nums">
              {formattedIndex}
            </span>
            {project.location && (
              <BlurRevealParagraph
                tier="card"
                className="font-label truncate text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--color-brand-terracotta)]"
              >
                {project.location}
              </BlurRevealParagraph>
            )}
          </div>

          {project.year && (
            <span className="font-label shrink-0 text-[12px] text-[#6f6962] dark:text-[#a89f95] tabular-nums">
              {project.year}
            </span>
          )}
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <BlurRevealHeading
            as="h2"
            tier="card"
            className="font-heading text-[28px] sm:text-[34px] font-normal leading-[1.12] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8] transition-colors duration-250 group-hover:text-[var(--color-brand-terracotta)]"
          >
            {project.title}
          </BlurRevealHeading>

          {leadSpec && (
            <BlurRevealParagraph
              tier="card"
              className="font-body text-[15.5px] sm:text-[16px] leading-[1.55] text-[#151311]/85 dark:text-[#f4efe8]/85"
            >
              {leadSpec}
            </BlurRevealParagraph>
          )}

          <BlurRevealParagraph
            tier="card"
            className="font-body text-[14.5px] leading-[1.65] text-[#6f6962] dark:text-[#a89f95] max-w-[56ch]"
          >
            {project.shortDescription}
          </BlurRevealParagraph>
        </div>

        {/* 3 Warm-Stone Architectural Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-label rounded-full bg-[#f4f2ef] dark:bg-[#24201c] px-3.5 py-1.5 text-[12px] text-[#151311] dark:text-[#f4efe8]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Pill */}
        <div className="pt-2">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-black/14 dark:border-white/15 bg-white dark:bg-[#24201c] px-5 py-2.5 font-body text-[13.5px] font-medium text-[#151311] dark:text-[#f4efe8] transition-all duration-250 group-hover:border-[var(--color-brand-terracotta)] group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
            <span>Explore Project</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );

  if (skipInitialHide) {
    return <article className="min-w-0">{cardInner}</article>;
  }

  return (
    <motion.article
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0.18 : 0.68,
        ease: FOLIO_EASE_OUT,
      }}
      className="min-w-0"
    >
      {cardInner}
    </motion.article>
  );
}
