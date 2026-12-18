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
  thumbnail: 75,
  micro: 70,
};

export const IMAGE_SIZES = {
  hero: "100vw",
  fullContainer:
    "(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) calc(100vw - 80px), 1280px",
  halfSplit:
    "(max-width: 1023px) calc(100vw - 40px), (max-width: 1439px) calc(50vw - 96px), 624px",
  cardGrid3:
    "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 56px), (max-width: 1439px) calc(33.33vw - 75px), 405px",
  cardGrid4:
    "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 56px), (max-width: 1439px) calc(25vw - 60px), 305px",
  carouselCard: "(max-width: 639px) 78vw, (max-width: 1023px) 46vw, 305px",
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

/**
 * Preloads the exact responsive srcSet candidate matching an <Image> component's
 * sizes and quality so subsequent slideshow navigation hits browser/CDN cache
 * without triggering a duplicate width request.
 */
export function preloadResponsiveImage(options: {
  src: string;
  width: number;
  height: number;
  sizes: string;
  quality?: number;
}): void {
  if (typeof window === "undefined" || !options.src) return;

  const quality = options.quality ?? IMAGE_QUALITY.hero;
  const key = `${options.src}|${options.sizes}|${quality}`;
  if (preloadedOptimizedUrls.has(key)) return;
  preloadedOptimizedUrls.add(key);

  const { props } = getImageProps({
    src: options.src,
    alt: "",
    width: options.width,
    height: options.height,
    sizes: options.sizes,
    quality,
  });

  const img = new window.Image();
  img.decoding = "async";
  if (props.sizes) img.sizes = props.sizes;
  if (props.srcSet) img.srcset = props.srcSet;
  img.src = props.src;
}

export function isOptimizedImageCached(
  src: string,
  width = 828,
  quality = IMAGE_QUALITY.product
): boolean {
  const optimizedUrl = getOptimizedImageUrl(src, width, quality);
  return preloadedOptimizedUrls.has(optimizedUrl);
}
