"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "@/components/icons";
import {
  DURATION,
  EASE_EDITORIAL,
  EASE_OUT,
} from "@/components/animations/motion-tokens";
import { Reveal } from "@/components/animations/reveal";
import { PRODUCTS } from "@/lib/furnituno-data";
import type { ProductItem } from "@/types/furnituno";

type CardSide = "left" | "right" | "top" | "bottom";

interface HotspotSpec {
  id: string;
  number: string;
  productSlug: string;
  descriptor: string;
  xPct: number;
  yPct: number;
  cardSide: CardSide;
}

interface ResolvedHotspot extends HotspotSpec {
  product: ProductItem;
}

const ROOM_IMAGE_SRC = "/images/hero/room-hotspots-living.png";
const ROOM_IMAGE_WIDTH = 1376;
const ROOM_IMAGE_HEIGHT = 768;

const HOTSPOT_SPECS: readonly HotspotSpec[] = [
  {
    id: "hotspot-modular-sofa",
    number: "01",
    productSlug: "como",
    descriptor: "Modular Sofa",
    xPct: 50,
    yPct: 54,
    cardSide: "top",
  },
  {
    id: "hotspot-sculptural-ottoman",
    number: "02",
    productSlug: "chassis",
    descriptor: "Sculptural Ottoman",
    xPct: 39,
    yPct: 77,
    cardSide: "right",
  },
  {
    id: "hotspot-wooden-lounge-chair",
    number: "03",
    productSlug: "46-chair",
    descriptor: "Wooden Lounge Chair",
    xPct: 13,
    yPct: 69,
    cardSide: "top",
  },
  
];

const CARD_POSITION_CLASSES: Record<CardSide, string> = {
  left: "right-10 top-1/2 -translate-y-1/2",
  right: "left-10 top-1/2 -translate-y-1/2",
  top: "bottom-10 left-1/2 -translate-x-1/2",
  bottom: "top-10 left-1/2 -translate-x-1/2",
};

const CHAIR_TOP_CARD_CLASS = "bottom-10 -left-4";

const CARD_ENTRY_OFFSET: Record<CardSide, { x: number; y: number }> = {
  left: { x: 8, y: 0 },
  right: { x: -8, y: 0 },
  top: { x: 0, y: 6 },
  bottom: { x: 0, y: -6 },
};

export default function RoomHotspotsSectionHero() {
  const reduceMotion = useReducedMotion();

  const items = useMemo<ResolvedHotspot[]>(() => {
    const productBySlug = new Map(
      PRODUCTS.map((product) => [product.slug, product])
    );

    return HOTSPOT_SPECS.flatMap((spec) => {
      const product = productBySlug.get(spec.productSlug);
      if (!product) return [];
      return [{ ...spec, product }];
    });
  }, []);

  const total = items.length;

  const [selectedId, setSelectedId] = useState<string>(
    () => HOTSPOT_SPECS[0].id
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;

  const activeIndex = useMemo(() => {
    const index = items.findIndex((item) => item.id === activeId);
    return index >= 0 ? index : 0;
  }, [items, activeId]);

  const selectedIndex = useMemo(() => {
    const index = items.findIndex((item) => item.id === selectedId);
    return index >= 0 ? index : 0;
  }, [items, selectedId]);

  const activeItem = items[activeIndex];

  const stripRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const markerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [scrollRequest, setScrollRequest] = useState<{
    id: string;
    tick: number;
  } | null>(null);

  const selectHotspot = useCallback((id: string, scrollStrip = true) => {
    setSelectedId(id);
    if (scrollStrip) {
      setScrollRequest((prev) => ({ id, tick: (prev?.tick ?? 0) + 1 }));
    }
  }, []);

  const stepProduct = useCallback(
    (direction: 1 | -1, moveMarkerFocus = false) => {
      if (!total) return;
      const baseIndex = hoveredId ? activeIndex : selectedIndex;
      const nextIndex = (baseIndex + direction + total) % total;
      const nextItem = items[nextIndex];
      if (!nextItem) return;

      setHoveredId(null);
      selectHotspot(nextItem.id, true);

      if (moveMarkerFocus) {
        markerRefs.current[nextItem.id]?.focus();
      }
    },
    [activeIndex, hoveredId, items, selectHotspot, selectedIndex, total]
  );

  const handleMarkerKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        stepProduct(1, true);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        stepProduct(-1, true);
      }
    },
    [stepProduct]
  );

  useEffect(() => {
    if (!scrollRequest) return;

    const strip = stripRef.current;
    const card = cardRefs.current[scrollRequest.id];
    if (!strip || !card) return;

    if (strip.scrollWidth <= strip.clientWidth) return;

    const stripRect = strip.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const targetLeft =
      strip.scrollLeft +
      (cardRect.left - stripRect.left) -
      (stripRect.width - cardRect.width) / 2;

    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [scrollRequest, reduceMotion]);

  const cardFadeTransition = {
    duration: reduceMotion ? 0 : DURATION.fast,
    ease: EASE_OUT,
  };

  if (!activeItem || !total) return null;

  return (
    <section
      aria-labelledby="room-hotspots-hero-title"
      className="bp-container py-12 md:py-20"
    >
      {/* Section Header */}
      <Reveal
        y={18}
        duration={DURATION.editorial}
        ease={EASE_EDITORIAL}
        className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p className="eyebrow font-label mb-1.5 text-[13px] text-[#6f6962] dark:text-[#a89f95]">
            Featured Space
          </p>
          <h2
            id="room-hotspots-hero-title"
            className="font-heading text-[30px] font-normal tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8] md:text-[36px]"
          >
            A Living Space, Thoughtfully Curated
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#6f6962] dark:text-[#a89f95]">
            Discover the furniture pieces that bring this space together.
          </p>
        </div>

        <Link
          href="/collections"
          className="brand-button group inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full px-6 text-[14px] font-medium sm:self-auto"
        >
          <span>Discover More</span>
          <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </Reveal>

      {/* Interactive Living Room Scene */}
      <Reveal
        y={20}
        delay={60}
        duration={DURATION.editorial}
        ease={EASE_EDITORIAL}
      >
        <div
          role="group"
          aria-label="Interactive living room showcase. Select or hover a marker to preview furniture pieces."
          className="relative w-full aspect-[1376/768] overflow-hidden rounded-[20px] border border-[#151311]/10 dark:border-white/10 bg-[#f4f2ef] dark:bg-[#1d1a17]"
        >
          <Image
            src={ROOM_IMAGE_SRC}
            alt="Warm contemporary living room featuring a dark teal sofa, rust-orange ottoman, wooden lounge chair, and coffee table"
            width={ROOM_IMAGE_WIDTH}
            height={ROOM_IMAGE_HEIGHT}
            quality={80}
            sizes="(max-width: 768px) calc(100vw - 40px), (max-width: 1200px) calc(100vw - 80px), 1280px"
            draggable={false}
            className="h-full w-full select-none object-cover"
          />

          {/* Hotspot Markers */}
          {items.map((item, index) => {
            const isActive = activeId === item.id;
            const isSelected = selectedId === item.id;
            const offset = CARD_ENTRY_OFFSET[item.cardSide];

            return (
              <div
                key={item.id}
                style={{
                  left: `${item.xPct}%`,
                  top: `${item.yPct}%`,
                }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() =>
                  setHoveredId((prev) => (prev === item.id ? null : prev))
                }
                className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                  isActive ? "z-30" : "z-10"
                }`}
              >
                <button
                  ref={(element) => {
                    markerRefs.current[item.id] = element;
                  }}
                  type="button"
                  aria-label={`${item.number} ${item.product.name} — ${item.descriptor}`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setHoveredId(null);
                    selectHotspot(item.id, true);
                  }}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() =>
                    setHoveredId((prev) => (prev === item.id ? null : prev))
                  }
                  onKeyDown={handleMarkerKeyDown}
                  className={`group relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/95 shadow-[0_4px_16px_rgba(21,19,17,0.22)] outline-none transition-transform duration-200 before:absolute before:-inset-2 before:content-[''] focus-visible:ring-4 focus-visible:ring-[var(--color-brand-terracotta)]/55 md:h-9 md:w-9 ${
                    isActive
                      ? "scale-110 ring-4 ring-[var(--color-brand-terracotta)]/35"
                      : "hover:scale-110"
                  }`}
                >
                  {/* Subtle Pulsing Ring */}
                  {!reduceMotion && (
                    <motion.span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-full ${
                        isActive
                          ? "bg-[var(--color-brand-terracotta)]/35"
                          : "bg-white/60"
                      }`}
                      initial={{ scale: 1, opacity: isActive ? 0.65 : 0.4 }}
                      animate={{
                        scale: isActive ? 2.15 : 1.7,
                        opacity: 0,
                      }}
                      transition={{
                        duration: isActive ? 1.8 : 2.5,
                        ease: "easeOut",
                        repeat: Infinity,
                        repeatDelay: isActive ? 0.35 : 0.75 + index * 0.2,
                      }}
                    />
                  )}

                  {/* Center Dot */}
                  <span
                    className={`relative h-2.5 w-2.5 rounded-full transition-colors duration-200 ${
                      isActive
                        ? "bg-[var(--color-brand-terracotta)]"
                        : "bg-[#151311] group-hover:bg-[var(--color-brand-terracotta)]"
                    }`}
                  />
                </button>

                {/* Desktop / Tablet Floating Preview Card */}
                <div
                  className={`absolute z-20 hidden sm:block ${
                    item.productSlug === "46-chair"
                      ? CHAIR_TOP_CARD_CLASS
                      : CARD_POSITION_CLASSES[item.cardSide]
                  }`}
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
                        transition={cardFadeTransition}
                      >
                        <Link
                          href={`/products/${item.product.slug}`}
                          className="group/preview flex w-[216px] md:w-[232px] items-center gap-3 rounded-[14px] border border-[#151311]/10 dark:border-white/12 bg-white/95 dark:bg-[#1d1a17]/95 p-2.5 shadow-[0_12px_32px_rgba(21,19,17,0.16)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-sm outline-none transition-colors hover:border-[var(--color-brand-terracotta)]/45 focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
                        >
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[10px] bg-[#f4f2ef] dark:bg-[#e8e2da]">
                            <Image
                              src={item.product.studioImage}
                              alt={item.product.name}
                              fill
                              quality={70}
                              sizes="56px"
                              className="object-contain p-1.5 transition-transform duration-300 group-hover/preview:scale-105"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="font-label text-[11px] font-medium tabular-nums text-[var(--color-brand-terracotta)]">
                                {item.number}
                              </span>
                              <p className="font-heading truncate text-[13px] font-medium text-[#151311] dark:text-[#f4efe8]">
                                {item.product.name}
                              </p>
                            </div>
                            <p className="font-label truncate text-[11px] text-[#6f6962] dark:text-[#a89f95]">
                              {item.product.category}
                            </p>
                            <p className="font-label inline-flex items-center gap-1 pt-0.5 text-[11px] font-medium text-[var(--color-brand-terracotta)]">
                              <span>View piece</span>
                              <span
                                aria-hidden="true"
                                className="transition-transform duration-200 group-hover/preview:translate-x-0.5"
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
          })}
        </div>
      </Reveal>

      {/* Screen-Reader Live Announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`Selected piece ${activeItem.number} of 0${total}: ${activeItem.product.name}, ${activeItem.product.category}`}
      </div>

      {/* Compact Product Rail Below Room Image */}
      <div className="mt-4 rounded-[18px] border border-[#151311]/[0.07] dark:border-white/[0.08] bg-[#f4f2ef] dark:bg-[#1d1a17] px-4 py-3.5 sm:px-5 sm:py-4">
        {/* Compact Header */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2.5">
            <h3 className="font-heading text-[15px] font-medium tracking-[-0.01em] text-[#151311] dark:text-[#f4efe8] sm:text-[16px]">
              Pieces in this space
            </h3>
            <span className="hidden font-label text-[11.5px] text-[#6f6962] dark:text-[#a89f95] sm:inline">
              · {total} pieces
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="font-label mr-1 text-[11.5px] tabular-nums text-[#6f6962] dark:text-[#a89f95]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>

            <button
              type="button"
              aria-label="Previous piece"
              onClick={() => stepProduct(-1)}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#151311]/10 dark:border-white/12 bg-white dark:bg-[#24201c] text-[#151311] dark:text-[#f4efe8] outline-none transition-colors duration-200 hover:border-[#151311] dark:hover:border-[var(--color-brand-terracotta)] hover:bg-[#151311] dark:hover:bg-[var(--color-brand-terracotta)] hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              aria-label="Next piece"
              onClick={() => stepProduct(1)}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#151311]/10 dark:border-white/12 bg-white dark:bg-[#24201c] text-[#151311] dark:text-[#f4efe8] outline-none transition-colors duration-200 hover:border-[#151311] dark:hover:border-[var(--color-brand-terracotta)] hover:bg-[#151311] dark:hover:bg-[var(--color-brand-terracotta)] hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
            >
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Compact Horizontal Pill Cards */}
        <div
          ref={stripRef}
          className="bp-scrollbar-none -m-1 flex snap-x snap-mandatory gap-2.5 overflow-x-auto p-1 sm:m-0 sm:grid sm:grid-cols-3 sm:gap-3 sm:overflow-visible sm:p-0"
        >
          {items.map((item) => {
            const isActive = activeId === item.id;

            return (
              <motion.div
                key={item.id}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        y: isActive ? -1.5 : 0,
                      }
                }
                transition={{
                  duration: DURATION.fast,
                  ease: EASE_OUT,
                }}
                className="w-[248px] shrink-0 snap-center sm:w-auto"
              >
                <Link
                  ref={(element) => {
                    cardRefs.current[item.id] = element;
                  }}
                  href={`/products/${item.product.slug}`}
                  aria-current={isActive ? "true" : undefined}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() =>
                    setHoveredId((prev) => (prev === item.id ? null : prev))
                  }
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() =>
                    setHoveredId((prev) => (prev === item.id ? null : prev))
                  }
                  className={`group relative flex items-center gap-3 rounded-[14px] border bg-white dark:bg-[#24201c] p-2.5 pr-3 outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] ${
                    isActive
                      ? "border-[var(--color-brand-terracotta)] shadow-[0_6px_18px_rgba(21,19,17,0.07)] dark:shadow-[0_6px_18px_rgba(0,0,0,0.4)]"
                      : "border-[#151311]/[0.08] dark:border-white/[0.08] hover:border-[#151311]/25 dark:hover:border-white/20 hover:shadow-[0_4px_14px_rgba(21,19,17,0.04)]"
                  }`}
                >
                  {/* Compact Square Thumbnail */}
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[10px] bg-[#f4f2ef] dark:bg-[#e8e2da]">
                    <Image
                      src={item.product.studioImage}
                      alt={`${item.product.name} — ${item.descriptor}`}
                      fill
                      quality={75}
                      sizes="56px"
                      className="object-contain p-1.5 transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Compact Metadata */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`font-label text-[10.5px] font-medium tabular-nums ${
                          isActive
                            ? "text-[var(--color-brand-terracotta)]"
                            : "text-[#6f6962] dark:text-[#a89f95]"
                        }`}
                      >
                        {item.number}
                      </span>
                      <p className="font-heading truncate text-[14px] font-medium leading-tight text-[#151311] dark:text-[#f4efe8]">
                        {item.product.name}
                      </p>
                    </div>
                    <p className="font-body mt-0.5 truncate text-[12px] leading-tight text-[#6f6962] dark:text-[#a89f95]">
                      {item.product.category}
                    </p>
                    <p className="font-label mt-1 text-[11px] font-medium leading-none text-[#151311] dark:text-[#f4efe8]">
                      Bespoke
                    </p>
                  </div>

                  {/* Compact Action Indicator */}
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                      isActive
                        ? "bg-[var(--color-brand-terracotta)] text-white"
                        : "bg-[#f4f2ef] dark:bg-[#2d2823] text-[#6f6962] dark:text-[#a89f95] group-hover:bg-[#151311] dark:group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white"
                    }`}
                  >
                    <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

