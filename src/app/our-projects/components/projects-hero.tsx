"use client";

import { motion, useReducedMotion } from "motion/react";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";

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
         
        

          <div>
            <BlurRevealHeading
              as="h1"
              tier="hero"
              className="font-heading text-[clamp(2.35rem,4.6vw,4.25rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[#151311] dark:text-[#f4efe8] text-balance"
            >
              Spaces Designed to Inspire.
            </BlurRevealHeading>
          </div>
        </div>

        <div className="flex flex-col gap-3 max-w-[44ch]">
          <BlurRevealParagraph
            tier="hero"
            className="font-body text-[15.5px] md:text-[16.5px] leading-[1.68] text-[#6f6962] dark:text-[#a89f95]"
          >
            Explore our collection of thoughtfully designed residential,
            commercial, and architectural spaces.
          </BlurRevealParagraph>
          <BlurRevealParagraph
            tier="hero"
            className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-[#151311]/70 dark:text-[#f4efe8]/70"
          >
            {totalProjects} Selected Works · Ahmedabad &amp; Anand
          </BlurRevealParagraph>
        </div>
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
        className="h-px w-full bg-black/10 dark:bg-white/12"
      />
    </header>
  );
}
