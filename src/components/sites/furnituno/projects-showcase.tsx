"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";

import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import { PROJECTS } from "@/lib/furnituno-data";
import { cn } from "@/lib/utils";
import type { ProjectCategory, ProjectItem } from "@/types/furnituno";
import { ArrowRightIcon, ArrowUpRightIcon } from "./icons";
import {
  ProjectDetailDialog,
  type ActiveModal,
} from "./project-detail-dialog";
import { ProjectsCuratorialIndex } from "./projects-curatorial-index";
import { ProjectsExhibitionStage } from "./projects-exhibition-stage";
import { ProjectsMonographStream } from "./projects-monograph-stream";

type FilterOption = "All" | ProjectCategory;
type GalleryViewMode = "exhibition" | "index";

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Residential",
  "Commercial",
  "Studio",
  "Custom",
];

// Curated architectural ordering so flagship commissions lead the exhibition.
const CURATED_ORDER = [
  "kavisha-panorama",
  "courtyard-villa",
  "adx-residence",
  "k-j-residency",
  "applewoods-villa",
  "hedonfit-studio",
  "top-urban-design-projects",
  "the-open-shut-house",
  "vinyas-exhibition-2025",
  "tc-boutique",
  "adx-villa",
  "aarambh",
] as const;

const FOLIO_EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function ProjectsShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [viewMode, setViewMode] = useState<GalleryViewMode>("exhibition");
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const reduceMotion = useReducedMotion();

  const orderedProjects = useMemo(() => {
    const map = new Map<string, ProjectItem>();
    for (const p of PROJECTS) {
      map.set(p.slug, p);
    }
    const ordered: ProjectItem[] = [];
    for (const slug of CURATED_ORDER) {
      const match = map.get(slug);
      if (match) {
        ordered.push(match);
        map.delete(slug);
      }
    }
    for (const remaining of map.values()) {
      ordered.push(remaining);
    }
    return ordered;
  }, []);

  const counts = useMemo(() => {
    const result: Record<FilterOption, number> = {
      All: orderedProjects.length,
      Residential: 0,
      Commercial: 0,
      Studio: 0,
      Custom: 0,
    };
    for (const p of orderedProjects) {
      result[p.category] += 1;
    }
    return result;
  }, [orderedProjects]);

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") return orderedProjects;
    return orderedProjects.filter((p) => p.category === activeFilter);
  }, [activeFilter, orderedProjects]);

  const handleFilterChange = useCallback((option: FilterOption) => {
    setActiveFilter(option);
    setActiveIndex(0);
  }, []);

  // Keyboard ArrowLeft / ArrowRight navigation in Exhibition mode when modal is closed
  useEffect(() => {
    if (
      activeModal !== null ||
      viewMode !== "exhibition" ||
      visibleProjects.length <= 1
    ) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + visibleProjects.length) % visibleProjects.length
        );
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % visibleProjects.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeModal, viewMode, visibleProjects.length]);

  const handleInspectProject = useCallback(
    (project: ProjectItem, originRect: DOMRect | null) => {
      const idx = visibleProjects.findIndex((p) => p.slug === project.slug);
      if (idx !== -1) {
        setActiveIndex(idx);
      }
      setActiveModal({ kind: "project", project, originRect });
    },
    [visibleProjects]
  );

  const handleNavigateModal = useCallback(
    (direction: "prev" | "next") => {
      setActiveModal((current) => {
        if (
          !current ||
          current.kind !== "project" ||
          visibleProjects.length === 0
        ) {
          return current;
        }
        const currentIndex = visibleProjects.findIndex(
          (p) => p.slug === current.project.slug
        );
        const safeIndex = currentIndex === -1 ? 0 : currentIndex;
        const delta = direction === "next" ? 1 : -1;
        const nextIndex =
          (safeIndex + delta + visibleProjects.length) % visibleProjects.length;
        const nextProject = visibleProjects[nextIndex];
        setActiveIndex(nextIndex);
        return {
          kind: "project",
          project: nextProject,
          originRect: null,
        };
      });
    },
    [visibleProjects]
  );

  const activeProject =
    visibleProjects[
      Math.min(activeIndex, Math.max(0, visibleProjects.length - 1))
    ];

  return (
    <div className="bg-white">
      <div className="bp-container pt-10 pb-16 md:pt-14 md:pb-24">
        {/* =====================================================
            EDITORIAL HEADER (ASYMMETRICAL FLEX — ZERO GRID)
        ===================================================== */}
        <header className="space-y-6 pb-8 md:pb-10">
          <StaggerContainer
            immediate
            staggerStep={0.07}
            delayChildren={0.02}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
          >
            <StaggerItem distance={14} className="space-y-3 lg:max-w-[560px]">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-7 bg-[var(--color-brand-terracotta)]" />
                <p className="eyebrow font-label text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
                  Portfolio · Est. 1981
                </p>
              </div>

              <div className="overflow-hidden">
                <motion.h1
                  initial={
                    reduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduceMotion ? 0.18 : 0.78,
                    delay: reduceMotion ? 0 : 0.06,
                    ease: FOLIO_EASE_OUT,
                  }}
                  className="font-heading text-[clamp(2.5rem,4.2vw,4rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#151311] text-balance"
                >
                  Our Projects
                </motion.h1>
              </div>
            </StaggerItem>

            <StaggerItem
              distance={14}
              className="flex flex-col gap-2 max-w-[52ch] text-pretty"
            >
              <p className="font-body text-[16px] leading-[1.7] text-[#6f6962]">
                Thoughtfully designed residential, commercial, and studio spaces
                crafted across Ahmedabad and Anand—each delivered with tailored
                joinery, upholstery, and turnkey precision.
              </p>
              <p className="font-label text-[12px] font-medium uppercase tracking-[0.1em] text-[#151311]/70">
                {orderedProjects.length} Completed Commissions · Interactive
                Spatial Gallery
              </p>
            </StaggerItem>
          </StaggerContainer>

          {/* Animated Hairline Rule */}
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
            animate={
              reduceMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 }
            }
            transition={{
              duration: reduceMotion ? 0.15 : 0.7,
              delay: reduceMotion ? 0 : 0.16,
              ease: FOLIO_EASE_OUT,
            }}
            style={{ transformOrigin: "left center" }}
            className="h-px w-full bg-black/10"
          />
        </header>

        {/* =====================================================
            CURATORIAL FILTER + GALLERY MODE SWITCHER
        ===================================================== */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0.16 : 0.55,
            delay: reduceMotion ? 0 : 0.18,
            ease: FOLIO_EASE_OUT,
          }}
          className="mb-8 flex flex-col gap-4 md:mb-10 lg:flex-row lg:items-center lg:justify-between"
        >
          <LayoutGroup id="projects-filter-bar">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option;
                return (
                  <motion.button
                    key={option}
                    type="button"
                    aria-pressed={isSelected}
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    onClick={() => handleFilterChange(option)}
                    className={cn(
                      "font-body relative inline-flex h-10 items-center gap-2 rounded-full px-4.5 text-[14px] font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-2",
                      isSelected
                        ? "text-white"
                        : "bg-[#f4f2ef] text-[#6f6962] hover:bg-[#ece6de] hover:text-[#151311]"
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="projects-filter-active-pill"
                        aria-hidden="true"
                        transition={
                          reduceMotion
                            ? { duration: 0.12 }
                            : { type: "spring", stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-[#151311]"
                      />
                    )}
                    <span className="relative z-10">{option}</span>
                    <span
                      className={cn(
                        "font-label relative z-10 text-[12px] tabular-nums transition-colors duration-200",
                        isSelected ? "text-white/75" : "text-[#6f6962]/80"
                      )}
                    >
                      {counts[option]}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </LayoutGroup>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-start lg:justify-end">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`${activeFilter}-${visibleProjects.length}`}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                className="font-label text-[12px] font-medium tabular-nums text-[#6f6962]"
              >
                {visibleProjects.length}{" "}
                {visibleProjects.length === 1 ? "commission" : "commissions"}
              </motion.span>
            </AnimatePresence>

            {/* Non-Grid View Mode Switcher */}
            <LayoutGroup id="projects-view-switcher">
              <div
                role="group"
                aria-label="Gallery presentation mode"
                className="inline-flex items-center rounded-full bg-[#f4f2ef] p-1"
              >
                {(
                  [
                    { id: "exhibition", label: "Exhibition" },
                    { id: "index", label: "Index" },
                  ] as const
                ).map((mode) => {
                  const isModeActive = viewMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      aria-pressed={isModeActive}
                      onClick={() => setViewMode(mode.id)}
                      className={cn(
                        "font-label relative inline-flex h-8 items-center rounded-full px-3.5 text-[12px] font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]",
                        isModeActive
                          ? "text-[#151311]"
                          : "text-[#6f6962] hover:text-[#151311]"
                      )}
                    >
                      {isModeActive && (
                        <motion.span
                          layoutId="projects-view-active-pill"
                          aria-hidden="true"
                          transition={
                            reduceMotion
                              ? { duration: 0.12 }
                              : { type: "spring", stiffness: 420, damping: 32 }
                          }
                          className="absolute inset-0 rounded-full bg-white shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{mode.label}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>
        </motion.div>

        {/* =====================================================
            NON-GRID GALLERY EXPERIENCES
        ===================================================== */}
        <AnimatePresence mode="wait" initial={false}>
          {viewMode === "exhibition" ? (
            <motion.div
              key={`exhibition-${activeFilter}`}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, transition: { duration: 0.18 } }
              }
              transition={{ duration: 0.4, ease: FOLIO_EASE_OUT }}
            >
              <ProjectsExhibitionStage
                projects={visibleProjects}
                activeIndex={activeIndex}
                onChangeIndex={setActiveIndex}
                onInspectProject={handleInspectProject}
              />

              <ProjectsMonographStream
                projects={visibleProjects}
                activeSlug={activeProject?.slug}
                onInspectProject={handleInspectProject}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`index-${activeFilter}`}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, transition: { duration: 0.18 } }
              }
              transition={{ duration: 0.36, ease: FOLIO_EASE_OUT }}
            >
              <ProjectsCuratorialIndex
                projects={visibleProjects}
                onInspectProject={handleInspectProject}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* =====================================================
            CLOSING STUDIO CONSULTATION BANNER
        ===================================================== */}
        <Reveal y={18} className="mt-16 md:mt-24">
          <div className="group relative overflow-hidden rounded-[24px] border border-black/[0.07] bg-[#f4f2ef] p-7 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full border border-[#d5ccc2]/65 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-6 size-44 rounded-full border border-[#d5ccc2]/65 transition-transform duration-700 ease-out group-hover:scale-110"
            />

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
              <div className="max-w-[58ch] space-y-2.5">
                <p className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
                  Start a Project
                </p>
                <h2 className="font-heading text-[28px] md:text-[34px] font-normal leading-[1.15] tracking-[-0.02em] text-[#151311]">
                  Designing a home, villa, or studio space?
                </h2>
                <p className="font-body text-[15px] leading-[1.65] text-[#6f6962]">
                  From bespoke furniture pieces to complete turnkey interiors,
                  our studio in Anand collaborates with homeowners and
                  architects across India.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/contacts"
                  className="brand-button group/cta inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-medium no-underline"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
                </Link>

                <Link
                  href="/collections"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-black/12 bg-white px-5 text-[14px] font-medium text-[#151311] no-underline transition-colors duration-200 hover:border-[var(--color-brand-terracotta)]/45 hover:bg-white/90"
                >
                  <span>Browse Collections</span>
                  <ArrowUpRightIcon className="size-3.5 text-[#6f6962]" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <ProjectDetailDialog
        active={activeModal}
        onClose={() => setActiveModal(null)}
        onNavigate={handleNavigateModal}
      />
    </div>
  );
}
