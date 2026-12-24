"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";

import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";
import { IMAGE_QUALITY } from "@/lib/assets/images";
import type {
  GalleryImageEntry,
  GalleryRowLayout,
} from "@/lib/projects/types";
import { cn } from "@/lib/utils";
import { useProjectLightbox } from "./project-lightbox-context";

const FOLIO_EASE_OUT = [0.16, 1, 0.3, 1] as const;
const INITIAL_VISIBLE_ROWS = 4;
const ROWS_PER_BATCH = 4;

interface GalleryTileProps {
  entry: GalleryImageEntry;
  aspectClassName: string;
  sizes: string;
  onOpen: (index: number) => void;
}

function GalleryTile({
  entry,
  aspectClassName,
  sizes,
  onOpen,
}: GalleryTileProps) {
  const reduceMotion = useReducedMotion();
  const plateNumber = String(entry.index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0.18 : 0.6,
        ease: FOLIO_EASE_OUT,
      }}
      className="h-full"
    >
      <button
        type="button"
        onClick={() => onOpen(entry.index)}
        aria-label={`Open photograph ${plateNumber} in lightbox`}
        className={cn(
          "group relative block w-full h-full cursor-zoom-in overflow-hidden rounded-[18px] sm:rounded-[20px] bg-[#f4f2ef] dark:bg-[#24201c] ring-1 ring-black/[0.06] dark:ring-white/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-4",
          aspectClassName
        )}
      >
        <Image
          src={entry.image.thumbnailSrc}
          alt={entry.image.alt}
          fill
          loading="lazy"
          decoding="async"
          quality={IMAGE_QUALITY.thumbnail}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none md:group-hover:scale-[1.035] motion-reduce:md:group-hover:scale-100"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/45 via-transparent to-transparent opacity-0 transition-opacity duration-400 md:group-hover:opacity-100"
        />

        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between opacity-0 translate-y-1 transition-all duration-300 md:group-hover:opacity-100 md:group-hover:translate-y-0">
          <span className="font-label rounded-full bg-white/92 px-3 py-1 text-[11px] font-medium tabular-nums text-[#151311]">
            Plate {plateNumber}
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/92 text-[#151311]">
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>
    </motion.div>
  );
}

interface ProjectGalleryProps {
  rows: GalleryRowLayout[];
  totalCount: number;
}

export function ProjectGallery({ rows, totalCount }: ProjectGalleryProps) {
  const { openLightbox } = useProjectLightbox();
  const [visibleRowCount, setVisibleRowCount] = useState(() =>
    Math.min(INITIAL_VISIBLE_ROWS, rows.length)
  );
  const sentinelRef = useRef<HTMLDivElement>(null);
  const effectiveVisibleCount = Math.min(visibleRowCount, rows.length);

  useEffect(() => {
    if (effectiveVisibleCount >= rows.length) return;
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleRowCount((prev) =>
            Math.min(prev + ROWS_PER_BATCH, rows.length)
          );
        }
      },
      { rootMargin: "800px 0px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [effectiveVisibleCount, rows.length]);

  if (rows.length === 0) return null;

  const visibleRows = rows.slice(0, effectiveVisibleCount);

  return (
    <section
      aria-labelledby="project-gallery-heading"
      className="bp-container py-10 md:py-16 space-y-8 md:space-y-12"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <BlurRevealParagraph
            tier="section"
            className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]"
          >
            Visual Documentation
          </BlurRevealParagraph>
          <BlurRevealHeading
            as="h2"
            id="project-gallery-heading"
            tier="section"
            className="font-heading text-[28px] sm:text-[34px] font-normal tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8]"
          >
            Curated Gallery
          </BlurRevealHeading>
        </div>

        <BlurRevealParagraph
          tier="section"
          className="font-label text-[12px] font-medium uppercase tracking-[0.1em] text-[#6f6962] dark:text-[#a89f95] tabular-nums"
        >
          {totalCount} Photographs · Select any plate to inspect
        </BlurRevealParagraph>
      </div>

      <div className="space-y-6 md:space-y-8">
        {visibleRows.map((row, rowIdx) => {
          if (row.kind === "full-landscape") {
            const [item] = row.items;
            const isPortraitSingle = item.image.orientation === "portrait";
            return (
              <div
                key={`row-${rowIdx}`}
                className={
                  isPortraitSingle ? "mx-auto max-w-[680px]" : "w-full"
                }
              >
                <GalleryTile
                  entry={item}
                  aspectClassName={
                    isPortraitSingle
                      ? "aspect-[3/4]"
                      : "aspect-[4/3] sm:aspect-[16/10]"
                  }
                  sizes={
                    isPortraitSingle
                      ? "(max-width: 767px) calc(100vw - 40px), 680px"
                      : "(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) calc(100vw - 80px), (max-width: 1439px) calc(100vw - 160px), 1280px"
                  }
                  onOpen={openLightbox}
                />
              </div>
            );
          }

          if (row.kind === "pair-landscape") {
            return (
              <div
                key={`row-${rowIdx}`}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8"
              >
                {row.items.map((item) => (
                  <GalleryTile
                    key={item.image.src}
                    entry={item}
                    aspectClassName="aspect-[3/2]"
                    sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) calc(50vw - 56px), (max-width: 1439px) calc(50vw - 96px), 624px"
                    onOpen={openLightbox}
                  />
                ))}
              </div>
            );
          }

          if (row.kind === "pair-portrait") {
            return (
              <div
                key={`row-${rowIdx}`}
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8"
              >
                {row.items.map((item) => (
                  <GalleryTile
                    key={item.image.src}
                    entry={item}
                    aspectClassName="aspect-[3/4]"
                    sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1199px) calc(50vw - 56px), (max-width: 1439px) calc(50vw - 96px), 624px"
                    onOpen={openLightbox}
                  />
                ))}
              </div>
            );
          }

          if (row.kind === "trio-portrait") {
            return (
              <div
                key={`row-${rowIdx}`}
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8"
              >
                {row.items.map((item) => (
                  <GalleryTile
                    key={item.image.src}
                    entry={item}
                    aspectClassName="aspect-[3/4]"
                    sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 56px), (max-width: 1439px) calc(33.33vw - 75px), 405px"
                    onOpen={openLightbox}
                  />
                ))}
              </div>
            );
          }

          // Asymmetric Landscape + Portrait or Portrait + Landscape 12-col composition
          const isLandscapeFirst = row.kind === "asymmetric-lp";
          const [first, second] = row.items;

          return (
            <div
              key={`row-${rowIdx}`}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 items-stretch"
            >
              <div
                className={
                  isLandscapeFirst ? "lg:col-span-7" : "lg:col-span-5"
                }
              >
                <GalleryTile
                  entry={first}
                  aspectClassName={
                    isLandscapeFirst
                      ? "aspect-[3/2] lg:aspect-[4/3]"
                      : "aspect-[3/4] lg:aspect-[4/5]"
                  }
                  sizes={
                    isLandscapeFirst
                      ? "(max-width: 1023px) calc(100vw - 40px), (max-width: 1439px) 52vw, 734px"
                      : "(max-width: 1023px) calc(100vw - 40px), (max-width: 1439px) 37vw, 514px"
                  }
                  onOpen={openLightbox}
                />
              </div>

              <div
                className={
                  isLandscapeFirst ? "lg:col-span-5" : "lg:col-span-7"
                }
              >
                <GalleryTile
                  entry={second}
                  aspectClassName={
                    isLandscapeFirst
                      ? "aspect-[3/4] lg:aspect-[4/5]"
                      : "aspect-[3/2] lg:aspect-[4/3]"
                  }
                  sizes={
                    isLandscapeFirst
                      ? "(max-width: 1023px) calc(100vw - 40px), (max-width: 1439px) 37vw, 514px"
                      : "(max-width: 1023px) calc(100vw - 40px), (max-width: 1439px) 52vw, 734px"
                  }
                  onOpen={openLightbox}
                />
              </div>
            </div>
          );
        })}
      </div>

      {effectiveVisibleCount < rows.length && (
        <div ref={sentinelRef} aria-hidden="true" className="h-4 w-full" />
      )}
    </section>
  );
}
