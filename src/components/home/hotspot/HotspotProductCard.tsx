"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

import { ArrowUpRightIcon } from "@/components/icons";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import type { ResolvedHotspot } from "./HotspotMarker";

interface HotspotProductCardProps {
  item: ResolvedHotspot;
  isActive: boolean;
  reduceMotion: boolean | null;
  cardRef: (el: HTMLAnchorElement | null) => void;
  onSelect: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onFocus: () => void;
  onBlur: () => void;
}

export function HotspotProductCard({
  item,
  isActive,
  reduceMotion,
  cardRef,
  onSelect,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
}: HotspotProductCardProps) {
  return (
    <motion.div
      animate={reduceMotion ? undefined : { y: isActive ? -1.5 : 0 }}
      transition={{ duration: DURATION.fast, ease: EASE_OUT }}
      className="w-[248px] shrink-0 snap-center sm:w-auto"
    >
      <Link
        ref={cardRef}
        href={`/products/${item.product.slug}`}
        aria-current={isActive ? "true" : undefined}
        onClick={onSelect}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onFocus={onFocus}
        onBlur={onBlur}
        className={`group relative flex items-center gap-3 rounded-[14px] border bg-white dark:bg-[#24201c] p-2.5 pr-3 outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] ${
          isActive
            ? "border-[var(--color-brand-terracotta)] shadow-[0_6px_18px_rgba(21,19,17,0.07)] dark:shadow-[0_6px_18px_rgba(0,0,0,0.4)]"
            : "border-[#151311]/[0.08] dark:border-white/[0.08] hover:border-[#151311]/25 dark:hover:border-white/20 hover:shadow-[0_4px_14px_rgba(21,19,17,0.04)]"
        }`}
      >
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[10px] bg-[#f4f2ef] dark:bg-[#e8e2da]">
          <Image
            src={item.product.studioImage}
            alt={`${item.product.name} — ${item.descriptor}`}
            fill
            quality={75}
            sizes="56px"
            className="object-contain p-1.5 transition-transform duration-300 ease-out group-hover:scale-105"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-label text-[10.5px] font-medium tabular-nums ${
                isActive
                  ? "text-[var(--color-brand-terracotta)]"
                  : "text-[#6f6962] dark:text-[#a89f95]"
              }`}
            >
              {item.number}
            </span>
            <p className="font-heading truncate text-[14px] font-medium leading-tight text-[#151311] dark:text-[#f4efe8]">
              {item.product.name}
            </p>
          </div>
          <p className="font-body mt-0.5 truncate text-[12px] leading-tight text-[#6f6962] dark:text-[#a89f95]">
            {item.product.category}
          </p>
          <p className="font-label mt-1 text-[11px] font-medium leading-none text-[#151311] dark:text-[#f4efe8]">
            Bespoke
          </p>
        </div>

        <span
          aria-hidden="true"
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
            isActive
              ? "bg-[var(--color-brand-terracotta)] text-white"
              : "bg-[#f4f2ef] dark:bg-[#2d2823] text-[#6f6962] dark:text-[#a89f95] group-hover:bg-[#151311] dark:group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white"
          }`}
        >
          <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Link>
    </motion.div>
  );
}
