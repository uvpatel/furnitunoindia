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

const ROOM_IMAGE_SRC = "/images/hero/hotspot.png";
const ROOM_IMAGE_WIDTH = 1678;
const ROOM_IMAGE_HEIGHT = 937;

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
  {
    id: "hotspot-curved-upholstered-bed",
    number: "04",
    productSlug: "suite",
    descriptor: "Curved Upholstered Bed",
    xPct: 86,
    yPct: 58,
    cardSide: "left",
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
          <p className="eyebrow font-label mb-1.5 text-[13px] text-[#6f6962]">
            Featured Space
          </p>
          <h2
            id="room-hotspots-hero-title"
            className="font-heading text-[30px] font-normal tracking-[-0.02em] text-[#151311] md:text-[36px]"
          >
            A Living Space, Thoughtfully Curated
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#6f6962]">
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
          className="relative w-full aspect-[1678/937] overflow-hidden rounded-[20px] border border-[#151311]/10 bg-[#f4f2ef]"
        >
          <Image
            src={ROOM_IMAGE_SRC}
            alt="Warm contemporary living space featuring a dark teal modular sofa, rust-orange sculptural ottoman, wooden leather lounge chair, and curved upholstered bed"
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
                          className="group/preview flex w-[216px] md:w-[232px] items-center gap-3 rounded-[14px] border border-[#151311]/10 bg-white/95 p-2.5 shadow-[0_12px_32px_rgba(21,19,17,0.16)] backdrop-blur-sm outline-none transition-colors hover:border-[var(--color-brand-terracotta)]/45 focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
                        >
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[10px] bg-[#f4f2ef]">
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
                              <p className="font-heading truncate text-[13px] font-medium text-[#151311]">
                                {item.product.name}
                              </p>
                            </div>
                            <p className="font-label truncate text-[11px] text-[#6f6962]">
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

      {/* Product Collection Below Room Image */}
      <div className="mt-6 rounded-[20px] border border-[#151311]/8 bg-[#f4f2ef] p-5 md:p-7">
        {/* Collection Header & Prev/Next Controls */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-[18px] font-normal tracking-[-0.015em] text-[#151311] md:text-[20px]">
              Pieces in this space
            </h3>
            <p className="font-label mt-0.5 text-[12px] text-[#6f6962]">
              Select a marker or browse each piece in the room
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-label mr-1 text-[13px] tabular-nums text-[#6f6962]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>

            <button
              type="button"
              aria-label="Previous piece"
              onClick={() => stepProduct(-1)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#151311]/10 bg-white text-[#151311] outline-none transition-colors duration-200 hover:border-[#151311] hover:bg-[#151311] hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </button>

            <button
              type="button"
              aria-label="Next piece"
              onClick={() => stepProduct(1)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#151311]/10 bg-white text-[#151311] outline-none transition-colors duration-200 hover:border-[#151311] hover:bg-[#151311] hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Collection: Scrollable Strip on Mobile, Grid on Tablet/Desktop */}
        <div
          ref={stripRef}
          className="bp-scrollbar-none -m-1 flex snap-x snap-mandatory gap-3.5 overflow-x-auto p-1 md:m-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:p-0 lg:grid-cols-4"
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
                        y: isActive ? -2 : 0,
                      }
                }
                transition={{
                  duration: DURATION.ui,
                  ease: EASE_OUT,
                }}
                className="w-[252px] shrink-0 snap-center md:w-auto"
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
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[16px] border bg-white p-3.5 outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] ${
                    isActive
                      ? "border-[var(--color-brand-terracotta)] shadow-[0_10px_28px_rgba(21,19,17,0.08)]"
                      : "border-[#151311]/10 hover:border-[#151311]/25 hover:shadow-[0_6px_18px_rgba(21,19,17,0.05)]"
                  }`}
                >
                  {/* Top Row: Number & Active Indicator */}
                  <div className="mb-2.5 flex items-center justify-between">
                    <span
                      className={`font-label text-[12px] font-medium tabular-nums transition-colors duration-200 ${
                        isActive
                          ? "text-[var(--color-brand-terracotta)]"
                          : "text-[#6f6962]"
                      }`}
                    >
                      {item.number}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                        isActive
                          ? "bg-[var(--color-brand-terracotta)]"
                          : "bg-[#151311]/15 group-hover:bg-[#151311]/40"
                      }`}
                    />
                  </div>

                  {/* Transparent Product Studio Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#f4f2ef]">
                    <Image
                      src={item.product.studioImage}
                      alt={`${item.product.name} — ${item.descriptor}`}
                      fill
                      quality={75}
                      sizes="(max-width: 768px) 224px, (max-width: 1024px) 44vw, 280px"
                      className="object-contain p-3 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  {/* Product Metadata */}
                  <div className="mt-3.5 flex items-end justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-heading truncate text-[16px] font-medium text-[#151311]">
                        {item.product.name}
                      </p>
                      <p className="font-label mt-0.5 truncate text-[12px] text-[#6f6962]">
                        {item.product.category}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isActive
                          ? "border-[var(--color-brand-terracotta)] bg-[var(--color-brand-terracotta)] text-white"
                          : "border-[#151311]/12 bg-[#f4f2ef] text-[#151311] group-hover:border-[#151311] group-hover:bg-[#151311] group-hover:text-white"
                      }`}
                    >
                      <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

