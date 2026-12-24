"use client";

import React, { useRef } from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";

import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import type { ProjectFilterCategory } from "@/lib/projects/types";
import { cn } from "@/lib/utils";

interface ProjectFiltersProps {
  categories: ProjectFilterCategory[];
  counts: Record<ProjectFilterCategory, number>;
  activeCategory: ProjectFilterCategory;
  visibleCount: number;
  onSelectCategory: (category: ProjectFilterCategory) => void;
  panelId: string;
}

export function ProjectFilters({
  categories,
  counts,
  activeCategory,
  visibleCount,
  onSelectCategory,
  panelId,
}: ProjectFiltersProps) {
  const reduceMotion = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % categories.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = categories.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextCategory = categories[nextIndex];
      onSelectCategory(nextCategory);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0.16 : 0.5,
        delay: reduceMotion ? 0 : 0.18,
        ease: EASE_OUT,
      }}
      className="mb-10 md:mb-14 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
    >
      <LayoutGroup id="our-projects-category-tabs">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="bp-scrollbar-none -mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {categories.map((category, index) => {
            const isSelected = activeCategory === category;

            return (
              <motion.button
                key={category}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                onClick={() => onSelectCategory(category)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={cn(
                  "font-body relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4.5 text-[14px] font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-2",
                  isSelected
                    ? "text-white"
                    : "bg-[#f4f2ef] dark:bg-[#24201c] text-[#6f6962] dark:text-[#a89f95] hover:bg-[#ece6de] dark:hover:bg-[#2d2823] hover:text-[#151311] dark:hover:text-[#f4efe8]"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="our-projects-active-pill"
                    aria-hidden="true"
                    transition={
                      reduceMotion
                        ? { duration: 0.12 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 rounded-full bg-[#151311] dark:bg-[var(--color-brand-terracotta)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={cn(
                    "font-label relative z-10 text-[12px] tabular-nums transition-colors duration-200",
                    isSelected ? "text-white/75" : "text-[#6f6962]/80"
                  )}
                >
                  {counts[category]}
                </span>
              </motion.button>
            );
          })}
        </div>
      </LayoutGroup>

      <div className="flex items-center justify-between gap-4 border-t border-black/8 dark:border-white/10 pt-3 lg:border-t-0 lg:pt-0">
        <BlurRevealParagraph
          tier="section"
          className="font-label text-[12px] font-medium uppercase tracking-[0.1em] text-[#6f6962] dark:text-[#a89f95] tabular-nums"
        >
          Showing {visibleCount}{" "}
          {visibleCount === 1 ? "project" : "projects"}
        </BlurRevealParagraph>
        <span className="font-label hidden sm:inline-block text-[12px] text-[#6f6962] dark:text-[#a89f95] transition-opacity duration-200">
          Select any work to view gallery
        </span>
      </div>
    </motion.div>
  );
}

export { DURATION };
