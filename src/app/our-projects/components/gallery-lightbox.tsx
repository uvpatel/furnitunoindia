"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CloseIcon,
} from "@/components/sites/furnituno/icons";
import { preloadOptimizedImage } from "@/lib/assets/images";
import type { ProjectImageAsset } from "@/lib/projects/types";
import { cn } from "@/lib/utils";

const FOLIO_EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface GalleryLightboxProps {
  projectTitle: string;
  images: ProjectImageAsset[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function GalleryLightbox({
  projectTitle,
  images,
  activeIndex,
  onChangeIndex,
  onClose,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbStripRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const titleId = useId();
  const reduceMotion = useReducedMotion();
  const [direction, setDirection] = useState<1 | -1>(1);

  const isOpen = activeIndex !== null && images.length > 0;
  const safeIndex =
    activeIndex === null
      ? 0
      : Math.max(0, Math.min(activeIndex, images.length - 1));
  const currentImage = images[safeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Keyboard navigation while open
  useEffect(() => {
    if (!isOpen || images.length <= 1) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setDirection(1);
        onChangeIndex((safeIndex + 1) % images.length);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setDirection(-1);
        onChangeIndex((safeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, images.length, safeIndex, onChangeIndex]);

  // Scroll active thumbnail into center view & warm adjacent slides
  useEffect(() => {
    if (!isOpen) return;
    const btn = thumbRefs.current[safeIndex];
    if (btn) {
      btn.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });
    }
    if (images.length > 1) {
      const nextImg = images[(safeIndex + 1) % images.length];
      const prevImg = images[(safeIndex - 1 + images.length) % images.length];
      preloadOptimizedImage(nextImg.src, { width: 1200, quality: 85 });
      preloadOptimizedImage(prevImg.src, { width: 1200, quality: 85 });
    }
  }, [isOpen, safeIndex, images, reduceMotion]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        onClose();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  const handleNativeCancel = (e: React.SyntheticEvent<HTMLDialogElement>) => {
    e.preventDefault();
    onClose();
  };

  const handleNativeClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    onClose();
  };

  const goPrev = () => {
    if (images.length <= 1) return;
    setDirection(-1);
    onChangeIndex((safeIndex - 1 + images.length) % images.length);
  };

  const goNext = () => {
    if (images.length <= 1) return;
    setDirection(1);
    onChangeIndex((safeIndex + 1) % images.length);
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const formattedCurrent = String(safeIndex + 1).padStart(2, "0");
  const formattedTotal = String(images.length).padStart(2, "0");

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      onCancel={handleNativeCancel}
      onClose={handleNativeClose}
      className="lightbox-dialog fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none overflow-hidden border-0 bg-[#110f0d]/95 p-0 text-white shadow-none backdrop-blur-md open:flex open:flex-col"
    >
      {isOpen && currentImage && (
        <div className="flex h-full min-h-0 w-full flex-1 flex-col justify-between select-none">
          {/* Top Bar */}
          <div className="relative z-20 flex items-center justify-between gap-4 px-4 py-3.5 sm:px-8 sm:py-5">
            <div className="min-w-0">
              <p
                id={titleId}
                className="font-heading truncate text-[16px] sm:text-[18px] font-normal text-white"
              >
                {projectTitle}
              </p>
              <p className="font-label text-[12px] text-white/65 tabular-nums">
                Plate {formattedCurrent} / {formattedTotal}
              </p>
            </div>

            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Close gallery lightbox"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-200 hover:bg-white hover:text-[#151311] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Main Image Stage (click background to close, swipe on touch) */}
          <div
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                onClose();
              }
            }}
            className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 py-2 sm:px-20"
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 z-20 hidden sm:inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-[#151311]/70 text-white backdrop-blur-sm transition-all duration-200 hover:border-white/40 hover:bg-white hover:text-[#151311] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ArrowLeftIcon className="h-4 w-4" />
              </button>
            )}

            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={currentImage.src}
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * 24, scale: 0.985 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: direction * -16,
                        transition: { duration: 0.12, ease: FOLIO_EASE_OUT },
                      }
                }
                transition={{
                  duration: reduceMotion ? 0.12 : 0.22,
                  ease: FOLIO_EASE_OUT,
                }}
                className="relative flex h-full w-full flex-col items-center justify-center"
              >
                <div className="relative flex h-full w-full items-center justify-center">
                  <Image
                    src={currentImage.src}
                    alt={currentImage.alt}
                    width={currentImage.width}
                    height={currentImage.height}
                    quality={85}
                    loading="eager"
                    fetchPriority="high"
                    sizes="95vw"
                    placeholder="blur"
                    blurDataURL={currentImage.blurDataURL}
                    className="max-h-[calc(100dvh-200px)] w-auto max-w-full rounded-[12px] object-contain shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
                  />
                </div>

                {currentImage.caption && (
                  <figcaption className="mt-3 shrink-0 text-center font-body text-[13px] text-white/75">
                    {currentImage.caption}
                  </figcaption>
                )}
              </motion.figure>
            </AnimatePresence>

            {images.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 z-20 hidden sm:inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-[#151311]/70 text-white backdrop-blur-sm transition-all duration-200 hover:border-white/40 hover:bg-white hover:text-[#151311] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Bottom Controls + Thumbnail Strip */}
          <div className="relative z-20 flex flex-col items-center gap-3 px-4 pb-4 pt-2 sm:px-8 sm:pb-6">
            {/* Mobile Prev / Next controls */}
            {images.length > 1 && (
              <div className="flex items-center gap-4 sm:hidden">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white"
                >
                  <ArrowLeftIcon className="h-3.5 w-3.5" />
                </button>
                <span className="font-label text-[12px] text-white/75 tabular-nums">
                  {formattedCurrent} / {formattedTotal}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white"
                >
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Thumbnail Navigation Strip */}
            {images.length > 1 && (
              <div
                ref={thumbStripRef}
                role="region"
                aria-label="Gallery thumbnails"
                className="bp-scrollbar-none flex max-w-full items-center gap-2 overflow-x-auto px-2 py-1"
              >
                {images.map((img, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={`${img.src}-${idx}`}
                      ref={(el) => {
                        thumbRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => {
                        setDirection(idx >= safeIndex ? 1 : -1);
                        onChangeIndex(idx);
                      }}
                      aria-label={`View image ${idx + 1} of ${images.length}`}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative h-12 w-12 sm:h-14 sm:w-14 shrink-0 cursor-pointer overflow-hidden rounded-[8px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                        isActive
                          ? "ring-2 ring-[var(--color-brand-terracotta)] opacity-100 scale-105"
                          : "opacity-45 hover:opacity-80"
                      )}
                    >
                      <Image
                        src={img.src}
                        alt=""
                        fill
                        sizes="64px"
                        quality={65}
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
