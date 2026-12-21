"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  CATEGORY_MENU_COLUMNS,
  getDefaultCategoryForPath,
  type FurnitureCategory,
} from "@/lib/category-data";
import { preloadCategoryPreviewImage } from "@/lib/assets/categories";
import { IMAGE_QUALITY, isOptimizedImageCached } from "@/lib/assets/images";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { ArrowRightIcon } from "@/components/sites/furnituno/icons";
import { CategoryColumn } from "./category-column";
import { CategoryPreview } from "./category-preview";

type CategoryMenuProps = {
  open: boolean;
  pathname: string;
  onClose: () => void;
};

export function CategoryMenu({ open, pathname, onClose }: CategoryMenuProps) {
  const reduceMotion = useReducedMotion();
  const defaultCategory = getDefaultCategoryForPath(pathname);

  const [highlightedCategory, setHighlightedCategory] =
    useState<FurnitureCategory | null>(null);
  const [previewCategory, setPreviewCategory] =
    useState<FurnitureCategory | null>(null);
  const [prevOpen, setPrevOpen] = useState(open);
  const intentTimerRef = useRef<number | null>(null);

  // Restore default preview whenever the menu opens or closes.
  if (prevOpen !== open) {
    setPrevOpen(open);
    if (!open) {
      setHighlightedCategory(null);
      setPreviewCategory(null);
    }
  }

  useEffect(() => {
    if (!open && intentTimerRef.current !== null) {
      window.clearTimeout(intentTimerRef.current);
      intentTimerRef.current = null;
    }
    return () => {
      if (intentTimerRef.current !== null) {
        window.clearTimeout(intentTimerRef.current);
      }
    };
  }, [open]);

  const handleActivateCategory = (category: FurnitureCategory) => {
    setHighlightedCategory(category);
    if (intentTimerRef.current !== null) {
      window.clearTimeout(intentTimerRef.current);
    }

    // Cached images swap immediately; uncached images wait 40ms to skip rapid cursor sweeps.
    if (isOptimizedImageCached(category.image, 828, IMAGE_QUALITY.product)) {
      setPreviewCategory(category);
      return;
    }

    intentTimerRef.current = window.setTimeout(() => {
      preloadCategoryPreviewImage(category);
      setPreviewCategory(category);
      intentTimerRef.current = null;
    }, 40);
  };

  const handleResetMenuPreview = () => {
    if (intentTimerRef.current !== null) {
      window.clearTimeout(intentTimerRef.current);
      intentTimerRef.current = null;
    }
    setHighlightedCategory(null);
    setPreviewCategory(null);
  };

  const activeHighlight = highlightedCategory ?? defaultCategory;
  const activePreview = previewCategory ?? defaultCategory;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -6, scale: 0.985 }
          }
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -4, scale: 0.985 }
          }
          transition={{
            duration: DURATION.fast,
            ease: EASE_OUT,
          }}
          style={{ transformOrigin: "top center" }}
          className="absolute left-1/2 top-[calc(100%-18px)] z-50 w-[min(1120px,calc(100vw-2rem))] -translate-x-1/2 pt-6"
        >
          <div
            onMouseLeave={handleResetMenuPreview}
            className="grid max-h-[calc(100dvh-120px)] overflow-y-auto grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_288px] gap-6 rounded-[20px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#1d1a17] p-6 shadow-[0_24px_64px_rgba(21,19,17,0.12)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.55)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_360px] xl:gap-8 xl:p-8"
          >
            {CATEGORY_MENU_COLUMNS.map((group) => (
              <CategoryColumn
                key={group.label}
                group={group}
                activeSlug={activeHighlight.slug}
                pathname={pathname}
                onActivateCategory={handleActivateCategory}
                onSelectCategory={onClose}
              />
            ))}

            <div className="flex flex-col justify-between border-l border-black/8 dark:border-white/10 pl-6 xl:pl-8">
              <div>
                <p className="font-label mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-secondary)]">
                  Category Preview
                </p>

                <CategoryPreview
                  category={activePreview}
                  initialSlug={defaultCategory.slug}
                  onNavigate={onClose}
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 pt-1">
                <span className="text-[13px] text-[var(--color-text-secondary)]">
                  Bespoke &amp; Made to Order
                </span>

                <Link
                  href="/collections"
                  onClick={onClose}
                  className="group/all inline-flex items-center gap-1 text-[13px] font-medium text-[var(--color-text-primary)] no-underline transition-colors duration-200 hover:text-[var(--color-brand-terracotta)] focus-visible:rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)]"
                >
                  <span>All Collections</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover/all:translate-x-0.5 motion-reduce:transition-none" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

type MobileCategoryMenuProps = {
  pathname: string;
  onNavigate: () => void;
};

export function MobileCategoryMenu({
  pathname,
  onNavigate,
}: MobileCategoryMenuProps) {
  const defaultCategory = getDefaultCategoryForPath(pathname);
  const [selectedCategory, setSelectedCategory] =
    useState<FurnitureCategory>(defaultCategory);

  return (
    <div className="px-1 pb-4 pt-1">
      <div className="[@media(min-height:700px)]:sticky [@media(min-height:700px)]:-top-6 z-20 -mx-1 mb-4 bg-white/95 dark:bg-[#151311]/95 px-1 pb-3 pt-2 backdrop-blur-xs">
        <CategoryPreview
          category={selectedCategory}
          initialSlug={defaultCategory.slug}
          onNavigate={onNavigate}
          compact
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {CATEGORY_MENU_COLUMNS.map((group) => (
          <div key={group.label}>
            <p className="mb-2 font-heading text-[17px] font-medium tracking-[-0.02em] text-[var(--color-text-primary)]">
              {group.label}
            </p>

            <ul className="space-y-0.5">
              {group.categories.map((category) => {
                const isSelected = selectedCategory.slug === category.slug;
                const isCurrent = pathname === category.href;

                return (
                  <li
                    key={category.slug}
                    className="flex items-center justify-between gap-2"
                  >
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedCategory(category)}
                      className={`inline-flex min-h-11 flex-1 cursor-pointer items-center text-left text-[15px] leading-5 transition-colors duration-150 focus-visible:rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)] ${
                        isSelected || isCurrent
                          ? "font-medium text-[var(--color-brand-terracotta)]"
                          : "text-[var(--color-text-primary)]"
                      }`}
                    >
                      {category.title}
                    </button>

                    <Link
                      href={category.href}
                      onClick={onNavigate}
                      aria-label={`Browse ${category.title}`}
                      className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full no-underline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)] ${
                        isSelected || isCurrent
                          ? "text-[var(--color-brand-terracotta)]"
                          : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                      }`}
                    >
                      <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <Link
        href="/collections"
        onClick={onNavigate}
        className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-[14px] font-medium text-[var(--color-brand-terracotta)] no-underline"
      >
        <span>Browse all collections</span>
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
