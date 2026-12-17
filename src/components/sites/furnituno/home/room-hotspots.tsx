
"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  HERO_ASSETS,
  PRODUCTS,
  ROOM_HOTSPOTS,
} from "@/lib/furnituno-data";
import { IMAGE_SIZES } from "@/lib/assets/images";
import { OptimizedImage } from "@/components/ui/optimized-image";

import {
  DURATION,
  EASE_OUT,
} from "@/components/animations/motion-tokens";

import { ArrowUpRightIcon } from "../icons";

type Side = "left" | "right" | "top" | "bottom";

/* ------------------------------------------
   HOTSPOT CARD POSITIONING
------------------------------------------ */

function getCardSide(
  x: number,
  y: number,
  preferred?: string
): Side {
  if (preferred === "left") return "left";
  if (preferred === "right") return "right";
  if (preferred === "top") return "top";
  if (preferred === "bottom") return "bottom";

  if (x > 66) return "left";
  if (x < 34) return "right";

  return y > 60 ? "top" : "bottom";
}

const SIDE_CLASS: Record<Side, string> = {
  left: "right-10 top-1/2 -translate-y-1/2",
  right: "left-10 top-1/2 -translate-y-1/2",
  bottom: "left-1/2 top-10 -translate-x-1/2",
  top: "bottom-10 left-1/2 -translate-x-1/2",
};

const SIDE_OFFSET: Record<
  Side,
  { x: number; y: number }
> = {
  left: { x: 8, y: 0 },
  right: { x: -8, y: 0 },
  bottom: { x: 0, y: -6 },
  top: { x: 0, y: 6 },
};

/* ------------------------------------------
   CHEVRON ICON
------------------------------------------ */

function ChevronIcon({
  dir,
}: {
  dir: "left" | "right";
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`h-3.5 w-3.5 ${
        dir === "left" ? "" : "rotate-180"
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 3 5 8l5 5" />
    </svg>
  );
}

/* ------------------------------------------
   ROOM HOTSPOTS SECTION
------------------------------------------ */

export function RoomHotspotsSection() {
  const reduceMotion = useReducedMotion();

  /* Match hotspot products with PRODUCTS */

  const hotspotProducts = useMemo(
    () =>
      ROOM_HOTSPOTS.map((hotspot) => ({
        hotspot,
        product:
          PRODUCTS.find(
            (product) =>
              product.slug === hotspot.productSlug
          ) ?? PRODUCTS[0],
      })),
    []
  );

  const total = hotspotProducts.length;

  /* Initial selected product */

  const [activeId, setActiveId] = useState<string>(
    ROOM_HOTSPOTS[0]?.id ?? ""
  );

  const activeIndex = Math.max(
    0,
    hotspotProducts.findIndex(
      (item) => item.hotspot.id === activeId
    )
  );

  const active = hotspotProducts[activeIndex];

  const rowRef = useRef<HTMLDivElement>(null);

  const itemRefs = useRef<
    Record<string, HTMLAnchorElement | null>
  >({});

  const shouldScrollRef = useRef(false);

  /* ------------------------------------------
     SELECT PRODUCT
  ------------------------------------------ */

  const select = useCallback(
    (id: string, scrollStrip = true) => {
      shouldScrollRef.current = scrollStrip;
      setActiveId(id);
    },
    []
  );

  /* ------------------------------------------
     NEXT / PREVIOUS PRODUCT
  ------------------------------------------ */

  const step = (direction: 1 | -1) => {
    if (!total) return;

    const nextIndex =
      (activeIndex + direction + total) % total;

    const next = hotspotProducts[nextIndex];

    select(next.hotspot.id);
  };

  /* ------------------------------------------
     SCROLL SELECTED PRODUCT INTO VIEW
  ------------------------------------------ */

  useEffect(() => {
    if (!shouldScrollRef.current) return;

    const row = rowRef.current;
    const element = itemRefs.current[activeId];

    if (!row || !element) return;

    row.scrollTo({
      left:
        element.offsetLeft -
        (row.clientWidth - element.clientWidth) / 2,

      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [activeId, reduceMotion]);

  const fade = {
    duration: reduceMotion ? 0 : DURATION.fast,
    ease: EASE_OUT,
  };

  if (!active || !total) return null;

  /* ------------------------------------------
     RENDER
  ------------------------------------------ */

  return (
    <section
      aria-labelledby="room-hotspots-title"
      className="bp-container py-12 md:py-20"
    >
      {/* --------------------------------------
          SECTION HEADER
      -------------------------------------- */}

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow font-label mb-1.5 text-[13px] text-[#6f6962]">
            Featured project
          </p>

          <h2
            id="room-hotspots-title"
            className="font-heading text-[30px] font-normal tracking-[-0.02em] text-[#151311] md:text-[36px]"
          >
            A Living Space, Thoughtfully Curated
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#6f6962]">
            Discover the furniture pieces that bring
            this living space together.
          </p>
        </div>

        <Link
          href="/collections"
          className="brand-button group inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full px-6 text-[14px] font-medium sm:self-auto"
        >
          <span>Discover More</span>

          <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* --------------------------------------
          INTERACTIVE ROOM IMAGE
      -------------------------------------- */}

      <div
        role="group"
        aria-label="Interactive living room. Select a hotspot to explore furniture."
        className="relative h-[360px] overflow-hidden rounded-[20px] bg-[#f4f2ef] sm:h-[520px] lg:h-[680px]"
      >
        <OptimizedImage
          src={HERO_ASSETS.livingScene}
          alt="Warm contemporary living room featuring curated furniture"
          fill
          preset="editorial"
          sizes={IMAGE_SIZES.fullContainer}
          draggable={false}
          className="select-none object-cover object-center"
        />

        {/* ------------------------------------
            PRODUCT HOTSPOTS
        ------------------------------------ */}

        {hotspotProducts.map(
          ({ hotspot, product }) => {
            const isActive =
              activeId === hotspot.id;

            const side = getCardSide(
              hotspot.xPct,
              hotspot.yPct,
              hotspot.cardPosition
            );

            const offset = SIDE_OFFSET[side];

            return (
              <div
                key={hotspot.id}
                style={{
                  left: `${hotspot.xPct}%`,
                  top: `${hotspot.yPct}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                  isActive ? "z-30" : "z-10"
                }`}
              >
                {/* HOTSPOT BUTTON */}

                <button
                  type="button"
                  aria-label={`Inspect ${hotspot.title}`}
                  aria-pressed={isActive}
                  onClick={() => select(hotspot.id)}
                  onMouseEnter={() =>
                    select(hotspot.id)
                  }
                  onFocus={() =>
                    select(hotspot.id)
                  }
                  className={`group relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/95 shadow-[0_4px_16px_rgba(21,19,17,0.22)] outline-none transition-transform before:absolute before:-inset-2 before:content-[''] focus-visible:ring-4 focus-visible:ring-[var(--color-brand-terracotta)]/50 ${
                    isActive
                      ? "scale-110 ring-4 ring-[var(--color-brand-terracotta)]/35"
                      : "hover:scale-110"
                  }`}
                >
                  {/* PULSE ANIMATION */}

                  {isActive && !reduceMotion && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[var(--color-brand-terracotta)]/30"
                      initial={{
                        scale: 1,
                        opacity: 0.6,
                      }}
                      animate={{
                        scale: 2.1,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 1.8,
                        ease: "easeOut",
                        repeat: Infinity,
                        repeatDelay: 0.4,
                      }}
                    />
                  )}

                  {/* HOTSPOT DOT */}

                  <span
                    className={`relative h-2.5 w-2.5 rounded-full transition-colors duration-200 ${
                      isActive
                        ? "bg-[var(--color-brand-terracotta)]"
                        : "bg-[#151311] group-hover:bg-[var(--color-brand-sage)]"
                    }`}
                  />
                </button>

                {/* --------------------------------
                    DESKTOP PRODUCT POPUP
                -------------------------------- */}

                <div
                  className={`absolute z-20 hidden sm:block ${SIDE_CLASS[side]}`}
                >
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={
                          reduceMotion
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                scale: 0.96,
                                x: offset.x,
                                y: offset.y,
                              }
                        }
                        animate={
                          reduceMotion
                            ? { opacity: 1 }
                            : {
                                opacity: 1,
                                scale: 1,
                                x: 0,
                                y: 0,
                              }
                        }
                        exit={
                          reduceMotion
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                scale: 0.97,
                              }
                        }
                        transition={fade}
                      >
                        <Link
                          href={`/products/${product.slug}`}
                          className="group/card flex w-[236px] items-center gap-3 rounded-[14px] bg-white p-2.5 shadow-[0_14px_40px_rgba(21,19,17,0.2)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
                        >
                          {/* PRODUCT IMAGE */}

                          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[#f4f2ef]">
                            <OptimizedImage
                              src={product.studioImage}
                              alt={product.name}
                              fill
                              preset="micro"
                              sizes="48px"
                              className="object-contain p-1"
                            />
                          </div>

                          {/* PRODUCT DETAILS */}

                          <div className="min-w-0 flex-1">
                            <p className="font-heading brand-link-group truncate text-[13px] font-medium text-[#151311]">
                              {product.name}
                            </p>

                            <p className="font-label text-[12px] text-[#6f6962]">
                              {product.category}
                            </p>

                            <p className="font-label brand-link-group inline-flex items-center gap-1 pt-0.5 text-[12px] font-medium text-[var(--color-brand-terracotta)]">
                              View piece

                              <span
                                aria-hidden="true"
                                className="transition-transform duration-200 group-hover/card:translate-x-0.5"
                              >
                                →
                              </span>
                            </p>
                          </div>
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          }
        )}
      </div>

      {/* --------------------------------------
          MOBILE PRODUCT SELECTION
      -------------------------------------- */}

      <div
        className="mt-3 sm:hidden"
        aria-live="polite"
      >
        <AnimatePresence
          mode="wait"
          initial={false}
        >
          <motion.div
            key={active.hotspot.id}
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 6,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{ opacity: 0 }}
            transition={fade}
          >
            <Link
              href={`/products/${active.product.slug}`}
              className="flex items-center gap-3 rounded-[14px] bg-[#f4f2ef] p-2.5"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[10px] bg-white">
                <OptimizedImage
                  src={active.product.studioImage}
                  alt={active.product.name}
                  fill
                  preset="micro"
                  sizes="56px"
                  className="object-contain p-1.5"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-heading truncate text-[14px] font-medium text-[#151311]">
                  {active.product.name}
                </p>

                <p className="font-label text-[12px] text-[#6f6962]">
                  {active.product.category}
                </p>
              </div>

              <span className="font-label inline-flex shrink-0 items-center gap-1 pr-1 text-[12px] font-medium text-[var(--color-brand-terracotta)]">
                View piece
                <span aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* --------------------------------------
          PIECES IN THIS SPACE
      -------------------------------------- */}

      <div className="mt-5 rounded-[20px] bg-[#f4f2ef] p-5 md:p-6">
        {/* HEADER */}

        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="font-heading text-[15px] font-medium text-[#151311]">
              Pieces in this space
            </p>

            <p className="mt-1 font-label text-[12px] text-[#6f6962]">
              Explore the collection
            </p>
          </div>

          {/* NAVIGATION */}

          <div className="flex items-center gap-2">
            <span className="font-label text-[13px] tabular-nums text-[#6f6962]">
              {activeIndex + 1} of {total}
            </span>

            {(["left", "right"] as const).map(
              (direction) => (
                <button
                  key={direction}
                  type="button"
                  aria-label={
                    direction === "left"
                      ? "Previous piece"
                      : "Next piece"
                  }
                  onClick={() =>
                    step(
                      direction === "left"
                        ? -1
                        : 1
                    )
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#151311] outline-none transition-colors hover:bg-[#151311] hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
                >
                  <ChevronIcon dir={direction} />
                </button>
              )
            )}
          </div>
        </div>

        {/* ------------------------------------
            PRODUCT CAROUSEL
        ------------------------------------ */}

        <div
          ref={rowRef}
          className="bp-scrollbar-none relative -m-1 flex gap-3.5 overflow-x-auto scroll-smooth p-1"
        >
          {hotspotProducts.map(
            ({ hotspot, product }, index) => {
              const isActive =
                activeId === hotspot.id;

              return (
                <Link
                  key={hotspot.id}
                  ref={(element) => {
                    itemRefs.current[hotspot.id] =
                      element;
                  }}
                  href={`/products/${product.slug}`}
                  aria-current={
                    isActive ? "true" : undefined
                  }
                  onMouseEnter={() =>
                    select(hotspot.id, false)
                  }
                  onFocus={() =>
                    select(hotspot.id, false)
                  }
                  className={`group flex w-[250px] shrink-0 items-center gap-3 rounded-[14px] bg-white p-2.5 outline-none transition-shadow duration-200 focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] ${
                    isActive
                      ? "shadow-sm ring-2 ring-[var(--color-brand-terracotta)]"
                      : "ring-1 ring-transparent hover:ring-[var(--color-brand-sage)]/50"
                  }`}
                >
                  {/* PRODUCT IMAGE */}

                  <div className="relative h-[62px] w-[62px] shrink-0 overflow-hidden rounded-[10px] bg-[#f4f2ef]">
                    <OptimizedImage
                      src={product.studioImage}
                      alt={product.name}
                      fill
                      preset="thumbnail"
                      sizes="62px"
                      className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* PRODUCT INFORMATION */}

                  <div className="min-w-0 flex-1">
                    <p className="font-heading brand-link-group truncate text-[14px] font-medium text-[#151311]">
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                      . {product.name}
                    </p>

                    <p className="font-label text-[12px] text-[#6f6962]">
                      {product.category}
                    </p>

                    <p className="font-label pt-0.5 text-[12px] font-medium text-[var(--color-brand-terracotta)]">
                      Bespoke
                    </p>
                  </div>
                </Link>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}
