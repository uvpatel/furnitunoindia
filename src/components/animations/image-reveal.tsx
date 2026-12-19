"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { IMAGE_QUALITY, IMAGE_SIZES } from "@/lib/assets/images";
import { cn } from "@/lib/utils";
import { EASE_OUT, VIEWPORT_ONCE } from "./motion-tokens";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  sizes?: string;
  immediate?: boolean;
}

/**
 * Editorial image container with subtle entrance scale, static warm-stone placeholder,
 * and graceful fallback on load failure without delaying visibility.
 */
export function ImageReveal({
  src,
  alt,
  className,
  containerClassName,
  sizes = IMAGE_SIZES.fullContainer,
  immediate = false,
}: ImageRevealProps) {
  const reduceMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  const imageEl = failed ? (
    <div className="flex h-full w-full items-center justify-center bg-[#f4f2ef] dark:bg-[#24201c] text-[13px] text-[#6f6962] dark:text-[#a89f95]">
      Image unavailable
    </div>
  ) : (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={IMAGE_QUALITY.editorial}
      preload={immediate}
      fetchPriority={immediate ? "high" : undefined}
      loading={immediate ? undefined : "lazy"}
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
    />
  );

  if (immediate) {
    return (
      <div className={cn("relative overflow-hidden bg-[#f4f2ef] dark:bg-[#24201c]", containerClassName)}>
        {imageEl}
      </div>
    );
  }

  const initialProps = reduceMotion
    ? { opacity: 0.9 }
    : { opacity: 0, scale: 1.025 };

  const targetProps = reduceMotion
    ? { opacity: 1 }
    : { opacity: 1, scale: 1 };

  return (
    <motion.div
      initial={initialProps}
      whileInView={targetProps}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: reduceMotion ? 0.2 : 0.55,
        ease: EASE_OUT,
      }}
      className={cn("relative overflow-hidden bg-[#f4f2ef] dark:bg-[#24201c]", containerClassName)}
    >
      {imageEl}
    </motion.div>
  );
}
