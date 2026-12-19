"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import type { FurnitureCategory } from "@/lib/category-data";
import {
  IMAGE_QUALITY,
  IMAGE_SIZES,
  isOptimizedImageCached,
} from "@/lib/assets/images";
import { EASE_OUT } from "@/components/animations/motion-tokens";
import { ArrowRightIcon } from "@/components/sites/furnituno/icons";

// Persist loaded image URLs across menu open/close cycles so revisits animate immediately.
const loadedPreviewUrls = new Set<string>();

type CategoryPreviewProps = {
  category: FurnitureCategory;
  initialSlug: string;
  onNavigate?: () => void;
  compact?: boolean;
};

export function CategoryPreview({
  category,
  initialSlug,
  onNavigate,
  compact = false,
}: CategoryPreviewProps) {
  const reduceMotion = useReducedMotion();
  const [settledCategory, setSettledCategory] =
    useState<FurnitureCategory>(category);
  const [lastLoadedUrl, setLastLoadedUrl] = useState<string | null>(null);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const isActiveImageReady =
    loadedPreviewUrls.has(category.image) ||
    isOptimizedImageCached(category.image, 828, IMAGE_QUALITY.product) ||
    lastLoadedUrl === category.image;

  const isFailed = failedUrl === category.image;
  const isInitial = category.slug === initialSlug;

  const handleImageLoad = (url: string) => {
    loadedPreviewUrls.add(url);
    setLastLoadedUrl(url);
  };

  return (
    <Link
      href={category.href}
      onClick={onNavigate}
      aria-label={`Explore ${category.title} collection`}
      className="group/preview block overflow-hidden rounded-[14px] border border-black/8 dark:border-white/10 bg-[#f4f2ef] dark:bg-[#24201c] no-underline transition-shadow duration-250 ease-[var(--ease-out)] hover:shadow-[0_12px_32px_rgba(21,19,17,0.1)] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)]"
    >
      <div
        className={`relative w-full overflow-hidden bg-[#f4f2ef] dark:bg-[#24201c] ${
          compact ? "aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        {/* Base settled image prevents blank stone flashes while a new category image decodes */}
        {settledCategory.image !== category.image && !isFailed && (
          <Image
            src={settledCategory.image}
            alt=""
            aria-hidden="true"
            fill
            loading="eager"
            quality={IMAGE_QUALITY.product}
            sizes={IMAGE_SIZES.megaMenuPreview}
            className="object-cover"
          />
        )}

        {isFailed ? (
          <div className="flex h-full w-full items-center justify-center bg-[#f4f2ef] dark:bg-[#24201c] text-[13px] text-[#6f6962] dark:text-[#a89f95]">
            Preview unavailable
          </div>
        ) : (
          <AnimatePresence initial={false}>
            <motion.div
              key={category.slug}
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.03 }
              }
              animate={
                isActiveImageReady
                  ? reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1 }
                  : { opacity: 0 }
              }
              exit={{
                opacity: 0,
                transition: {
                  duration: reduceMotion ? 0.12 : 0.3,
                  ease: EASE_OUT,
                },
              }}
              transition={{
                duration: reduceMotion ? 0.15 : 0.42,
                ease: EASE_OUT,
              }}
              onAnimationComplete={() => {
                if (isActiveImageReady) {
                  setSettledCategory(category);
                }
              }}
              className="absolute inset-0 z-10 will-change-transform"
            >
              <Image
                src={category.image}
                alt={category.alt}
                fill
                loading="eager"
                fetchPriority={isInitial ? "auto" : "low"}
                quality={IMAGE_QUALITY.product}
                sizes={IMAGE_SIZES.megaMenuPreview}
                onLoad={() => handleImageLoad(category.image)}
                onError={() => setFailedUrl(category.image)}
                className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover/preview:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover/preview:scale-100"
              />
            </motion.div>
          </AnimatePresence>
        )}

        {/* Subtle editorial gradient overlay for legible category caption */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-3/5 bg-gradient-to-t from-[#151311]/78 via-[#151311]/25 to-transparent"
        />

        {/* Category title and tagline overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-3 p-4 lg:p-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={category.slug}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -2 }}
              transition={{
                duration: reduceMotion ? 0.1 : 0.2,
                ease: EASE_OUT,
              }}
              className="min-w-0"
            >
              {category.description && (
                <p className="font-label mb-1 truncate text-[11px] font-medium uppercase tracking-[0.12em] text-white/80">
                  {category.description}
                </p>
              )}
              <p className="truncate font-heading text-[20px] leading-tight font-medium tracking-[-0.02em] text-white">
                {category.title}
              </p>
            </motion.div>
          </AnimatePresence>

          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-[background-color,transform] duration-200 ease-[var(--ease-out)] group-hover/preview:translate-x-0.5 group-hover/preview:bg-[var(--color-brand-terracotta)] motion-reduce:transition-none motion-reduce:group-hover/preview:translate-x-0"
          >
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
