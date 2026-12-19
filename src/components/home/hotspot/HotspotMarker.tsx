"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import type { HotspotCardSide, RoomHotspotSpec } from "@/lib/hotspots-data";
import type { ProductItem } from "@/types/furnituno";

export interface ResolvedHotspot extends RoomHotspotSpec {
  product: ProductItem;
}

const CARD_POSITION_CLASSES: Record<HotspotCardSide, string> = {
  left: "right-10 top-1/2 -translate-y-1/2",
  right: "left-10 top-1/2 -translate-y-1/2",
  top: "bottom-10 left-1/2 -translate-x-1/2",
  bottom: "top-10 left-1/2 -translate-x-1/2",
};

const EDGE_LEFT_TOP_CLASS = "bottom-10 -left-4";

const CARD_ENTRY_OFFSET: Record<HotspotCardSide, { x: number; y: number }> = {
  left: { x: 8, y: 0 },
  right: { x: -8, y: 0 },
  top: { x: 0, y: 6 },
  bottom: { x: 0, y: -6 },
};

interface HotspotMarkerProps {
  item: ResolvedHotspot;
  index: number;
  isActive: boolean;
  isSelected: boolean;
  reduceMotion: boolean | null;
  buttonRef: (el: HTMLButtonElement | null) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
  onFocus: () => void;
  onBlur: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
}

export function HotspotMarker({
  item,
  index,
  isActive,
  isSelected,
  reduceMotion,
  buttonRef,
  onMouseEnter,
  onMouseLeave,
  onClick,
  onFocus,
  onBlur,
  onKeyDown,
}: HotspotMarkerProps) {
  const offset = CARD_ENTRY_OFFSET[item.cardSide];
  const cardPlacementClass =
    item.xPct <= 22 && item.cardSide === "top"
      ? EDGE_LEFT_TOP_CLASS
      : CARD_POSITION_CLASSES[item.cardSide];

  return (
    <div
      style={{
        left: `${item.xPct}%`,
        top: `${item.yPct}%`,
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`absolute -translate-x-1/2 -translate-y-1/2 ${
        isActive ? "z-30" : "z-10"
      }`}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${item.number} ${item.product.name} — ${item.descriptor}`}
        aria-pressed={isSelected}
        onClick={onClick}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        className={`group relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/95 shadow-[0_4px_16px_rgba(21,19,17,0.22)] outline-none transition-transform duration-200 before:absolute before:-inset-2 before:content-[''] focus-visible:ring-4 focus-visible:ring-[var(--color-brand-terracotta)]/55 sm:h-8 sm:w-8 md:h-9 md:w-9 ${
          isActive
            ? "scale-110 ring-4 ring-[var(--color-brand-terracotta)]/35"
            : "hover:scale-110"
        }`}
      >
        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-full ${
              isActive ? "bg-[var(--color-brand-terracotta)]/35" : "bg-white/60"
            }`}
            initial={{ scale: 1, opacity: isActive ? 0.65 : 0.4 }}
            animate={{
              scale: isActive ? 2.15 : 1.7,
              opacity: 0,
            }}
            transition={{
              duration: isActive ? 1.8 : 2.5,
              ease: "easeOut",
              repeat: Infinity,
              repeatDelay: isActive ? 0.35 : 0.75 + index * 0.2,
            }}
          />
        )}

        <span
          className={`relative h-2.5 w-2.5 rounded-full transition-colors duration-200 ${
            isActive
              ? "bg-[var(--color-brand-terracotta)]"
              : "bg-[#151311] group-hover:bg-[var(--color-brand-terracotta)]"
          }`}
        />
      </button>

      {/* Desktop / Tablet Floating Preview Card */}
      <div className={`absolute z-20 hidden sm:block ${cardPlacementClass}`}>
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, x: offset.x, y: offset.y }
              }
              animate={
                reduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, x: 0, y: 0 }
              }
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97 }
              }
              transition={{
                duration: reduceMotion ? 0 : DURATION.fast,
                ease: EASE_OUT,
              }}
            >
              <Link
                href={`/products/${item.product.slug}`}
                className="group/preview flex w-[216px] md:w-[232px] items-center gap-3 rounded-[14px] border border-[#151311]/10 dark:border-white/12 bg-white/95 dark:bg-[#1d1a17]/95 p-2.5 shadow-[0_12px_32px_rgba(21,19,17,0.16)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-sm outline-none transition-colors hover:border-[var(--color-brand-terracotta)]/45 focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[10px] bg-[#f4f2ef] dark:bg-[#e8e2da]">
                  <Image
                    src={item.product.studioImage}
                    alt={item.product.name}
                    fill
                    quality={70}
                    sizes="56px"
                    className="object-contain p-1.5 transition-transform duration-300 group-hover/preview:scale-105"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-label text-[11px] font-medium tabular-nums text-[var(--color-brand-terracotta)]">
                      {item.number}
                    </span>
                    <p className="font-heading truncate text-[13px] font-medium text-[#151311] dark:text-[#f4efe8]">
                      {item.product.name}
                    </p>
                  </div>
                  <p className="font-label truncate text-[11px] text-[#6f6962] dark:text-[#a89f95]">
                    {item.product.category}
                  </p>
                  <p className="font-label inline-flex items-center gap-1 pt-0.5 text-[11px] font-medium text-[var(--color-brand-terracotta)]">
                    <span>View piece</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover/preview:translate-x-0.5"
                    >
                      →
                    </span>
                  </p>
                </div>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
