"use client";

import { motion, useReducedMotion } from "motion/react";

const FOLIO_EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface ProjectsHeroProps {
  totalProjects: number;
}

export function ProjectsHero({ totalProjects }: ProjectsHeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <header className="space-y-8 pb-8 md:pb-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
        <div className="space-y-3.5 lg:max-w-[680px]">
          <motion.p
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0.16 : 0.45,
              ease: FOLIO_EASE_OUT,
            }}
            className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--color-brand-terracotta)]"
          >
            OUR WORK
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.18 : 0.72,
                delay: reduceMotion ? 0 : 0.05,
                ease: FOLIO_EASE_OUT,
              }}
              className="font-heading text-[clamp(2.35rem,4.6vw,4.25rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[#151311] text-balance"
            >
              Spaces Designed to Inspire.
            </motion.h1>
          </div>
        </div>

        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0.16 : 0.56,
            delay: reduceMotion ? 0 : 0.12,
            ease: FOLIO_EASE_OUT,
          }}
          className="flex flex-col gap-3 max-w-[44ch]"
        >
          <p className="font-body text-[15.5px] md:text-[16.5px] leading-[1.68] text-[#6f6962]">
            Explore our collection of thoughtfully designed residential,
            commercial, and architectural spaces.
          </p>
          <p className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-[#151311]/70">
            {totalProjects} Selected Works · Ahmedabad &amp; Anand
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
        animate={reduceMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
        transition={{
          duration: reduceMotion ? 0.15 : 0.68,
          delay: reduceMotion ? 0 : 0.16,
          ease: FOLIO_EASE_OUT,
        }}
        style={{ transformOrigin: "left center" }}
        className="h-px w-full bg-black/10"
      />
    </header>
  );
}
