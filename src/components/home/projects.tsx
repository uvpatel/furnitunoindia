"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  EASE_EDITORIAL,
  EASE_EXIT,
} from "@/components/animations/motion-tokens";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";

export interface Project {
  slug: string;
  title: string;
  location: string;
  image: string;
}

export interface OurProjectsProps {
  homeProjects: Project[];
  isVisible?: boolean;
}

export default function OurProjects({ homeProjects }: OurProjectsProps) {
  const shouldReduceMotion = useReducedMotion();

  if (!homeProjects?.length) return null;

  return (
    <motion.section
      aria-labelledby="our-projects-heading"
      className="bp-container py-12 md:py-20"
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.78,
        ease: EASE_EDITORIAL,
      }}
      exit={
        shouldReduceMotion
          ? { opacity: 0, transition: { duration: 0.18 } }
          : {
              opacity: 0,
              y: 24,
              transition: {
                duration: 0.4,
                delay: 0.16,
                ease: EASE_EXIT,
              },
            }
      }
    >
      {/* HEADER */}
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <Reveal
            y={12}
            duration={0.45}
            ease={EASE_EDITORIAL}
            exitY={10}
            exitDuration={0.3}
          >
            <p className="eyebrow font-label text-[13px] text-[#6f6962] dark:text-[#a89f95] mb-1">
              recent works
            </p>
          </Reveal>

          <Reveal
            y={20}
            delay={60}
            duration={0.65}
            ease={EASE_EDITORIAL}
            exitY={14}
            exitDuration={0.34}
          >
            <h2
              id="our-projects-heading"
              className="font-heading text-[30px] md:text-[36px] font-normal tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8]"
            >
              Our Projects
            </h2>
          </Reveal>
        </div>

        <Reveal
          y={12}
          scale={0.96}
          delay={90}
          duration={0.55}
          ease={EASE_EDITORIAL}
          exitY={10}
          exitScale={0.97}
          exitDuration={0.32}
          className="shrink-0"
        >
          <motion.div
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
          >
            <Link
              href="/our-projects"
              className="brand-button inline-flex h-10 items-center rounded-full px-5 text-[14px] font-medium shrink-0 transition-colors duration-300"
            >
              View all
            </Link>
          </motion.div>
        </Reveal>
      </div>

      {/* PROJECT GRID */}
      <StaggerContainer
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        staggerStep={0.115}
        delayChildren={0.08}
        exitStaggerStep={0.065}
        viewportAmount={0.08}
      >
        {homeProjects.map((proj, index) => (
          <StaggerItem
            key={proj.slug}
            className="min-w-0"
            distance={28}
            scale={0.97}
            duration={0.7}
            ease={EASE_EDITORIAL}
            exitDistance={24}
            exitScale={0.97}
            exitDuration={0.4}
          >
            <Link href={`/our-projects/${proj.slug}`} className="group block">
              <div className="relative overflow-hidden rounded-[18px] bg-[#f4f2ef] dark:bg-[#24201c] aspect-[4/3]">
                <Image
                  src={proj.image}
                  alt={proj.title}
                  fill
                  quality={80}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:group-hover:scale-[1.04] motion-reduce:md:group-hover:scale-100"
                />
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 className="font-heading text-[19px] font-normal text-[#151311] dark:text-[#f4efe8] brand-link-group">
                  {proj.title}
                </h3>
                <span className="font-label text-[13px] text-[#6f6962] dark:text-[#a89f95] brand-link-group shrink-0">
                  {proj.location}
                </span>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </motion.section>
  );
}

/**
 * AnimatePresence wrapper ensuring coordinated exit animations when OurProjects unmounts.
 */
export function OurProjectsPresence({
  homeProjects,
  isVisible = true,
}: OurProjectsProps) {
  return (
    <AnimatePresence mode="wait">
      {isVisible && homeProjects?.length ? (
        <OurProjects key="our-projects-section" homeProjects={homeProjects} />
      ) : null}
    </AnimatePresence>
  );
}
