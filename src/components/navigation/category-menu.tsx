"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  ALL_MENU_CATEGORIES,
  CATEGORY_MENU_COLUMNS,
  getDefaultCategoryForPath,
  type FurnitureCategory,
} from "@/lib/category-data";
import { preloadCategoryPreviewImage } from "@/lib/assets/categories";
import { IMAGE_QUALITY, isOptimizedImageCached } from "@/lib/assets/images";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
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
  const [activeGroup, setActiveGroup] = useState<string>("all");

  const visibleGroups =
    activeGroup === "all"
      ? CATEGORY_MENU_COLUMNS
      : CATEGORY_MENU_COLUMNS.filter((group) => group.label === activeGroup);

  return (
    <div id="mobile-collections-panel" className="pb-4 pt-2">
      {/* Room filter pills */}
      <div
        role="group"
        aria-label="Filter categories by room"
        className="bp-scrollbar-none -mx-1 mb-4 flex items-center gap-1.5 overflow-x-auto px-1 py-0.5"
      >
        <button
          type="button"
          aria-pressed={activeGroup === "all"}
          onClick={() => setActiveGroup("all")}
          className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium transition-colors duration-150 active:scale-[0.97] ${
            activeGroup === "all"
              ? "border-[#151311] bg-[#151311] text-white dark:border-[#f4efe8] dark:bg-[#f4efe8] dark:text-[#151311]"
              : "border-black/10 bg-[#f4f2ef] text-[var(--color-text-secondary)] dark:border-white/10 dark:bg-[#24201c]"
          }`}
        >
          <span>All</span>
          <span className="font-label text-[10px] opacity-75">
            {ALL_MENU_CATEGORIES.length}
          </span>
        </button>

        {CATEGORY_MENU_COLUMNS.map((group) => {
          const isSelected = activeGroup === group.label;
          return (
            <button
              key={group.label}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveGroup(group.label)}
              className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium transition-colors duration-150 active:scale-[0.97] ${
                isSelected
                  ? "border-[#151311] bg-[#151311] text-white dark:border-[#f4efe8] dark:bg-[#f4efe8] dark:text-[#151311]"
                  : "border-black/10 bg-[#f4f2ef] text-[var(--color-text-secondary)] dark:border-white/10 dark:bg-[#24201c]"
              }`}
            >
              <span>{group.label}</span>
              <span className="font-label text-[10px] opacity-75">
                {group.categories.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grouped clickable category grid (no preview card) */}
      <div className="space-y-4">
        {visibleGroups.map((group) => (
          <div key={group.label}>
            <div className="mb-2 flex items-center justify-between px-0.5">
              <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-secondary)]">
                {group.label}
              </p>
              <span className="font-label text-[11px] tabular-nums text-[var(--color-text-secondary)]">
                0{group.categories.length}
              </span>
            </div>

            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {group.categories.map((category) => {
                const isCurrent = pathname === category.href;

                return (
                  <li key={category.slug}>
                    <Link
                      href={category.href}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={onNavigate}
                      className={`group flex min-h-[60px] flex-col justify-between rounded-[14px] border p-3 no-underline transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)] ${
                        isCurrent
                          ? "border-[var(--color-brand-terracotta)] bg-[var(--color-brand-terracotta)]/10 text-[var(--color-brand-terracotta)]"
                          : "border-black/7 bg-[#f4f2ef]/85 text-[var(--color-text-primary)] dark:border-white/10 dark:bg-[#24201c]/85"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1.5">
                        <span className="text-[14px] font-medium leading-snug">
                          {category.title}
                        </span>
                        <ArrowUpRightIcon
                          aria-hidden="true"
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-active:translate-x-0.5 ${
                            isCurrent
                              ? "text-[var(--color-brand-terracotta)]"
                              : "text-[var(--color-text-secondary)]"
                          }`}
                        />
                      </div>

                      {category.description && (
                        <span className="mt-1 truncate text-[11px] leading-tight text-[var(--color-text-secondary)]">
                          {category.description}
                        </span>
                      )}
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
        className="mt-4 flex min-h-11 w-full items-center justify-between rounded-[14px] border border-black/10 bg-[#151311] px-4 py-2.5 text-[13px] font-medium text-white no-underline transition-transform duration-150 active:scale-[0.99] dark:border-white/10 dark:bg-[#f4efe8] dark:text-[#151311]"
      >
        <span>Browse all {ALL_MENU_CATEGORIES.length} collections</span>
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
