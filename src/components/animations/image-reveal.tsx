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
 * Editorial image container with subtle entrance scale, placeholder loading fade,
 * and graceful fallback on load failure without delaying rendering.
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
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const initialProps = reduceMotion
    ? { opacity: 0.9 }
    : { opacity: 0, scale: 1.035 };

  const targetProps = reduceMotion
    ? { opacity: 1 }
    : { opacity: 1, scale: 1 };

  return (
    <motion.div
      initial={initialProps}
      {...(immediate
        ? { animate: targetProps }
        : { whileInView: targetProps, viewport: VIEWPORT_ONCE })}
      transition={{
        duration: reduceMotion ? 0.2 : 0.65,
        ease: EASE_OUT,
      }}
      className={cn("relative overflow-hidden bg-[#f4f2ef]", containerClassName)}
    >
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="brand-skeleton pointer-events-none absolute inset-0"
        />
      )}
      {failed ? (
        <div className="flex h-full w-full items-center justify-center bg-[#f4f2ef] text-[13px] text-[#6f6962]">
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
          loading={immediate ? "eager" : "lazy"}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "object-cover transition-opacity duration-300",
            loaded ? "opacity-100" : "opacity-0",
            className
          )}
        />
      )}
    </motion.div>
  );
}
