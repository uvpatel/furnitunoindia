"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CloseIcon,
} from "@/components/sites/furnituno/icons";
import { IMAGE_QUALITY, preloadResponsiveImage } from "@/lib/assets/images";
import type { ProjectImageAsset } from "@/lib/projects/types";
import { cn } from "@/lib/utils";

const FOLIO_EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface LightboxThumbProps {
  img: ProjectImageAsset;
  index: number;
  total: number;
  isActive: boolean;
  isNearActive: boolean;
  stripRef: React.RefObject<HTMLDivElement | null>;
  buttonRef: (el: HTMLButtonElement | null) => void;
  onSelect: () => void;
}

function LightboxThumb({
  img,
  index,
  total,
  isActive,
  isNearActive,
  stripRef,
  buttonRef,
  onSelect,
}: LightboxThumbProps) {
  const [inView, setInView] = useState(false);
  const localRef = useRef<HTMLButtonElement | null>(null);
  const visible = isNearActive || inView;

  useEffect(() => {
    if (visible) return;
    const el = localRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { root: stripRef.current, rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible, stripRef]);

  return (
    <button
      ref={(el) => {
        localRef.current = el;
        buttonRef(el);
      }}
      type="button"
      onClick={onSelect}
      aria-label={`View image ${index + 1} of ${total}`}
      aria-current={isActive ? "true" : undefined}
      className={cn(
        "relative h-12 w-12 sm:h-14 sm:w-14 shrink-0 cursor-pointer overflow-hidden rounded-[8px] bg-[#1a1714] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
        isActive
          ? "ring-2 ring-[var(--color-brand-terracotta)] opacity-100 scale-105"
          : "opacity-45 hover:opacity-80"
      )}
    >
      {visible && (
        <Image
          src={img.thumbnailSrc}
          alt=""
          fill
          loading="lazy"
          sizes="56px"
          quality={IMAGE_QUALITY.micro}
          className="object-cover"
        />
      )}
    </button>
  );
}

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
  const imageBoxRef = useRef<HTMLDivElement>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const swipedRef = useRef(false);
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

  // Scroll active thumbnail into center view & preload only the next slide at matching viewport width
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
    if (images.length <= 1) return;

    const nextImg = images[(safeIndex + 1) % images.length];
    const timer = window.setTimeout(() => {
      preloadResponsiveImage({
        src: nextImg.src,
        width: nextImg.width,
        height: nextImg.height,
        sizes: "100vw",
        quality: IMAGE_QUALITY.hero,
      });
    }, 150);

    return () => window.clearTimeout(timer);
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
    swipedRef.current = false;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      swipedRef.current = true;
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (swipedRef.current) {
      swipedRef.current = false;
      return;
    }

    const box = imageBoxRef.current?.getBoundingClientRect();
    if (!box || !currentImage?.width || !currentImage?.height) {
      if (e.target === e.currentTarget) {
        onClose();
      }
      return;
    }

    const imgAspect = currentImage.width / currentImage.height;
    const boxAspect = box.width / box.height;
    const renderedWidth =
      imgAspect > boxAspect ? box.width : box.height * imgAspect;
    const renderedHeight =
      imgAspect > boxAspect ? box.width / imgAspect : box.height;
    const renderedLeft = box.left + (box.width - renderedWidth) / 2;
    const renderedTop = box.top + (box.height - renderedHeight) / 2;

    const insidePhoto =
      e.clientX >= renderedLeft &&
      e.clientX <= renderedLeft + renderedWidth &&
      e.clientY >= renderedTop &&
      e.clientY <= renderedTop + renderedHeight;

    if (!insidePhoto) {
      onClose();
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
      className="lightbox-dialog fixed inset-0 z-50 m-0 h-dvh w-screen max-h-none max-w-none overflow-hidden border-0 bg-[#110f0d]/95 p-0 text-white shadow-none backdrop-blur-md open:flex open:flex-col"
    >
      {isOpen && currentImage && (
        <div className="relative h-full min-h-0 min-w-0 w-full flex-1 overflow-hidden select-none">
          {/* Full-Viewport Main Image Stage (click background to close, swipe on touch) */}
          <div
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            onClick={handleStageClick}
            className="absolute inset-0 z-0 flex h-full min-h-0 min-w-0 w-full items-center justify-center overflow-hidden p-2 sm:p-4"
            style={{
              paddingTop: "max(0.5rem, env(safe-area-inset-top))",
              paddingRight: "max(0.5rem, env(safe-area-inset-right))",
              paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))",
              paddingLeft: "max(0.5rem, env(safe-area-inset-left))",
            }}
          >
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
                className="relative flex h-full min-h-0 min-w-0 w-full items-center justify-center"
              >
                <div
                  ref={imageBoxRef}
                  className="relative h-full min-h-0 min-w-0 w-full"
                >
                  <Image
                    src={currentImage.src}
                    alt={currentImage.alt}
                    fill
                    quality={IMAGE_QUALITY.hero}
                    loading="eager"
                    fetchPriority="high"
                    sizes="100vw"
                    className="gallery-image"
                  />
                </div>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Top Bar Overlay */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 bg-gradient-to-b from-[#110f0d]/80 via-[#110f0d]/35 to-transparent px-4 pb-6 pt-2.5 sm:px-7 sm:pb-8 sm:pt-3.5"
            style={{
              paddingTop: "max(0.625rem, env(safe-area-inset-top))",
              paddingLeft: "max(1rem, env(safe-area-inset-left))",
              paddingRight: "max(1rem, env(safe-area-inset-right))",
            }}
          >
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
              className="pointer-events-auto inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-200 hover:bg-white hover:text-[#151311] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Vertically Centered Prev / Next Controls (Desktop) */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 hidden sm:inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-[#151311]/70 text-white backdrop-blur-sm transition-all duration-200 hover:border-white/40 hover:bg-white hover:text-[#151311] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ArrowLeftIcon className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 hidden sm:inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-[#151311]/70 text-white backdrop-blur-sm transition-all duration-200 hover:border-white/40 hover:bg-white hover:text-[#151311] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </>
          )}

          {/* Bottom Controls + Thumbnail Strip Overlay */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-2.5 bg-gradient-to-t from-[#110f0d]/85 via-[#110f0d]/45 to-transparent px-4 pb-3 pt-6 sm:px-7 sm:pb-4 sm:pt-8"
            style={{
              paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
              paddingLeft: "max(1rem, env(safe-area-inset-left))",
              paddingRight: "max(1rem, env(safe-area-inset-right))",
            }}
          >
            {currentImage.caption && (
              <p className="text-center font-body text-[13px] text-white/80">
                {currentImage.caption}
              </p>
            )}

            {/* Mobile Prev / Next controls */}
            {images.length > 1 && (
              <div className="pointer-events-auto flex items-center gap-4 sm:hidden">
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
                className="pointer-events-auto bp-scrollbar-none flex max-w-full items-center gap-2 overflow-x-auto px-2 py-1"
              >
                {images.map((img, idx) => {
                  const isActive = idx === safeIndex;
                  const isNearActive = Math.abs(idx - safeIndex) <= 4;
                  return (
                    <LightboxThumb
                      key={`${img.src}-${idx}`}
                      img={img}
                      index={idx}
                      total={images.length}
                      isActive={isActive}
                      isNearActive={isNearActive}
                      stripRef={thumbStripRef}
                      buttonRef={(el) => {
                        thumbRefs.current[idx] = el;
                      }}
                      onSelect={() => {
                        setDirection(idx >= safeIndex ? 1 : -1);
                        onChangeIndex(idx);
                      }}
                    />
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
