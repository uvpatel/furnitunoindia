"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ProductItem } from "@/types/furnituno";
import { IMAGE_SIZES } from "@/lib/assets/images";
import { DURATION, EASE_OUT, SPRING_TACTILE } from "@/components/animations/motion-tokens";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { useStore } from "./store-provider";
import { HeartIcon } from "./icons";

export function ProductCard({
  product,
  compact = false,
}: {
  product: ProductItem;
  compact?: boolean;
}) {
  const { isWishlisted, toggleWishlist, addToBag } = useStore();
  const reduceMotion = useReducedMotion();
  const [addedFlash, setAddedFlash] = useState(false);
  const [hoverIntent, setHoverIntent] = useState(false);
  const saved = isWishlisted(product.slug);

  const handleQuickAdd = () => {
    addToBag(product);
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 1200);
  };

  const studioFitClass =
    product.studioFit === "cover"
      ? "object-cover object-center"
      : "object-contain object-center p-5 sm:p-6";
  const hoverFitClass =
    product.hoverFit === "cover"
      ? "object-cover object-center"
      : "object-contain object-center p-5 sm:p-6";
  const hasDistinctHover = Boolean(product.hoverImage && product.hoverImage !== product.studioImage);

  return (
    <div
      className="group flex h-full flex-col"
      onMouseEnter={() => {
        if (hasDistinctHover && !hoverIntent) setHoverIntent(true);
      }}
      onFocusCapture={() => {
        if (hasDistinctHover && !hoverIntent) setHoverIntent(true);
      }}
    >
      <div
        className={`relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-[16px] transition-shadow duration-300 group-hover:shadow-[0_12px_28px_rgba(21,19,17,0.06)] dark:group-hover:shadow-[0_12px_28px_rgba(0,0,0,0.4)] ${
          product.studioFit === "cover"
            ? "bg-[#f4f2ef] dark:bg-[#24201c]"
            : "bg-[#f4f2ef] dark:bg-[#e8e2da]"
        }`}
      >
        <Link
          href={`/products/${product.slug}`}
          className="relative flex h-full w-full items-center justify-center"
          aria-label={product.name}
        >
          <OptimizedImage
            src={product.studioImage}
            alt={product.name}
            fill
            preset="product"
            sizes={IMAGE_SIZES.cardGrid4}
            className={`${studioFitClass} mix-blend-multiply transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.04] ${
              hasDistinctHover ? "group-hover:opacity-0" : ""
            }`}
          />
          {hasDistinctHover && hoverIntent && (
            <OptimizedImage
              src={product.hoverImage}
              alt={`${product.name} alternate view`}
              fill
              preset="product"
              loading="eager"
              sizes={IMAGE_SIZES.cardGrid4}
              className={`${hoverFitClass} mix-blend-multiply opacity-0 transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.04] group-hover:opacity-100`}
            />
          )}
        </Link>

        {/* Top-left badge */}
        {product.badge &&
          product.badge !== "Bespoke" &&
          product.badge !== "Signature" && (
          <motion.span
            initial={reduceMotion ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.ui, ease: EASE_OUT }}
            className="font-label pointer-events-none absolute top-3 left-3 rounded-full bg-[var(--color-brand-terracotta)] px-3 py-1 text-[12px] font-medium text-white shadow-[0_2px_6px_rgba(21,19,17,0.08)]"
          >
            {product.badge}
          </motion.span>
        )}

        {/* Top-right heart */}
        <motion.button
          type="button"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          onClick={() => toggleWishlist(product.slug)}
          whileTap={reduceMotion ? undefined : { scale: 0.88 }}
          className={`absolute top-3 right-3 w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-white/95 dark:bg-[#1d1a17]/92 flex items-center justify-center shadow-[0_2px_8px_rgba(21,19,17,0.08)] transition-[color,transform,box-shadow] duration-200 hover:scale-105 cursor-pointer ${
            saved
              ? "text-[var(--color-brand-terracotta)] ring-1 ring-[var(--color-brand-terracotta)]/25"
              : "text-[#151311] dark:text-[#f4efe8] hover:text-[var(--color-brand-sage)]"
          }`}
        >
          <motion.span
            key={saved ? "saved" : "unsaved"}
            initial={reduceMotion ? false : { scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={SPRING_TACTILE}
            className="inline-flex items-center justify-center"
          >
            <HeartIcon filled={saved} className="w-4 h-4" />
          </motion.span>
        </motion.button>

        {/* Bottom hover "Add to bag" pill */}
        {!compact && (
          <button
            type="button"
            onClick={handleQuickAdd}
            className="brand-button absolute bottom-3 left-1/2 -translate-x-1/2 max-sm:translate-y-0 max-sm:opacity-100 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 transition-[transform,opacity,background-color] duration-200 rounded-full px-4 py-2 text-[13px] font-medium whitespace-nowrap shadow-md cursor-pointer"
          >
            {addedFlash ? "Added ✓" : "Add to bag"}
          </button>
        )}
      </div>

      {/* Text meta below */}
      <Link href={`/products/${product.slug}`} className="mt-3 flex flex-1 flex-col justify-between gap-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-heading text-[15px] font-medium text-[#151311] dark:text-[#f4efe8] leading-snug line-clamp-2 brand-link-group">
            {product.name}
          </h3>
        </div>
        <p className="font-label mt-auto text-[13px] text-[#6f6962] dark:text-[#a89f95] brand-link-group">{product.category}</p>
      </Link>
    </div>
  );
}
