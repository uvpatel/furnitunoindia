"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ArrowRight,
  Building2,
  Compass,
  Home,
  Layers,
  Lightbulb,
} from "lucide-react";
import { PROJECTS } from "@/lib/furnituno-data";
import type { ProjectCategory, ProjectItem } from "@/types/furnituno";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import {
  ProjectDetailDialog,
  type ActiveModal,
} from "./project-detail-dialog";

type FilterOption = "All" | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Residential",
  "Commercial",
  "Studio",
  "Custom",
];

// Curated 10 slugs arranged to mirror the 4-row reference bento composition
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

function CategoryBadgeIcon({ category }: { category: ProjectCategory }) {
  switch (category) {
    case "Residential":
      return <Home className="w-3 h-3 shrink-0" strokeWidth={1.75} />;
    case "Commercial":
      return <Building2 className="w-3 h-3 shrink-0" strokeWidth={1.75} />;
    case "Studio":
      return <Compass className="w-3 h-3 shrink-0" strokeWidth={1.75} />;
    case "Custom":
      return <Layers className="w-3 h-3 shrink-0" strokeWidth={1.75} />;
  }
}

interface ProjectBentoCardProps {
  project: ProjectItem;
  className?: string;
  index?: number;
  onSelect: (project: ProjectItem) => void;
}

function ProjectBentoCard({
  project,
  className = "",
  index = 0,
  onSelect,
}: ProjectBentoCardProps) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLButtonElement>(null);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });
  const sheenBackground = useMotionTemplate`radial-gradient(360px circle at ${smoothX}% ${smoothY}%, rgba(255, 248, 238, 0.22), transparent 65%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduceMotion || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(project)}
      onPointerMove={handlePointerMove}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      transition={{
        duration: reduceMotion ? 0.16 : 0.42,
        delay: reduceMotion ? 0 : Math.min(index, 6) * 0.04,
        ease: EASE_OUT,
      }}
      whileTap={reduceMotion ? undefined : { scale: 0.988 }}
      className={`project-bento-card group relative overflow-hidden rounded-[20px] bg-[#ece6de] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2] ${className}`}
    >
      <img
        src={project.image}
        alt={`${project.title} — ${project.location}`}
        className="project-card-media absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
      />

      {/* Base vignette for crisp white type legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/78 via-[#151311]/20 to-[#151311]/10 transition-opacity duration-300 group-hover:opacity-95" />

      {/* Pointer-following soft warm sheen (fine pointer only) */}
      {!reduceMotion && (
        <motion.div
          aria-hidden
          style={{ background: sheenBackground }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      {/* Top-left frosted category pill */}
      <div className="absolute top-4 left-4 z-10">
        <span className="font-label inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-[#151311]/30 px-3 py-1 text-[11.5px] font-medium tracking-[0.01em] text-white/95 backdrop-blur-md transition-colors duration-200 group-hover:bg-[#151311]/45">
          <CategoryBadgeIcon category={project.category} />
          <span>{project.category}</span>
        </span>
      </div>

      {/* Bottom content + circular arrow microinteraction */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div className="min-w-0 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5">
          <p className="font-label text-[11px] font-medium tracking-[0.04em] text-white/75 opacity-0 translate-y-1 transition-all duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100 group-hover:translate-y-0">
            {project.location}
          </p>
          <h2 className="font-heading text-[20px] sm:text-[22px] font-normal leading-[1.2] tracking-[-0.015em] text-white">
            {project.title}
          </h2>
          <p className="mt-0.5 text-[13px] leading-[1.4] text-white/80 line-clamp-1">
            {project.tagline}
          </p>
        </div>

        <span
          aria-hidden
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/55 bg-black/15 text-white backdrop-blur-sm transition-all duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:border-white group-hover:bg-white group-hover:text-[#151311] group-hover:scale-105"
        >
          <ArrowRight className="w-4 h-4 transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5" />
        </span>
      </div>
    </motion.button>
  );
}

interface DesignPhilosophyCardProps {
  onOpen: () => void;
}

function DesignPhilosophyCard({ onOpen }: DesignPhilosophyCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0.16 : 0.44, delay: 0.12, ease: EASE_OUT }}
      className="group relative overflow-hidden rounded-[20px] bg-[#EFE7DD] p-6 sm:p-7 flex flex-col justify-between border border-black/[0.04]"
    >
      {/* Subtle botanical silhouette on the right matching the editorial layout */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-2 -right-3 w-[44%] h-[92%] select-none transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-[-3px] group-hover:rotate-[1.2deg]"
      >
        <svg
          viewBox="0 0 180 240"
          fill="none"
          className="h-full w-full"
        >
          {/* Minimal ceramic vessel */}
          <path
            d="M114 176C106 176 100 186 100 202V244H172V202C172 186 166 176 158 176H114Z"
            fill="#E3D9CB"
          />
          <path
            d="M114 176C124 180 148 180 158 176"
            stroke="#D2C5B3"
            strokeWidth="1.5"
          />
          {/* Stems */}
          <path
            d="M134 178C131 140 120 96 104 42"
            stroke="#5E6A4C"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M138 178C142 142 152 104 166 56"
            stroke="#6E7A5B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Olive / Ficus leaves */}
          <path
            d="M104 42C86 38 74 24 72 10C88 12 100 24 104 42Z"
            fill="#667353"
          />
          <path
            d="M112 72C90 66 72 54 64 38C82 40 100 52 112 72Z"
            fill="#566345"
          />
          <path
            d="M116 68C130 50 148 40 164 38C156 56 138 68 116 68Z"
            fill="#758262"
          />
          <path
            d="M124 108C100 104 82 94 72 78C92 80 112 90 124 108Z"
            fill="#5E6B4D"
          />
          <path
            d="M136 104C152 88 168 80 180 80C170 98 154 108 136 104Z"
            fill="#4D593D"
          />
          <path
            d="M130 142C110 138 96 128 90 116C106 116 120 126 130 142Z"
            fill="#6C7959"
          />
          <path
            d="M142 138C156 126 168 122 178 124C168 138 156 144 142 138Z"
            fill="#5A6649"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[66%] space-y-2.5">
        <div className="flex items-center gap-3">
          <span className="eyebrow font-label text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#6f6962] whitespace-nowrap">
            Design Philosophy
          </span>
          <span className="h-px w-10 bg-[#151311]/15" />
        </div>
        <h2 className="font-heading text-[25px] sm:text-[28px] font-normal leading-[1.12] tracking-[-0.025em] text-[#151311]">
          Spaces that feel like you.
        </h2>
      </div>

      <div className="relative z-10 max-w-[64%] space-y-3.5 pt-4">
        <p className="text-[12.5px] leading-[1.55] text-[#6f6962]">
          Blending aesthetics with functionality, we create interiors that inspire everyday living.
        </p>

        <button
          type="button"
          onClick={onOpen}
          className="group/btn inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#151311] transition-colors duration-200 hover:text-[var(--color-brand-terracotta)] active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] rounded-sm"
        >
          <span>Learn More</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}

function getFilteredSpanClass(index: number, total: number): string {
  if (total === 1) return "lg:col-span-16";
  if (total === 2) return "lg:col-span-12";
  if (total === 4) return index === 0 || index === 3 ? "lg:col-span-14" : "lg:col-span-10";
  if (total === 5) return index < 2 ? (index === 0 ? "lg:col-span-14" : "lg:col-span-10") : "lg:col-span-8";
  if (total === 7) return index < 2 ? (index === 0 ? "lg:col-span-14" : "lg:col-span-10") : index < 5 ? "lg:col-span-8" : "lg:col-span-12";
  return "lg:col-span-8";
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

  const handleViewAllClick = () => {
    if (activeFilter !== "All") {
      setActiveFilter("All");
      setShowAllProjects(true);
    } else {
      setShowAllProjects((prev) => !prev);
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen">
      <div className="bp-container py-10 md:py-16 space-y-8 md:space-y-10">
        {/* Header block matching reference layout */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-3.5">
              <span className="eyebrow font-label text-[11px] font-medium uppercase tracking-[0.16em] text-[#6f6962]">
                Portfolio
              </span>
              <span className="h-px w-20 bg-[#151311]/15" />
            </div>
            <h1 className="font-heading text-[40px] sm:text-[48px] md:text-[56px] font-normal leading-[1.04] tracking-[-0.03em] text-[#151311]">
              Our Projects
            </h1>
          </div>

          <p className="text-[14.5px] md:text-[15.5px] leading-[1.6] text-[#6f6962] max-w-[330px] md:text-right">
            Thoughtfully designed spaces that inspire, comfort and bring timeless style.
          </p>
        </header>

        {/* Filter Tabs + View All Projects CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <motion.button
                  key={option}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(option)}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: DURATION.press, ease: EASE_OUT }}
                  className={`relative inline-flex h-8.5 items-center gap-1.5 rounded-full px-4 text-[12.5px] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] ${
                    isActive
                      ? "text-white font-medium"
                      : "border border-[#151311]/12 bg-white/80 text-[#6f6962] hover:border-[#151311]/25 hover:text-[#151311]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "projects-filter-pill"}
                      transition={{ duration: 0.28, ease: EASE_OUT }}
                      className="absolute inset-0 rounded-full bg-[#151311]"
                    />
                  )}
                  <span className="relative z-10">{option}</span>
                  <span
                    className={`relative z-10 text-[10.5px] tabular-nums transition-opacity duration-200 ${
                      isActive ? "text-white/75" : "text-[#6f6962]/70"
                    }`}
                  >
                    {counts[option]}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleViewAllClick}
            className="group inline-flex h-9 items-center gap-2 rounded-full border border-[#151311]/25 bg-white/80 px-4.5 text-[12.5px] font-medium text-[#151311] transition-all duration-200 hover:border-[#151311] hover:bg-[#151311] hover:text-white active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
          >
            <span>
              {activeFilter === "All" && showAllProjects
                ? "Curated View"
                : "View All Projects"}
            </span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Bento Portfolio Grid */}
        <AnimatePresence mode="wait">
          {activeFilter === "All" ? (
            <motion.div
              key="bento-all"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-24 gap-4 md:gap-5"
            >
              {/* Row 1: 14 + 10 */}
              {curated[0] && (
                <ProjectBentoCard
                  project={curated[0]}
                  index={0}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-14 h-[300px] sm:h-[340px] lg:h-[370px]"
                />
              )}
              {curated[1] && (
                <ProjectBentoCard
                  project={curated[1]}
                  index={1}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-10 h-[300px] sm:h-[340px] lg:h-[370px]"
                />
              )}

              {/* Row 2: 8 + 8 (Philosophy) + 8 */}
              {curated[2] && (
                <ProjectBentoCard
                  project={curated[2]}
                  index={2}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-8 h-[270px] sm:h-[295px]"
                />
              )}
              <div className="lg:col-span-8 h-[270px] sm:h-[295px] [&>*]:h-full">
                <DesignPhilosophyCard
                  onOpen={() => setActiveModal({ kind: "philosophy" })}
                />
              </div>
              {curated[3] && (
                <ProjectBentoCard
                  project={curated[3]}
                  index={3}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-8 h-[270px] sm:h-[295px]"
                />
              )}

              {/* Row 3: 8 + 8 + 8 */}
              {curated[4] && (
                <ProjectBentoCard
                  project={curated[4]}
                  index={4}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-8 h-[270px] sm:h-[295px]"
                />
              )}
              {curated[5] && (
                <ProjectBentoCard
                  project={curated[5]}
                  index={5}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-8 h-[270px] sm:h-[295px]"
                />
              )}
              {curated[6] && (
                <ProjectBentoCard
                  project={curated[6]}
                  index={6}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-8 h-[270px] sm:h-[295px]"
                />
              )}

              {/* Row 4: 10 + 7 + 7 */}
              {curated[7] && (
                <ProjectBentoCard
                  project={curated[7]}
                  index={7}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-10 h-[270px] sm:h-[305px]"
                />
              )}
              {curated[8] && (
                <ProjectBentoCard
                  project={curated[8]}
                  index={8}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-7 h-[270px] sm:h-[305px]"
                />
              )}
              {curated[9] && (
                <ProjectBentoCard
                  project={curated[9]}
                  index={9}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-7 h-[270px] sm:h-[305px]"
                />
              )}

              {/* Optional Row 5 when View All is expanded */}
              {showAllProjects &&
                extraProjects.map((proj, idx) => (
                  <ProjectBentoCard
                    key={proj.slug}
                    project={proj}
                    index={idx}
                    onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                    className="lg:col-span-12 h-[270px] sm:h-[295px]"
                  />
                ))}
            </motion.div>
          ) : (
            <motion.div
              key={`bento-${activeFilter}`}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-24 gap-4 md:gap-5"
            >
              {filteredProjects.map((proj, idx) => (
                <ProjectBentoCard
                  key={proj.slug}
                  project={proj}
                  index={idx}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className={`${getFilteredSpanClass(idx, filteredProjects.length)} h-[280px] sm:h-[320px]`}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom CTA Capsule matching reference */}
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-full bg-[#F3ECE2] px-6 sm:px-8 py-4 sm:py-3.5 border border-black/[0.04]">
          {/* Subtle architectural arc line on the right */}
          <svg
            aria-hidden
            viewBox="0 0 320 90"
            fill="none"
            className="pointer-events-none absolute right-12 top-0 h-full w-[280px] opacity-40"
          >
            <path
              d="M12 90C76 32 184 18 312 6"
              stroke="#D5C6B3"
              strokeWidth="1.2"
            />
            <path
              d="M64 90C112 52 198 44 316 38"
              stroke="#DFD3C3"
              strokeWidth="1"
            />
          </svg>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/75 text-[#151311] shadow-[0_1px_2px_rgba(21,19,17,0.06)]">
                <Lightbulb className="w-4 h-4" strokeWidth={1.6} />
              </span>
              <p className="text-[14.5px] sm:text-[15px] font-medium text-[#151311]">
                Let&apos;s create something extraordinary together.
              </p>
            </div>

            <Link
              href="/contacts"
              className="group inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[#151311] px-5.5 text-[13px] font-medium text-white transition-all duration-200 hover:bg-[#2e2824] active:scale-[0.97] self-start sm:self-auto"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      <ProjectDetailDialog
        active={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
