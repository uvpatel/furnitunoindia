"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/furnituno";
import { ArrowUpRightIcon } from "./icons";

const FOLIO_EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface ProjectsCuratorialIndexProps {
  projects: ProjectItem[];
  onInspectProject: (project: ProjectItem, originRect: DOMRect | null) => void;
}

export function ProjectsCuratorialIndex({
  projects,
  onInspectProject,
}: ProjectsCuratorialIndexProps) {
  const reduceMotion = useReducedMotion();
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);
  const tiltDeg = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 260, damping: 28, mass: 0.65 });
  const springY = useSpring(cursorY, { stiffness: 260, damping: 28, mass: 0.65 });
  const springTilt = useSpring(tiltDeg, { stiffness: 220, damping: 24 });
  const lastXRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFinePointer || reduceMotion) return;
    const vx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    cursorX.set(e.clientX + 28);
    cursorY.set(e.clientY - 160);
    tiltDeg.set(Math.max(-5, Math.min(5, vx * 0.28)));
  };

  if (projects.length === 0) return null;

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setHoveredProject(null);
        tiltDeg.set(0);
      }}
      aria-label="Curatorial Project Index"
      className="relative"
    >
      {/* Floating spring-driven preview plate on desktop fine pointers */}
      {isFinePointer && !reduceMotion && (
        <AnimatePresence>
          {hoveredProject && (
            <motion.div
              aria-hidden="true"
              style={{
                x: springX,
                y: springY,
                rotate: springTilt,
              }}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.16 } }}
              transition={{ duration: 0.24, ease: FOLIO_EASE_OUT }}
              className="pointer-events-none fixed top-0 left-0 z-40 hidden lg:block h-[300px] w-[240px] overflow-hidden rounded-[20px] border border-black/10 bg-[#ece6de] shadow-[0_28px_64px_rgba(21,19,17,0.22)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={hoveredProject.slug}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.26, ease: FOLIO_EASE_OUT }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={hoveredProject.image}
                    alt=""
                    fill
                    sizes="240px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151311]/75 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 text-white">
                    <p className="font-label text-[10.5px] uppercase tracking-[0.12em] text-white/75">
                      {hoveredProject.category}
                    </p>
                    <p className="font-heading text-[16px] leading-tight">
                      {hoveredProject.title}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Column Legend (desktop, flex row — zero grid) */}
      <div className="hidden md:flex items-center justify-between gap-6 pb-3 px-2 text-[11.5px] font-label font-medium uppercase tracking-[0.12em] text-[#6f6962]">
        <div className="flex items-center gap-8 flex-1 min-w-0">
          <span className="w-10 shrink-0">No.</span>
          <span>Project &amp; Scope</span>
        </div>
        <div className="flex items-center gap-8 shrink-0">
          <span className="w-36">Location</span>
          <span className="w-28">Discipline</span>
          <span className="w-24">Timeline</span>
          <span className="w-10 text-right">View</span>
        </div>
      </div>

      {/* Hairline Typographic Ledger Rows */}
      <div className="divide-y divide-black/10 border-y border-black/10">
        {projects.map((project, idx) => {
          const formattedIndex = String(idx + 1).padStart(2, "0");
          const isHovered = hoveredProject?.slug === project.slug;

          return (
            <motion.button
              key={project.slug}
              type="button"
              onMouseEnter={() => setHoveredProject(project)}
              onFocus={() => setHoveredProject(project)}
              onBlur={() => setHoveredProject(null)}
              onClick={(e) =>
                onInspectProject(project, e.currentTarget.getBoundingClientRect())
              }
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.14 : 0.42,
                delay: reduceMotion ? 0 : Math.min(idx * 0.035, 0.3),
                ease: FOLIO_EASE_OUT,
              }}
              className="group relative flex w-full flex-col gap-3 px-2 py-5 text-left transition-colors duration-200 hover:bg-[#FAF7F2] md:flex-row md:items-center md:justify-between md:gap-6 md:py-6 cursor-pointer focus-visible:outline-none focus-visible:bg-[#FAF7F2] focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
            >
              {/* Left: Index + Mobile Thumbnail + Title + Scope */}
              <div className="flex items-center gap-4 md:gap-8 flex-1 min-w-0">
                <span
                  className={cn(
                    "font-label w-10 shrink-0 text-[13px] font-medium tabular-nums transition-colors duration-200",
                    isHovered
                      ? "text-[var(--color-brand-terracotta)]"
                      : "text-[#6f6962]"
                  )}
                >
                  {formattedIndex}
                </span>

                {/* Mobile-only compact thumbnail */}
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[12px] bg-[#ece6de] lg:hidden">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] md:group-hover:translate-x-2 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                  <h3 className="font-heading truncate text-[21px] sm:text-[26px] font-normal leading-[1.15] tracking-[-0.02em] text-[#151311] transition-colors duration-200 group-hover:text-[var(--color-brand-terracotta)]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 truncate font-body text-[13.5px] text-[#6f6962]">
                    {project.tagline} — {project.scope}
                  </p>
                </div>
              </div>

              {/* Right: Metadata & Action */}
              <div className="flex flex-wrap items-center justify-between gap-4 pl-14 md:pl-0 md:flex-nowrap md:gap-8 shrink-0">
                <span className="font-body text-[13.5px] text-[#151311] md:w-36 md:truncate">
                  {project.location}
                </span>

                <span className="font-label inline-flex items-center rounded-full bg-[#f4f2ef] px-3 py-1 text-[11.5px] font-medium text-[#151311] md:w-28 md:justify-center">
                  {project.category}
                </span>

                <span className="font-label hidden sm:inline-block text-[12.5px] text-[#6f6962] md:w-24">
                  {project.timeline ?? "Turnkey"}
                </span>

                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#151311] transition-all duration-200 group-hover:border-[var(--color-brand-terracotta)] group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
                  <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
