"use client";

import React, { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";

import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { PROJECTS } from "@/lib/furnituno-data";
import { cn } from "@/lib/utils";
import type { ProjectCategory, ProjectItem } from "@/types/furnituno";
import { ArrowUpRightIcon } from "./icons";
import {
  ProjectDetailDialog,
  type ActiveModal,
} from "./project-detail-dialog";
import { useProjectSpringField } from "./use-project-spring-field";

type FilterOption = "All" | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Residential",
  "Commercial",
  "Studio",
  "Custom",
];

// Curated 10 slugs arranged into a four-row bento grid.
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
] as const;

const EXTRA_SLUGS = ["adx-villa", "aarambh"] as const;

const FOLIO_EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface ProjectBentoCardProps {
  project: ProjectItem;
  index: number;
  featured?: boolean;
  cardRef: (el: HTMLButtonElement | null) => void;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => void;
  onSelect: (project: ProjectItem) => void;
}

function ProjectBentoCard({
  project,
  index,
  featured = false,
  cardRef,
  onPointerEnter,
  onPointerLeave,
  onPointerDown,
  onSelect,
}: ProjectBentoCardProps) {
  return (
    <button
      ref={cardRef}
      type="button"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      onClick={() => onSelect(project)}
      className={cn(
        "project-bento-card group relative h-full w-full overflow-hidden rounded-[20px] bg-[#f4f2ef] text-left cursor-pointer select-none will-change-transform data-[dragging=true]:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      )}
    >
      <Image
        src={project.image}
        alt={`${project.title} — ${project.location}`}
        fill
        draggable={false}
        sizes={
          featured
            ? "(max-width: 1023px) 100vw, 58vw"
            : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 40vw"
        }
        priority={index < 2}
        className="project-card-media pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />

      {/* Specular sheen swept by 3D tilt */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-data-[dragging=true]:opacity-100 motion-reduce:hidden"
        style={{
          background:
            "linear-gradient(115deg, rgba(255,255,255,0) 24%, rgba(255,255,255,0.24) 48%, rgba(255,255,255,0) 72%)",
          mixBlendMode: "soft-light",
          transform: "translateX(var(--gx, 0px)) scale(1.25)",
        }}
      />

      {/* Directional scrim for crisp white typography */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/85 via-[#151311]/25 to-[#151311]/10 transition-opacity duration-300 group-hover:opacity-95" />

      {/* Top row: category pill + open indicator */}
      <div className="pointer-events-none absolute top-4 inset-x-4 z-10 flex items-center justify-between gap-2">
        <span className="font-label inline-flex items-center rounded-full bg-white/95 px-3.5 py-1 text-[12px] font-medium text-[#151311] ring-1 ring-black/5">
          {project.category}
        </span>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#151311] shadow-sm transition-all duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white"
        >
          <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      {/* Bottom editorial metadata */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
        <p className="font-label text-[12.5px] font-medium text-white/80">
          {project.location}
        </p>
        <h2
          className={cn(
            "mt-1 font-heading font-normal leading-[1.16] tracking-[-0.02em] text-white",
            featured ? "text-[24px] sm:text-[28px]" : "text-[22px] sm:text-[24px]"
          )}
        >
          {project.title}
        </h2>
        <p className="font-body mt-1.5 text-[14px] leading-[1.5] text-white/85 line-clamp-1">
          {project.tagline}
        </p>
      </div>
    </button>
  );
}

function getFilteredSpanClass(index: number, total: number): string {
  if (total === 1) return "md:col-span-2 lg:col-span-12";
  if (total === 2) return index === 0 ? "lg:col-span-7" : "lg:col-span-5";
  if (total === 3) return "lg:col-span-4";
  if (total === 4) {
    return index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5";
  }
  if (total === 5) {
    return index < 2
      ? index === 0
        ? "lg:col-span-7"
        : "lg:col-span-5"
      : "lg:col-span-4";
  }
  if (total === 6) {
    const rowPattern = [
      "lg:col-span-7",
      "lg:col-span-5",
      "lg:col-span-5",
      "lg:col-span-7",
      "lg:col-span-6",
      "lg:col-span-6",
    ];
    return rowPattern[index] ?? "lg:col-span-4";
  }
  return "lg:col-span-4";
}

function getAllGridSlotClass(index: number): string {
  if (index === 0) return "md:col-span-2 lg:col-span-7 h-[320px] sm:h-[380px]";
  if (index === 1) return "lg:col-span-5 h-[320px] sm:h-[380px]";
  if (index >= 2 && index <= 7) return "lg:col-span-4 h-[290px] sm:h-[320px]";
  return "lg:col-span-6 h-[290px] sm:h-[330px]";
}

export function ProjectsShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const reduceMotion = useReducedMotion();

  const projectBySlug = useMemo(() => {
    const map = new Map<string, ProjectItem>();
    for (const p of PROJECTS) {
      map.set(p.slug, p);
    }
    return map;
  }, []);

  const counts = useMemo(() => {
    const result: Record<FilterOption, number> = {
      All: PROJECTS.length,
      Residential: 0,
      Commercial: 0,
      Studio: 0,
      Custom: 0,
    };
    for (const p of PROJECTS) {
      result[p.category] += 1;
    }
    return result;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const curated = useMemo(
    () =>
      CURATED_ORDER.map((slug) => projectBySlug.get(slug)).filter(
        (p): p is ProjectItem => Boolean(p)
      ),
    [projectBySlug]
  );

  const extraProjects = useMemo(
    () =>
      EXTRA_SLUGS.map((slug) => projectBySlug.get(slug)).filter(
        (p): p is ProjectItem => Boolean(p)
      ),
    [projectBySlug]
  );

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") {
      return showAllProjects ? [...curated, ...extraProjects] : curated;
    }
    return filteredProjects;
  }, [activeFilter, showAllProjects, curated, extraProjects, filteredProjects]);

  const visibleSlugs = useMemo(
    () => visibleProjects.map((p) => p.slug),
    [visibleProjects]
  );

  const filterSignature = `${activeFilter}:${showAllProjects ? "all" : "curated"}`;

  const {
    gridRef,
    registerCard,
    handleCardPointerEnter,
    handleCardPointerLeave,
    handleCardPointerDown,
    shouldSuppressClick,
    getCardRect,
  } = useProjectSpringField({
    slugs: visibleSlugs,
    filterSignature,
    reduceMotion,
    paused: activeModal !== null,
  });

  const handleSelectProject = useCallback(
    (project: ProjectItem) => {
      if (shouldSuppressClick(project.slug)) return;
      const originRect = getCardRect(project.slug);
      setActiveModal({ kind: "project", project, originRect });
    },
    [shouldSuppressClick, getCardRect]
  );

  const handleNavigateModal = useCallback(
    (direction: "prev" | "next") => {
      setActiveModal((current) => {
        if (!current || current.kind !== "project" || visibleProjects.length === 0) {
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
        return {
          kind: "project",
          project: nextProject,
          originRect: null,
        };
      });
    },
    [visibleProjects]
  );

  return (
    <div className="bg-white">
      <div className="bp-container py-12 md:py-16 space-y-10 md:space-y-12">
        {/* Editorial Header matching About Us page scale and hierarchy */}
        <header className="grid grid-cols-1 items-end gap-y-6 border-b border-black/10 pb-8 md:pb-10 lg:grid-cols-12 lg:gap-x-16">
          <div className="space-y-2 lg:col-span-6">
            <div className="overflow-hidden">
              <motion.p
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0.16 : 0.65,
                  ease: FOLIO_EASE_OUT,
                }}
                className="eyebrow font-label text-[13px] text-[#6f6962]"
              >
                Portfolio
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0.18 : 0.78,
                  delay: reduceMotion ? 0 : 0.06,
                  ease: FOLIO_EASE_OUT,
                }}
                className="font-heading text-[clamp(2.5rem,4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#151311] text-balance"
              >
                Our Projects
              </motion.h1>
            </div>
          </div>

          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0.18 : 0.72,
              delay: reduceMotion ? 0 : 0.14,
              ease: FOLIO_EASE_OUT,
            }}
            className="max-w-[54ch] text-pretty lg:col-span-6"
          >
            <p className="font-body text-[16px] leading-[1.7] text-[#6f6962]">
              Thoughtfully designed residential, commercial, and studio spaces
              crafted across Ahmedabad and Anand—each delivered with tailored
              joinery, upholstery, and turnkey precision.
            </p>
          </motion.div>
        </header>

        {/* Quiet Editorial Filter Bar */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0.16 : 0.6,
            delay: reduceMotion ? 0 : 0.18,
            ease: FOLIO_EASE_OUT,
          }}
          className="flex flex-wrap items-center justify-between gap-4"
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
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(option)}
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
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {activeFilter === "All" && extraProjects.length > 0 && (
            <motion.button
              type="button"
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              onClick={() => setShowAllProjects((prev) => !prev)}
              className="font-body inline-flex h-10 items-center gap-2 rounded-full border border-black/12 bg-white px-4.5 text-[14px] font-medium text-[#151311] transition-colors duration-200 hover:bg-[#f4f2ef] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-2"
            >
              {showAllProjects
                ? "Show curated 10"
                : `View all ${PROJECTS.length} works`}
            </motion.button>
          )}
        </motion.div>

        {/* Bento Portfolio Grid with 3D Perspective Stage & Spring Layout Morph */}
        <LayoutGroup id="projects-bento-grid">
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5"
            style={reduceMotion ? undefined : { perspective: "1900px" }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleProjects.map((proj, idx) => {
                const slotClass =
                  activeFilter === "All"
                    ? getAllGridSlotClass(idx)
                    : `${getFilteredSpanClass(idx, visibleProjects.length)} h-[290px] sm:h-[340px]`;
                const isFeatured =
                  activeFilter === "All"
                    ? idx === 0
                    : idx === 0 && visibleProjects.length <= 2;

                return (
                  <motion.div
                    key={proj.slug}
                    layout={reduceMotion ? false : "position"}
                    initial={false}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0, transition: { duration: 0.12 } }
                        : {
                            opacity: 0,
                            scale: 0.92,
                            y: 20,
                            transition: {
                              duration: DURATION.fast,
                              ease: EASE_OUT,
                            },
                          }
                    }
                    transition={
                      reduceMotion
                        ? { duration: 0.15 }
                        : {
                            layout: {
                              type: "spring",
                              stiffness: 240,
                              damping: 26,
                              mass: 0.9,
                            },
                            opacity: { duration: 0.24, ease: FOLIO_EASE_OUT },
                          }
                    }
                    className={cn("relative", slotClass)}
                  >
                    <ProjectBentoCard
                      project={proj}
                      index={idx}
                      featured={isFeatured}
                      cardRef={registerCard(proj.slug)}
                      onPointerEnter={() => handleCardPointerEnter(proj.slug)}
                      onPointerLeave={() => handleCardPointerLeave(proj.slug)}
                      onPointerDown={(e) => handleCardPointerDown(proj.slug, e)}
                      onSelect={handleSelectProject}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </LayoutGroup>

        {/* Studio Consultation Banner matching About Us container & typography */}
        <motion.section
          aria-labelledby="projects-cta-heading"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{
            duration: reduceMotion ? 0.18 : 0.68,
            ease: FOLIO_EASE_OUT,
          }}
          className="rounded-[20px] bg-[#f4f2ef] p-8 md:p-12"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[56ch] space-y-2.5">
              <p className="eyebrow font-label text-[13px] text-[#6f6962]">
                Bespoke &amp; Turnkey
              </p>
              <h2
                id="projects-cta-heading"
                className="font-heading text-[32px] md:text-[38px] font-normal leading-[1.12] tracking-[-0.02em] text-[#151311]"
              >
                Planning a residential or studio project?
              </h2>
              <p className="font-body text-[15px] leading-[1.65] text-[#6f6962]">
                Collaborate with our design studio for custom Indian
                craftsmanship, curated global sourcing, and complete turnkey
                execution.
              </p>
            </div>

            <Link
              href="/contacts"
              className="brand-button group inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full px-6 font-body text-[14px] font-medium"
            >
              <span>Discuss your space</span>
              <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </motion.section>
      </div>

      <ProjectDetailDialog
        active={activeModal}
        onClose={() => setActiveModal(null)}
        onNavigate={handleNavigateModal}
      />
    </div>
  );
}
