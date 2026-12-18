"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import type {
  PortfolioProject,
  ProjectFilterCategory,
} from "@/lib/projects/types";
import { ProjectCard } from "./project-card";
import { ProjectFilters } from "./project-filters";

interface ProjectsGridProps {
  projects: PortfolioProject[];
  categories: ProjectFilterCategory[];
}

export function ProjectsGrid({ projects, categories }: ProjectsGridProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectFilterCategory>("All Projects");
  const reduceMotion = useReducedMotion();
  const panelId = useId();

  const counts = useMemo(() => {
    const result = {} as Record<ProjectFilterCategory, number>;
    for (const cat of categories) {
      result[cat] =
        cat === "All Projects"
          ? projects.length
          : projects.filter((p) => p.category === cat).length;
    }
    return result;
  }, [categories, projects]);

  const visibleProjects = useMemo(() => {
    if (activeCategory === "All Projects") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, projects]);

  return (
    <div>
      <ProjectFilters
        categories={categories}
        counts={counts}
        activeCategory={activeCategory}
        visibleCount={visibleProjects.length}
        onSelectCategory={setActiveCategory}
        panelId={panelId}
      />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeCategory}
          id={panelId}
          role="tabpanel"
          aria-label={`${activeCategory} projects`}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -8, transition: { duration: 0.16 } }
          }
          transition={{ duration: DURATION.ui, ease: EASE_OUT }}
          className="flex flex-col gap-16 md:gap-24 lg:gap-28"
        >
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              isLcp={index === 0}
              eager={index === 1}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
