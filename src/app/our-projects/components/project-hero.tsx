"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import { ArrowLeftIcon, ArrowUpRightIcon } from "@/components/sites/furnituno/icons";
import { IMAGE_QUALITY } from "@/lib/assets/images";
import type { PortfolioProject } from "@/lib/projects/types";
import { useProjectLightbox } from "./project-lightbox-context";

const FOLIO_EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface ProjectHeroProps {
  project: PortfolioProject;
  heroLightboxIndex: number;
}

export function ProjectHero({ project, heroLightboxIndex }: ProjectHeroProps) {
  const reduceMotion = useReducedMotion();
  const { openLightbox, totalImages } = useProjectLightbox();
  const isPortrait = project.heroImage.orientation === "portrait";

  if (isPortrait) {
    return (
      <header className="bp-container pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="mb-8">
          <Link
            href="/our-projects"
            className="inline-flex items-center gap-2 font-label text-[13px] font-medium text-[#6f6962] transition-colors duration-200 hover:text-[#151311]"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Back to Our Projects</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-6">
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.16 : 0.45,
                ease: FOLIO_EASE_OUT,
              }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="font-label rounded-full bg-[#f4f2ef] px-3.5 py-1 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[var(--color-brand-terracotta)]">
                {project.category}
              </span>
              {project.location && (
                <span className="font-label text-[12.5px] font-medium text-[#6f6962]">
                  {project.location}
                </span>
              )}
              {project.year && (
                <span className="font-label text-[12.5px] text-[#6f6962]">
                  · {project.year}
                </span>
              )}
            </motion.div>

            <motion.h1
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.18 : 0.65,
                delay: reduceMotion ? 0 : 0.05,
                ease: FOLIO_EASE_OUT,
              }}
              className="font-heading text-[clamp(2.25rem,4.4vw,4rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#151311] text-balance"
            >
              {project.title}
            </motion.h1>

            <motion.p
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.16 : 0.55,
                delay: reduceMotion ? 0 : 0.1,
                ease: FOLIO_EASE_OUT,
              }}
              className="max-w-[48ch] font-body text-[16px] md:text-[17px] leading-[1.68] text-[#6f6962]"
            >
              {project.shortDescription}
            </motion.p>

            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.16 : 0.5,
                delay: reduceMotion ? 0 : 0.14,
                ease: FOLIO_EASE_OUT,
              }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                type="button"
                onClick={() => openLightbox(heroLightboxIndex)}
                className="brand-button group inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-6 text-[14px] font-medium"
              >
                <span>Open Full Gallery</span>
                <span className="font-label text-[12px] opacity-80 tabular-nums">
                  ({totalImages})
                </span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: reduceMotion ? 0.2 : 0.65,
              delay: reduceMotion ? 0 : 0.08,
              ease: FOLIO_EASE_OUT,
            }}
            className="lg:col-span-6"
          >
            <button
              type="button"
              onClick={() => openLightbox(heroLightboxIndex)}
              aria-label={`View ${project.title} hero photograph in lightbox`}
              className="group relative block w-full max-w-[540px] lg:ml-auto cursor-zoom-in overflow-hidden rounded-[22px] bg-[#f4f2ef] ring-1 ring-black/[0.06] aspect-[3/4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-4"
            >
              <Image
                src={project.heroImage.src}
                alt={project.heroImage.alt}
                fill
                preload
                fetchPriority="high"
                quality={IMAGE_QUALITY.hero}
                placeholder="blur"
                blurDataURL={project.heroImage.blurDataURL}
                sizes="(max-width: 1023px) calc(100vw - 40px), 540px"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none md:group-hover:scale-[1.03]"
              />
              <span className="font-label pointer-events-none absolute bottom-4 right-4 rounded-full bg-[#151311]/70 px-3.5 py-1.5 text-[11.5px] font-medium text-white opacity-0 transition-opacity duration-300 md:group-hover:opacity-100">
                Click to expand
              </span>
            </button>
          </motion.div>
        </div>
      </header>
    );
  }

  return (
    <header className="bp-container pt-8 pb-10 md:pt-12 md:pb-14 space-y-8 md:space-y-10">
      <div className="space-y-6">
        <Link
          href="/our-projects"
          className="inline-flex items-center gap-2 font-label text-[13px] font-medium text-[#6f6962] transition-colors duration-200 hover:text-[#151311]"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          <span>Back to Our Projects</span>
        </Link>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="space-y-4 lg:max-w-[700px]">
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.16 : 0.45,
                ease: FOLIO_EASE_OUT,
              }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="font-label rounded-full bg-[#f4f2ef] px-3.5 py-1 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[var(--color-brand-terracotta)]">
                {project.category}
              </span>
              {project.location && (
                <span className="font-label text-[12.5px] font-medium text-[#6f6962]">
                  {project.location}
                </span>
              )}
              {project.year && (
                <span className="font-label text-[12.5px] text-[#6f6962]">
                  · {project.year}
                </span>
              )}
            </motion.div>

            <motion.h1
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.18 : 0.68,
                delay: reduceMotion ? 0 : 0.05,
                ease: FOLIO_EASE_OUT,
              }}
              className="font-heading text-[clamp(2.25rem,4.6vw,4.25rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[#151311] text-balance"
            >
              {project.title}
            </motion.h1>
          </div>

          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0.16 : 0.55,
              delay: reduceMotion ? 0 : 0.1,
              ease: FOLIO_EASE_OUT,
            }}
            className="flex flex-col gap-4 lg:max-w-[44ch]"
          >
            <p className="font-body text-[15.5px] md:text-[16.5px] leading-[1.68] text-[#6f6962]">
              {project.shortDescription}
            </p>
            <button
              type="button"
              onClick={() => openLightbox(heroLightboxIndex)}
              className="inline-flex w-fit cursor-pointer items-center gap-2 font-label text-[12.5px] font-medium uppercase tracking-[0.1em] text-[#151311] transition-colors duration-200 hover:text-[var(--color-brand-terracotta)]"
            >
              <span>Browse {totalImages} Gallery Photographs</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Wide Hero Architectural Plate */}
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0.2 : 0.68,
          delay: reduceMotion ? 0 : 0.12,
          ease: FOLIO_EASE_OUT,
        }}
      >
        <button
          type="button"
          onClick={() => openLightbox(heroLightboxIndex)}
          aria-label={`View ${project.title} hero photograph in lightbox`}
          className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[22px] bg-[#f4f2ef] ring-1 ring-black/[0.06] aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] max-h-[78dvh] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-4"
        >
          <Image
            src={project.heroImage.src}
            alt={project.heroImage.alt}
            fill
            preload
            fetchPriority="high"
            quality={IMAGE_QUALITY.hero}
            placeholder="blur"
            blurDataURL={project.heroImage.blurDataURL}
            sizes="(max-width: 768px) calc(100vw - 40px), (max-width: 1200px) calc(100vw - 80px), 1280px"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none md:group-hover:scale-[1.025]"
          />

          <span className="font-label pointer-events-none absolute bottom-5 right-5 rounded-full bg-[#151311]/72 px-4 py-1.5 text-[12px] font-medium text-white opacity-0 transition-opacity duration-300 md:group-hover:opacity-100">
            Click to view full screen
          </span>
        </button>
      </motion.div>
    </header>
  );
}
