"use client";

import React, { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { IMAGE_QUALITY, type ImageQualityPreset } from "@/lib/assets/images";
import { cn } from "@/lib/utils";
import { ImagePlaceholder } from "./image-placeholder";

export interface OptimizedImageProps
  extends Omit<ImageProps, "quality" | "priority"> {
  preset?: ImageQualityPreset;
  quality?: number;
  isLcp?: boolean;
  showPlaceholder?: boolean;
  shimmerPlaceholder?: boolean;
  fallbackText?: string;
  wrapperClassName?: string;
}

/**
 * Standardized Next.js Image wrapper with quality presets, non-deprecated LCP
 * preload/fetchPriority handling, and optional lightweight loading/error fallback.
 */
export function OptimizedImage({
  preset = "product",
  quality,
  isLcp = false,
  preload,
  loading,
  fetchPriority,
  showPlaceholder = false,
  shimmerPlaceholder = false,
  fallbackText = "Image unavailable",
  wrapperClassName,
  className,
  alt,
  onLoad,
  onError,
  ...rest
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const resolvedQuality = quality ?? IMAGE_QUALITY[preset];
  const resolvedPreload = preload ?? (isLcp ? true : undefined);
  const resolvedLoading = resolvedPreload ? undefined : (loading ?? "lazy");
  const resolvedFetchPriority =
    fetchPriority ?? (isLcp ? "high" : undefined);

  if (!showPlaceholder) {
    return (
      <Image
        alt={alt}
        quality={resolvedQuality}
        preload={resolvedPreload}
        loading={resolvedLoading}
        fetchPriority={resolvedFetchPriority}
        onLoad={onLoad}
        onError={onError}
        className={className}
        {...rest}
      />
    );
  }

  return (
    <span
      className={cn(
        "relative block h-full w-full overflow-hidden",
        wrapperClassName
      )}
    >
      {!loaded && !failed && (
        <ImagePlaceholder shimmer={shimmerPlaceholder} />
      )}

      {failed ? (
        <span className="flex h-full w-full items-center justify-center bg-[#f4f2ef] text-[13px] text-[#6f6962]">
          {fallbackText}
        </span>
      ) : (
        <Image
          alt={alt}
          quality={resolvedQuality}
          preload={resolvedPreload}
          loading={resolvedLoading}
          fetchPriority={resolvedFetchPriority}
          onLoad={(event) => {
            setLoaded(true);
            onLoad?.(event);
          }}
          onError={(event) => {
            setFailed(true);
            onError?.(event);
          }}
          className={cn(
            "transition-opacity duration-300 motion-reduce:transition-none",
            loaded ? "opacity-100" : "opacity-0",
            className
          )}
          {...rest}
        />
      )}
    </span>
  );
}
