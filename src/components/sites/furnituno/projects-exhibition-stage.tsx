"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

import { SPRING_TACTILE } from "@/components/animations/motion-tokens";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/furnituno";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "./icons";

const FOLIO_EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface RibbonPlateDimensions {
  widthClass: string;
  heightClass: string;
}

function getRibbonPlateDimensions(index: number): RibbonPlateDimensions {
  // Varied architectural proportions so the horizontal ribbon reads as a curated print tray, never a uniform grid.
  const pattern = index % 4;
  if (pattern === 0) {
    return {
      widthClass: "w-[220px] sm:w-[256px]",
      heightClass: "h-[250px] sm:h-[288px]",
    };
  }
  if (pattern === 1) {
    return {
      widthClass: "w-[260px] sm:w-[310px]",
      heightClass: "h-[205px] sm:h-[236px]",
    };
  }
  if (pattern === 2) {
    return {
      widthClass: "w-[215px] sm:w-[244px]",
      heightClass: "h-[270px] sm:h-[312px]",
    };
  }
  return {
    widthClass: "w-[248px] sm:w-[288px]",
    heightClass: "h-[225px] sm:h-[256px]",
  };
}

interface ProjectsExhibitionStageProps {
  projects: ProjectItem[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onInspectProject: (project: ProjectItem, originRect: DOMRect | null) => void;
}

export function ProjectsExhibitionStage({
  projects,
  activeIndex,
  onChangeIndex,
  onInspectProject,
}: ProjectsExhibitionStageProps) {
  const reduceMotion = useReducedMotion();
  const [direction, setDirection] = useState<1 | -1>(1);
  const stageFrameRef = useRef<HTMLDivElement | null>(null);
  const ribbonScrollRef = useRef<HTMLDivElement | null>(null);
  const plateRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startScrollLeft: number;
    dragging: boolean;
  } | null>(null);
  const suppressPlateClickRef = useRef(false);

  // Subtle pointer-reactive tilt & sheen on the spotlight architectural photograph
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 24, mass: 0.6 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.2, 3.2]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2.6, -2.6]);
  const imageTranslateX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const imageTranslateY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const safeIndex =
    projects.length === 0 ? 0 : Math.min(Math.max(activeIndex, 0), projects.length - 1);
  const activeProject = projects[safeIndex];

  const selectIndex = useCallback(
    (nextIdx: number) => {
      if (projects.length === 0) return;
      const wrapped = (nextIdx + projects.length) % projects.length;
      setDirection(wrapped >= safeIndex ? 1 : -1);
      onChangeIndex(wrapped);
    },
    [projects.length, safeIndex, onChangeIndex]
  );

  // Smoothly keep the selected plate centered in the horizontal ribbon
  useEffect(() => {
    if (!activeProject) return;
    const container = ribbonScrollRef.current;
    const plate = plateRefs.current.get(activeProject.slug);
    if (!container || !plate) return;

    const targetLeft =
      plate.offsetLeft - container.clientWidth / 2 + plate.offsetWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [activeProject, reduceMotion]);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStagePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  // Drag-to-pan on desktop pointer for the horizontal exhibition rail
  const handleRibbonPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const container = ribbonScrollRef.current;
    if (!container) return;

    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startScrollLeft: container.scrollLeft,
      dragging: false,
    };
  };

  const handleRibbonPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const container = ribbonScrollRef.current;
    if (!drag || !container || e.pointerId !== drag.pointerId) return;

    const delta = e.clientX - drag.startX;
    if (!drag.dragging && Math.abs(delta) > 6) {
      drag.dragging = true;
      suppressPlateClickRef.current = true;
      container.dataset.dragging = "true";
    }
    if (drag.dragging) {
      container.scrollLeft = drag.startScrollLeft - delta;
    }
  };

  const handleRibbonPointerEnd = () => {
    const drag = dragStateRef.current;
    const container = ribbonScrollRef.current;
    if (container) {
      delete container.dataset.dragging;
    }
    if (drag?.dragging) {
      window.setTimeout(() => {
        suppressPlateClickRef.current = false;
      }, 60);
    }
    dragStateRef.current = null;
  };

  if (!activeProject) return null;

  const formattedIndex = String(safeIndex + 1).padStart(2, "0");
  const formattedTotal = String(projects.length).padStart(2, "0");
  const progressPct =
    projects.length <= 1 ? 100 : ((safeIndex + 1) / projects.length) * 100;

  return (
    <section aria-label="Featured Exhibition Stage" className="space-y-8 md:space-y-10">
      {/* =====================================================
          SPOTLIGHT STAGE (ASYMMETRICAL FLEX SHOWCASE — NO GRID)
      ===================================================== */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch lg:gap-8">
        {/* Main Architectural Plate */}
        <div
          ref={stageFrameRef}
          onPointerMove={handleStagePointerMove}
          onPointerLeave={handleStagePointerLeave}
          style={reduceMotion ? undefined : { perspective: "1600px" }}
          className="relative w-full lg:w-[62%] shrink-0"
        >
          <motion.div
            style={reduceMotion ? undefined : { rotateX, rotateY }}
            className="group relative h-[360px] sm:h-[460px] lg:h-full lg:min-h-[540px] w-full overflow-hidden rounded-[26px] bg-[#ece6de] ring-1 ring-black/[0.06] shadow-[0_24px_64px_rgba(21,19,17,0.09)] will-change-transform"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.button
                key={activeProject.slug}
                type="button"
                onClick={() =>
                  onInspectProject(
                    activeProject,
                    stageFrameRef.current?.getBoundingClientRect() ?? null
                  )
                }
                aria-label={`Inspect ${activeProject.title} project dossier`}
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 1.05,
                        clipPath:
                          direction > 0
                            ? "inset(0 0 0 12%)"
                            : "inset(0 12% 0 0)",
                      }
                }
                animate={
                  reduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        clipPath: "inset(0 0% 0 0%)",
                      }
                }
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.985,
                        transition: { duration: 0.24, ease: FOLIO_EASE_OUT },
                      }
                }
                transition={{
                  duration: reduceMotion ? 0.16 : 0.62,
                  ease: FOLIO_EASE_OUT,
                }}
                className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
              >
                <motion.div
                  style={
                    reduceMotion
                      ? undefined
                      : { x: imageTranslateX, y: imageTranslateY, scale: 1.05 }
                  }
                  className="absolute inset-0"
                >
                  <Image
                    src={activeProject.image}
                    alt={`${activeProject.title} — ${activeProject.location}`}
                    fill
                    preload={activeIndex === 0}
                    fetchPriority={activeIndex === 0 ? "high" : undefined}
                    quality={85}
                    sizes="(max-width: 1023px) 100vw, 62vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </motion.div>

                {/* Directional vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/80 via-[#151311]/18 to-[#151311]/10" />

                {/* Top Exhibition Plaques */}
                <div className="pointer-events-none absolute inset-x-5 top-5 sm:inset-x-7 sm:top-7 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/94 px-3.5 py-1.5 shadow-sm backdrop-blur-xs">
                    <span className="font-label text-[11.5px] font-medium tabular-nums text-[var(--color-brand-terracotta)]">
                      {formattedIndex}
                    </span>
                    <span className="h-3 w-px bg-black/15" />
                    <span className="font-label text-[12px] font-medium text-[#151311]">
                      {activeProject.category}
                    </span>
                  </div>

                  <span className="font-label inline-flex items-center gap-1.5 rounded-full bg-[#151311]/55 px-3.5 py-1.5 text-[11.5px] font-medium text-white backdrop-blur-sm transition-colors duration-200 group-hover:bg-[var(--color-brand-terracotta)]">
                    <span>Open Dossier</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="pointer-events-none absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7 flex items-end justify-between gap-4">
                  <div className="max-w-[44ch]">
                    <p className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-white/75">
                      {activeProject.location}
                    </p>
                    <h2 className="mt-1 font-heading text-[26px] sm:text-[34px] font-normal leading-[1.1] tracking-[-0.02em] text-white">
                      {activeProject.title}
                    </h2>
                  </div>

                  <span className="font-label hidden sm:inline-block shrink-0 text-[12px] font-medium tabular-nums text-white/80">
                    {formattedIndex} / {formattedTotal}
                  </span>
                </div>
              </motion.button>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Right Editorial Curatorial Panel */}
        <div className="flex flex-1 flex-col justify-between rounded-[26px] border border-black/[0.07] bg-[#FAF7F2] p-6 sm:p-8 lg:p-9">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeProject.slug}
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, transition: { duration: 0.16 } }
              }
              transition={{
                duration: reduceMotion ? 0.16 : 0.42,
                ease: FOLIO_EASE_OUT,
              }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between gap-3 border-b border-black/8 pb-4">
                <span className="eyebrow font-label text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
                  Exhibition Plate {formattedIndex}
                </span>
                {activeProject.timeline && (
                  <span className="font-label rounded-full bg-[#ece6de] px-3 py-1 text-[11.5px] font-medium text-[#151311]">
                    {activeProject.timeline}
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                <h3 className="font-heading text-[26px] sm:text-[32px] font-normal leading-[1.12] tracking-[-0.025em] text-[#151311]">
                  {activeProject.tagline}
                </h3>
                <p className="font-body text-[15px] leading-[1.65] text-[#6f6962]">
                  {activeProject.scope}. Crafted in collaboration with architects
                  and homeowners in {activeProject.location}.
                </p>
              </div>

              {activeProject.deliverables &&
                activeProject.deliverables.length > 0 && (
                  <div className="space-y-2">
                    <p className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#6f6962]">
                      Key Deliverables
                    </p>
                    <ul className="divide-y divide-black/8 border-y border-black/8">
                      {activeProject.deliverables.map((item, idx) => (
                        <li
                          key={item}
                          className="flex items-center justify-between gap-3 py-2.5 text-[13.5px] text-[#151311]"
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-label text-[11px] tabular-nums text-[var(--color-brand-terracotta)]">
                              0{idx + 1}
                            </span>
                            <span>{item}</span>
                          </span>
                          <span className="font-label text-[11px] text-[#6f6962]">
                            Bespoke
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {activeProject.materials && activeProject.materials.length > 0 && (
                <div className="space-y-2">
                  <p className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#6f6962]">
                    Material Palette
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.materials.map((mat) => (
                      <span
                        key={mat}
                        className="font-label rounded-full border border-black/8 bg-white px-3 py-1 text-[12px] text-[#151311]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Controls Footer */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/8 pt-5">
            <motion.button
              type="button"
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              transition={SPRING_TACTILE}
              onClick={() =>
                onInspectProject(
                  activeProject,
                  stageFrameRef.current?.getBoundingClientRect() ?? null
                )
              }
              className="brand-button group inline-flex h-11 items-center gap-2 rounded-full px-5.5 text-[14px] font-medium cursor-pointer"
            >
              <span>Inspect Project</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>

            {projects.length > 1 && (
              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                  aria-label="Previous project in exhibition"
                  onClick={() => selectIndex(safeIndex - 1)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-white text-[#151311] transition-colors duration-200 hover:border-[var(--color-brand-terracotta)] hover:text-[var(--color-brand-terracotta)] cursor-pointer"
                >
                  <ArrowLeftIcon className="h-4 w-4" />
                </motion.button>
                <span className="font-label min-w-[54px] text-center text-[12px] font-medium tabular-nums text-[#6f6962]">
                  {formattedIndex} — {formattedTotal}
                </span>
                <motion.button
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                  aria-label="Next project in exhibition"
                  onClick={() => selectIndex(safeIndex + 1)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-white text-[#151311] transition-colors duration-200 hover:border-[var(--color-brand-terracotta)] hover:text-[var(--color-brand-terracotta)] cursor-pointer"
                >
                  <ArrowRightIcon className="h-4 w-4" />
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =====================================================
          KINETIC HORIZONTAL EXHIBITION RAIL (NO GRID)
      ===================================================== */}
      {projects.length > 1 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <p className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-[#6f6962]">
              Exhibition Reel — Drag or select a plate
            </p>
            <div className="hidden sm:flex items-center gap-3">
              <div className="h-1 w-28 overflow-hidden rounded-full bg-[#ece6de]">
                <motion.div
                  className="h-full rounded-full bg-[var(--color-brand-terracotta)]"
                  initial={false}
                  animate={{ width: `${progressPct}%` }}
                  transition={{
                    duration: reduceMotion ? 0.1 : 0.45,
                    ease: FOLIO_EASE_OUT,
                  }}
                />
              </div>
              <span className="font-label text-[11.5px] tabular-nums text-[#6f6962]">
                {formattedIndex}/{formattedTotal}
              </span>
            </div>
          </div>

          <div className="relative">
            {/* Soft edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-10 bg-gradient-to-r from-white to-transparent sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-10 bg-gradient-to-l from-white to-transparent sm:block"
            />

            <div
              ref={ribbonScrollRef}
              onPointerDown={handleRibbonPointerDown}
              onPointerMove={handleRibbonPointerMove}
              onPointerUp={handleRibbonPointerEnd}
              onPointerCancel={handleRibbonPointerEnd}
              role="region"
              aria-label="Project exhibition reel"
              className="bp-scrollbar-none flex items-end gap-4 sm:gap-5 overflow-x-auto pb-6 pt-5 px-2 cursor-grab select-none data-[dragging=true]:cursor-grabbing touch-pan-y"
            >
              {projects.map((proj, idx) => {
                const isActive = idx === safeIndex;
                const { widthClass, heightClass } = getRibbonPlateDimensions(idx);

                return (
                  <motion.button
                    key={proj.slug}
                    ref={(el) => {
                      if (el) {
                        plateRefs.current.set(proj.slug, el);
                      } else {
                        plateRefs.current.delete(proj.slug);
                      }
                    }}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      if (suppressPlateClickRef.current) return;
                      selectIndex(idx);
                    }}
                    animate={
                      reduceMotion
                        ? { opacity: isActive ? 1 : 0.72 }
                        : {
                            y: isActive ? -8 : 0,
                            scale: isActive ? 1 : 0.965,
                            opacity: isActive ? 1 : 0.68,
                          }
                    }
                    whileHover={
                      reduceMotion
                        ? undefined
                        : { opacity: 1, y: isActive ? -8 : -4 }
                    }
                    transition={{
                      duration: reduceMotion ? 0.12 : 0.36,
                      ease: FOLIO_EASE_OUT,
                    }}
                    className={cn(
                      "group relative shrink-0 overflow-hidden rounded-[20px] bg-[#f4f2ef] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-2",
                      widthClass,
                      heightClass,
                      isActive
                        ? "ring-2 ring-[var(--color-brand-terracotta)] shadow-[0_18px_40px_rgba(21,19,17,0.14)]"
                        : "ring-1 ring-black/[0.07]"
                    )}
                  >
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      fill
                      draggable={false}
                      sizes="320px"
                      className="pointer-events-none object-cover transition-transform duration-600 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                    <div
                      className={cn(
                        "pointer-events-none absolute inset-0 transition-opacity duration-300",
                        isActive
                          ? "bg-gradient-to-t from-[#151311]/82 via-[#151311]/18 to-transparent"
                          : "bg-gradient-to-t from-[#151311]/85 via-[#151311]/28 to-transparent"
                      )}
                    />

                    <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-label rounded-full px-2.5 py-0.5 text-[11px] font-medium tabular-nums backdrop-blur-xs transition-colors",
                          isActive
                            ? "bg-[var(--color-brand-terracotta)] text-white"
                            : "bg-white/90 text-[#151311]"
                        )}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-label rounded-full bg-[#151311]/45 px-2.5 py-0.5 text-[10.5px] font-medium uppercase tracking-[0.08em] text-white/95 backdrop-blur-xs">
                        {proj.category}
                      </span>
                    </div>

                    <div className="pointer-events-none absolute inset-x-4 bottom-4 text-white">
                      <p className="font-label truncate text-[11px] text-white/75">
                        {proj.location}
                      </p>
                      <p className="font-heading mt-0.5 truncate text-[17px] font-normal leading-tight">
                        {proj.title}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
