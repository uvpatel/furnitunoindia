import type { FurnitureCategory } from "@/lib/category-data";
import { IMAGE_QUALITY, preloadOptimizedImage } from "./images";

export type CategoryImageAsset = {
  slug: string;
  src: string;
  alt: string;
  aspectRatio: "4/3";
};

/**
 * Intent-based preloader for mega-menu category previews.
 * Preloads the Next.js optimized AVIF/WebP variant (~828w, q=80) instead of raw files.
 */
export function preloadCategoryPreviewImage(
  category: Pick<FurnitureCategory, "image">
): void {
  preloadOptimizedImage(category.image, {
    width: 828,
    quality: IMAGE_QUALITY.product,
  });
}
