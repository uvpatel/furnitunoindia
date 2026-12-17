import { getImageProps } from "next/image";

export type ImageQualityPreset =
  | "hero"
  | "editorial"
  | "product"
  | "thumbnail"
  | "micro";

export const IMAGE_QUALITY: Record<ImageQualityPreset, number> = {
  hero: 85,
  editorial: 80,
  product: 80,
  thumbnail: 70,
  micro: 65,
};

export const IMAGE_SIZES = {
  hero: "100vw",
  fullContainer: "(max-width: 768px) calc(100vw - 40px), (max-width: 1200px) calc(100vw - 80px), 1280px",
  halfSplit: "(max-width: 1023px) calc(100vw - 40px), 50vw",
  cardGrid3: "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 50vw, 33vw",
  cardGrid4: "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 50vw, 25vw",
  carouselCard: "(max-width: 639px) 78vw, (max-width: 1023px) 46vw, 25vw",
  megaMenuPreview: "(min-width: 1280px) 360px, (min-width: 1024px) 288px, 92vw",
  thumbnail: "96px",
  micro: "56px",
} as const;

export interface AssetImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  aspectRatio?: string;
  preset?: ImageQualityPreset;
}

const preloadedOptimizedUrls = new Set<string>();

/**
 * Resolves the Next.js Image Optimization API URL for a given asset and width
 * without requesting raw unoptimized files from /public.
 */
export function getOptimizedImageUrl(
  src: string,
  width: number,
  quality: number = IMAGE_QUALITY.product
): string {
  const { props } = getImageProps({
    src,
    alt: "",
    width,
    height: Math.max(1, Math.round(width * 0.75)),
    quality,
  });

  return props.src;
}

/**
 * Preloads an optimized image variant once per session using browser image cache.
 * Safe to invoke repeatedly on hover/focus intent.
 */
export function preloadOptimizedImage(
  src: string,
  options: { width?: number; quality?: number } = {}
): void {
  if (typeof window === "undefined" || !src) return;

  const { width = 828, quality = IMAGE_QUALITY.product } = options;
  const optimizedUrl = getOptimizedImageUrl(src, width, quality);

  if (preloadedOptimizedUrls.has(optimizedUrl)) return;
  preloadedOptimizedUrls.add(optimizedUrl);

  const img = new window.Image();
  img.decoding = "async";
  img.src = optimizedUrl;
}

export function isOptimizedImageCached(
  src: string,
  width = 828,
  quality = IMAGE_QUALITY.product
): boolean {
  const optimizedUrl = getOptimizedImageUrl(src, width, quality);
  return preloadedOptimizedUrls.has(optimizedUrl);
}
