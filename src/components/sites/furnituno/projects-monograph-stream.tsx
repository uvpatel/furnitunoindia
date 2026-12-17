"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/furnituno";
import { ArrowUpRightIcon } from "./icons";

const FOLIO_EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface MonographSpreadProps {
  project: ProjectItem;
  index: number;
  isActive: boolean;
  onSelect: (project: ProjectItem, originRect: DOMRect | null) => void;
}

function MonographSpread({
  project,
  index,
  isActive,
  onSelect,
}: MonographSpreadProps) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLButtonElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.03, 1.0]);
  const copyY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  const variant = index % 3;
  const formattedIndex = String(index + 1).padStart(2, "0");

  const handleOpen = () => {
    onSelect(project, frameRef.current?.getBoundingClientRect() ?? null);
  };

  // Pattern 2: Full-bleed panoramic architectural centerpiece with floating warm-stone dossier plaque
  if (variant === 2) {
    return (
      <article
        ref={containerRef}
        className="relative py-4"
        aria-label={`${project.title} editorial feature`}
      >
        <motion.div
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, clipPath: "inset(6% 0% 6% 0% round 28px)" }
          }
          whileInView={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 28px)" }
          }
          viewport={{ once: true, amount: 0.16 }}
          transition={{
            duration: reduceMotion ? 0.2 : 0.85,
            ease: FOLIO_EASE_OUT,
          }}
          className="relative overflow-hidden rounded-[28px] bg-[#ece6de] ring-1 ring-black/[0.06]"
        >
          <button
            ref={frameRef}
            type="button"
            onClick={handleOpen}
            className="group relative block h-[360px] sm:h-[460px] lg:h-[540px] w-full overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
          >
            <motion.div
              style={
                reduceMotion ? undefined : { y: imageY, scale: imageScale }
              }
              className="absolute inset-[-6%] will-change-transform"
            >
              <Image
                src={project.image}
                alt={`${project.title} — ${project.location}`}
                fill
                sizes="(max-width: 1200px) 100vw, 1280px"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </motion.div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/75 via-[#151311]/15 to-transparent" />

            <div className="pointer-events-none absolute top-5 left-5 sm:top-7 sm:left-7 flex items-center gap-2.5">
              <span className="font-label rounded-full bg-white/94 px-3.5 py-1 text-[11.5px] font-medium tabular-nums text-[#151311]">
                {formattedIndex} · {project.category}
              </span>
              {isActive && (
                <span className="font-label rounded-full bg-[var(--color-brand-terracotta)] px-3 py-1 text-[11px] font-medium text-white">
                  In Spotlight
                </span>
              )}
            </div>

            <span className="pointer-events-none absolute top-5 right-5 sm:top-7 sm:right-7 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/94 text-[#151311] shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
              <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </button>

          {/* Overlapping Architectural Plaque */}
          <motion.div
            style={reduceMotion ? undefined : { y: copyY }}
            className="relative z-10 mx-4 -mt-12 mb-4 sm:mx-8 sm:-mt-16 sm:mb-8 lg:ml-auto lg:mr-8 lg:max-w-[540px] rounded-[22px] border border-black/[0.07] bg-[#FAF7F2]/96 p-6 sm:p-7 backdrop-blur-md shadow-[0_20px_50px_rgba(21,19,17,0.12)]"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--color-brand-terracotta)]">
                {project.location}
              </p>
              {project.timeline && (
                <span className="font-label text-[11.5px] text-[#6f6962]">
                  {project.timeline}
                </span>
              )}
            </div>

            <h3 className="mt-1.5 font-heading text-[26px] sm:text-[32px] font-normal leading-[1.12] tracking-[-0.02em] text-[#151311]">
              {project.title}
            </h3>

            <p className="mt-2 font-body text-[15px] leading-[1.6] text-[#6f6962]">
              {project.tagline} — {project.scope}.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-black/8 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.materials?.slice(0, 3).map((mat) => (
                  <span
                    key={mat}
                    className="font-label rounded-full bg-white px-3 py-1 text-[11.5px] text-[#151311] ring-1 ring-black/6"
                  >
                    {mat}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={handleOpen}
                className="font-label inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#151311] transition-colors hover:text-[var(--color-brand-terracotta)] cursor-pointer"
              >
                <span>Explore Dossier</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </article>
    );
  }

  const isReversed = variant === 1;

  // Patterns 0 & 1: Asymmetrical staggered architectural plates with floating margin notes
  return (
    <article
      ref={containerRef}
      className={cn(
        "flex flex-col gap-7 lg:items-center lg:gap-14",
        isReversed ? "lg:flex-row-reverse lg:pl-[5%]" : "lg:flex-row lg:pr-[5%]"
      )}
    >
      {/* Architectural Photo Plate */}
      <motion.div
        initial={
          reduceMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 24, clipPath: "inset(8% 0% 0% 0% round 24px)" }
        }
        whileInView={
          reduceMotion
            ? { opacity: 1 }
            : { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 24px)" }
        }
        viewport={{ once: true, amount: 0.16 }}
        transition={{
          duration: reduceMotion ? 0.2 : 0.82,
          ease: FOLIO_EASE_OUT,
        }}
        className={cn(
          "relative w-full shrink-0 overflow-hidden rounded-[24px] bg-[#ece6de] ring-1 ring-black/[0.06]",
          isReversed ? "lg:w-[54%]" : "lg:w-[60%]"
        )}
      >
        <button
          ref={frameRef}
          type="button"
          onClick={handleOpen}
          aria-label={`Open ${project.title} project details`}
          className={cn(
            "group relative block w-full overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]",
            isReversed
              ? "h-[320px] sm:h-[410px] lg:h-[470px]"
              : "h-[310px] sm:h-[390px] lg:h-[440px]"
          )}
        >
          <motion.div
            style={reduceMotion ? undefined : { y: imageY, scale: imageScale }}
            className="absolute inset-[-6%] will-change-transform"
          >
            <Image
              src={project.image}
              alt={`${project.title} — ${project.location}`}
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.035] motion-reduce:transition-none"
            />
          </motion.div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/45 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

          <div className="pointer-events-none absolute top-4 left-4 right-4 sm:top-5 sm:left-5 sm:right-5 flex items-center justify-between gap-2">
            <span className="font-label rounded-full bg-white/94 px-3.5 py-1 text-[11.5px] font-medium text-[#151311] shadow-sm">
              {project.category}
            </span>

            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/94 text-[#151311] shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </button>
      </motion.div>

      {/* Editorial Margin Notes */}
      <motion.div
        style={reduceMotion ? undefined : { y: copyY }}
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: reduceMotion ? 0.18 : 0.72,
          delay: reduceMotion ? 0 : 0.08,
          ease: FOLIO_EASE_OUT,
        }}
        className="flex-1 space-y-5"
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-black/10 pb-3">
          <div className="flex items-baseline gap-3">
            <span className="font-heading text-[34px] sm:text-[42px] font-normal leading-none tracking-[-0.04em] text-[#151311]/18 tabular-nums">
              {formattedIndex}
            </span>
            <p className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--color-brand-terracotta)]">
              {project.location}
            </p>
          </div>
          {project.timeline && (
            <span className="font-label text-[12px] text-[#6f6962]">
              {project.timeline}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="font-heading text-[28px] sm:text-[34px] font-normal leading-[1.12] tracking-[-0.025em] text-[#151311]">
            {project.title}
          </h3>
          <p className="font-body text-[16px] leading-[1.55] text-[#151311]/85">
            {project.tagline}
          </p>
          <p className="font-body text-[14.5px] leading-[1.65] text-[#6f6962]">
            {project.scope}.
          </p>
        </div>

        {project.materials && project.materials.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {project.materials.map((mat) => (
              <span
                key={mat}
                className="font-label rounded-full bg-[#f4f2ef] px-3.5 py-1 text-[12px] text-[#151311]"
              >
                {mat}
              </span>
            ))}
          </div>
        )}

        <div className="pt-2">
          <button
            type="button"
            onClick={handleOpen}
            className="group/btn inline-flex items-center gap-2.5 rounded-full border border-black/14 bg-white px-5 py-2.5 font-body text-[13.5px] font-medium text-[#151311] transition-all duration-200 hover:border-[var(--color-brand-terracotta)] hover:bg-[var(--color-brand-terracotta)] hover:text-white cursor-pointer"
          >
            <span>View Project Dossier</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>
        </div>
      </motion.div>
    </article>
  );
}

interface ProjectsMonographStreamProps {
  projects: ProjectItem[];
  activeSlug: string | undefined;
  onInspectProject: (project: ProjectItem, originRect: DOMRect | null) => void;
}

export function ProjectsMonographStream({
  projects,
  activeSlug,
  onInspectProject,
}: ProjectsMonographStreamProps) {
  if (projects.length === 0) return null;

  return (
    <section
      aria-label="Architectural Monograph Walkthrough"
      className="pt-14 md:pt-20"
    >
      <div className="mb-10 md:mb-14 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-t border-black/10 pt-8">
        <div>
          <p className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
            Architectural Monograph
          </p>
          <h2 className="mt-1 font-heading text-[26px] sm:text-[32px] font-normal tracking-[-0.02em] text-[#151311]">
            Spaces in Detail
          </h2>
        </div>
        <p className="font-body max-w-[40ch] text-[14px] leading-[1.6] text-[#6f6962]">
          Scroll through each commission individually—material palettes,
          joinery scope, and completed environments.
        </p>
      </div>

      <div className="flex flex-col gap-20 md:gap-28">
        {projects.map((project, index) => (
          <MonographSpread
            key={project.slug}
            project={project}
            index={index}
            isActive={project.slug === activeSlug}
            onSelect={onInspectProject}
          />
        ))}
      </div>
    </section>
  );
}
