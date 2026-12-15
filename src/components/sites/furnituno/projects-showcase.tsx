"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { HERO_ASSETS, PROJECTS } from "@/lib/furnituno-data";
import type { ProjectCategory, ProjectItem } from "@/types/furnituno";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { ArrowUpRightIcon, ServiceGlyph } from "./icons";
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

// Curated 10 slugs arranged to match the 4-row bento rhythm alongside the studio card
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

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(project)}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      transition={{
        duration: reduceMotion ? 0.16 : 0.42,
        delay: reduceMotion ? 0 : Math.min(index, 6) * 0.04,
        ease: EASE_OUT,
      }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      className={`project-bento-card group relative overflow-hidden rounded-[20px] bg-[#f4f2ef] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-2 focus-visible:ring-offset-white ${className}`}
    >
      <img
        src={project.image}
        alt={`${project.title} — ${project.location}`}
        className="project-card-media absolute inset-0 h-full w-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.23,1,0.32,1)]"
      />

      {/* Directional scrim for crisp white typography */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/82 via-[#151311]/22 to-[#151311]/10 transition-opacity duration-300 group-hover:opacity-95" />

      {/* Top row: category pill + open indicator */}
      <div className="absolute top-4 inset-x-4 z-10 flex items-center justify-between gap-2">
        <span className="font-label inline-flex items-center rounded-full bg-white/92 px-3 py-1 text-[11.5px] font-medium tracking-[0.02em] text-[#151311] shadow-[0_2px_8px_rgba(21,19,17,0.08)]">
          {project.category}
        </span>

        <span
          aria-hidden
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#151311] shadow-sm transition-all duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white"
        >
          <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      {/* Bottom editorial metadata */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
        <p className="font-label text-[11.5px] font-medium tracking-[0.03em] text-white/80">
          {project.location}
        </p>
        <h2 className="mt-0.5 font-heading text-[21px] sm:text-[23px] font-normal leading-[1.2] tracking-[-0.02em] text-white">
          {project.title}
        </h2>
        <p className="mt-1 text-[13px] leading-[1.45] text-white/80 line-clamp-1">
          {project.tagline}
        </p>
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
    <motion.button
      type="button"
      onClick={onOpen}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0.16 : 0.44, delay: 0.1, ease: EASE_OUT }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[20px] bg-[#f4f2ef] p-6 sm:p-7 text-left border border-black/[0.06] cursor-pointer transition-colors duration-250 hover:bg-[#ece6de] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <p className="eyebrow font-label text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
            Design Philosophy
          </p>
          <p className="font-label text-[12px] text-[#6f6962]">
            Est. 1981 · Anand &amp; Ahmedabad
          </p>
        </div>

        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[12px] bg-[#ece6de]">
          <img
            src={HERO_ASSETS.storyHands}
            alt="Furnituno artisanal tailoring"
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
          />
        </div>
      </div>

      <div className="space-y-2.5 my-auto py-3">
        <h2 className="font-heading text-[24px] sm:text-[27px] font-normal leading-[1.15] tracking-[-0.025em] text-[#151311]">
          Spaces that feel like you.
        </h2>
        <p className="text-[13.5px] leading-[1.6] text-[#6f6962]">
          Blending Indian bespoke craft with curated international pieces, tailored end-to-end for homes and commercial spaces.
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-black/8 pt-3.5">
        <span className="font-label text-[13px] font-medium text-[#151311] transition-colors duration-200 group-hover:text-[var(--color-brand-terracotta)]">
          Explore our craft &amp; process
        </span>
        <span
          aria-hidden
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#151311] transition-all duration-250 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white"
        >
          <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.button>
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
    <div className="bg-white">
      <div className="bp-container py-12 md:py-16 space-y-10 md:space-y-12">
        {/* Subpage header matching collections, blog, and contacts */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8">
          <div>
            <p className="eyebrow font-label text-[13px] text-[#6f6962] mb-2">
              Portfolio
            </p>
            <h1 className="font-heading text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
              Our Projects
            </h1>
          </div>

          <p className="text-[15px] leading-[1.6] text-[#6f6962] max-w-[380px]">
            Thoughtfully designed residential, commercial, and studio spaces crafted across Ahmedabad and Anand.
          </p>
        </header>

        {/* Filter Pills + View All Toggle */}
      

        {/* Bento Portfolio Grid */}
        <AnimatePresence mode="wait">
          {activeFilter === "All" ? (
            <motion.div
              key="bento-all"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5"
            >
              {/* Row 1: 7 + 5 */}
              {curated[0] && (
                <ProjectBentoCard
                  project={curated[0]}
                  index={0}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="md:col-span-2 lg:col-span-7 h-[300px] sm:h-[360px]"
                />
              )}
              {curated[1] && (
                <ProjectBentoCard
                  project={curated[1]}
                  index={1}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-5 h-[300px] sm:h-[360px]"
                />
              )}

              {/* Row 2: 4 + 4 (Philosophy) + 4 */}
              {curated[2] && (
                <ProjectBentoCard
                  project={curated[2]}
                  index={2}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-4 h-[280px] sm:h-[310px]"
                />
              )}
              <div className="lg:col-span-4 h-[280px] sm:h-[310px]">
                <DesignPhilosophyCard
                  onOpen={() => setActiveModal({ kind: "philosophy" })}
                />
              </div>
              {curated[3] && (
                <ProjectBentoCard
                  project={curated[3]}
                  index={3}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-4 h-[280px] sm:h-[310px]"
                />
              )}

              {/* Row 3: 4 + 4 + 4 */}
              {curated[4] && (
                <ProjectBentoCard
                  project={curated[4]}
                  index={4}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-4 h-[280px] sm:h-[310px]"
                />
              )}
              {curated[5] && (
                <ProjectBentoCard
                  project={curated[5]}
                  index={5}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-4 h-[280px] sm:h-[310px]"
                />
              )}
              {curated[6] && (
                <ProjectBentoCard
                  project={curated[6]}
                  index={6}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-4 h-[280px] sm:h-[310px]"
                />
              )}

              {/* Row 4: 6 + 3 + 3 */}
              {curated[7] && (
                <ProjectBentoCard
                  project={curated[7]}
                  index={7}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-6 h-[280px] sm:h-[310px]"
                />
              )}
              {curated[8] && (
                <ProjectBentoCard
                  project={curated[8]}
                  index={8}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-3 h-[280px] sm:h-[310px]"
                />
              )}
              {curated[9] && (
                <ProjectBentoCard
                  project={curated[9]}
                  index={9}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className="lg:col-span-3 h-[280px] sm:h-[310px]"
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
                    className="lg:col-span-6 h-[280px] sm:h-[310px]"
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
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5"
            >
              {filteredProjects.map((proj, idx) => (
                <ProjectBentoCard
                  key={proj.slug}
                  project={proj}
                  index={idx}
                  onSelect={(p) => setActiveModal({ kind: "project", project: p })}
                  className={`${getFilteredSpanClass(idx, filteredProjects.length)} h-[280px] sm:h-[330px]`}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Studio Consultation Banner matching site palette */}
       
      </div>

      <ProjectDetailDialog
        active={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
