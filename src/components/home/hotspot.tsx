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
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import { PRODUCTS } from "@/lib/furnituno-data";
import { ROOM_HOTSPOT_SCENES } from "@/lib/hotspots-data";
import {
  HotspotMarker,
  type ResolvedHotspot,
} from "@/components/home/hotspot/HotspotMarker";
import { HotspotProductCard } from "@/components/home/hotspot/HotspotProductCard";

const AUTO_SWIPE_INTERVAL_MS = 2500;
const SWIPE_THRESHOLD_PX = 48;

export default function RoomHotspotsSectionHero() {
  const reduceMotion = useReducedMotion();

  const resolvedScenes = useMemo(() => {
    const productBySlug = new Map(
      PRODUCTS.map((product) => [product.slug, product])
    );

    return ROOM_HOTSPOT_SCENES.map((scene) => {
      const items: ResolvedHotspot[] = scene.hotspots.flatMap((spec) => {
        const product = productBySlug.get(spec.productSlug);
        if (!product) return [];
        return [{ ...spec, product }];
      });
      return { ...scene, items };
    }).filter((scene) => scene.items.length > 0);
  }, []);

  const [sceneIndex, setSceneIndex] = useState(0);
  const currentScene = resolvedScenes[sceneIndex] ?? resolvedScenes[0];
  const items = useMemo(() => currentScene?.items ?? [], [currentScene]);
  const total = items.length;
  const sceneCount = resolvedScenes.length;

  const [selectedId, setSelectedId] = useState<string>(
    () => ROOM_HOTSPOT_SCENES[0]?.hotspots[0]?.id ?? ""
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isSceneHovered, setIsSceneHovered] = useState(false);
  const [isSectionFocused, setIsSectionFocused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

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
  const pointerStartX = useRef<number | null>(null);
  const [scrollRequest, setScrollRequest] = useState<{
    id: string;
    tick: number;
  } | null>(null);

  const switchScene = useCallback(
    (nextIdx: number, manual = true) => {
      if (!sceneCount) return;
      const wrapped = ((nextIdx % sceneCount) + sceneCount) % sceneCount;
      const nextScene = resolvedScenes[wrapped];
      setSceneIndex(wrapped);
      setHoveredId(null);
      if (nextScene?.items[0]) {
        setSelectedId(nextScene.items[0].id);
      }
      if (manual) {
        setInteractionTick((t) => t + 1);
      }
    },
    [resolvedScenes, sceneCount]
  );

  // Pause-aware auto-swipe between multiple room scenes
  useEffect(() => {
    if (
      sceneCount <= 1 ||
      reduceMotion ||
      isSceneHovered ||
      isSectionFocused ||
      hoveredId !== null
    ) {
      return;
    }

    let timer: ReturnType<typeof setInterval> | null = null;

    const start = () => {
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        if (document.visibilityState !== "visible") return;
        setSceneIndex((prev) => {
          const next = (prev + 1) % sceneCount;
          const nextScene = resolvedScenes[next];
          setHoveredId(null);
          if (nextScene?.items[0]) {
            setSelectedId(nextScene.items[0].id);
          }
          return next;
        });
      }, AUTO_SWIPE_INTERVAL_MS);
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        start();
      } else if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    start();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (timer) clearInterval(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [
    hoveredId,
    interactionTick,
    isSceneHovered,
    isSectionFocused,
    reduceMotion,
    resolvedScenes,
    sceneCount,
  ]);

  const selectHotspot = useCallback((id: string, scrollStrip = true) => {
    setSelectedId(id);
    setInteractionTick((t) => t + 1);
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

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && sceneCount > 1) {
      switchScene(dx < 0 ? sceneIndex + 1 : sceneIndex - 1, true);
    }
  };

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

  if (!currentScene || !activeItem || !total) return null;

  return (
    <section
      aria-labelledby="room-hotspots-hero-title"
      onMouseEnter={() => setIsSceneHovered(true)}
      onMouseLeave={() => setIsSceneHovered(false)}
      onFocusCapture={() => setIsSectionFocused(true)}
      onBlurCapture={(e) => {
        if (
          !(e.relatedTarget instanceof Node) ||
          !e.currentTarget.contains(e.relatedTarget)
        ) {
          setIsSectionFocused(false);
        }
      }}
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
          <BlurRevealHeading
            as="h2"
            id="room-hotspots-hero-title"
            tier="section"
            className="font-heading text-[30px] font-normal tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8] md:text-[36px]"
          >
            A Living Space, Thoughtfully Curated
          </BlurRevealHeading>
          <BlurRevealParagraph
            tier="section"
            className="mt-2 max-w-xl text-sm leading-relaxed text-[#6f6962] dark:text-[#a89f95]"
          >
            Discover the furniture pieces that bring this space together.
          </BlurRevealParagraph>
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
          aria-label="Interactive living room showcase. Select or hover a marker to preview furniture pieces, or swipe between spaces."
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStartX.current = null;
          }}
          className="relative w-full aspect-[4/3] sm:aspect-[16/9] min-h-[240px] sm:min-h-0 touch-pan-y overflow-hidden rounded-[20px] border border-[#151311]/10 dark:border-white/10 bg-[#f4f2ef] dark:bg-[#1d1a17]"
        >
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0.15 : 0.6,
                ease: EASE_OUT,
              }}
              className="absolute inset-0"
            >
              <Image
                src={currentScene.imageSrc}
                alt={currentScene.imageAlt}
                fill
                quality={85}
                sizes="(max-width: 768px) calc(100vw - 40px), (max-width: 1200px) calc(100vw - 80px), 1280px"
                draggable={false}
                className="h-full w-full select-none object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Hotspot Markers for Active Room */}
          {items.map((item, index) => {
            const isActive = activeId === item.id;
            const isSelected = selectedId === item.id;

            return (
              <HotspotMarker
                key={item.id}
                item={item}
                index={index}
                isActive={isActive}
                isSelected={isSelected}
                reduceMotion={reduceMotion}
                buttonRef={(el) => {
                  markerRefs.current[item.id] = el;
                }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() =>
                  setHoveredId((prev) => (prev === item.id ? null : prev))
                }
                onClick={() => {
                  setHoveredId(null);
                  selectHotspot(item.id, true);
                }}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() =>
                  setHoveredId((prev) => (prev === item.id ? null : prev))
                }
                onKeyDown={handleMarkerKeyDown}
              />
            );
          })}

          {/* Minimal Multi-Scene Pill Switcher */}
          {sceneCount > 1 && (
            <div className="absolute bottom-3.5 right-3.5 z-20 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#151311]/55 px-2.5 py-1.5 text-white backdrop-blur-md">
              {resolvedScenes.map((scene, idx) => {
                const active = idx === sceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    aria-label={`View space: ${scene.label}`}
                    aria-current={active ? "true" : undefined}
                    onClick={() => switchScene(idx, true)}
                    className={`font-label inline-flex h-8 sm:h-6 cursor-pointer items-center gap-1.5 rounded-full px-3 sm:px-2.5 text-[11px] font-medium transition-colors duration-200 ${
                      active
                        ? "bg-white text-[#151311]"
                        : "text-white/80 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    <span className="tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="hidden sm:inline">{scene.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </Reveal>

      {/* Screen-Reader Live Announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`${currentScene.label} — Selected piece ${activeItem.number} of ${String(total).padStart(2, "0")}: ${activeItem.product.name}, ${activeItem.product.category}`}
      </div>

      {/* Compact Product Rail Below Room Image */}
      <div className="mt-4 rounded-[18px] border border-[#151311]/[0.07] dark:border-white/[0.08] bg-[#f4f2ef] dark:bg-[#1d1a17] px-4 py-3.5 sm:px-5 sm:py-4">
        {/* Compact Header */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2.5">
            <BlurRevealHeading
              as="h3"
              tier="card"
              className="font-heading text-[15px] font-medium tracking-[-0.01em] text-[#151311] dark:text-[#f4efe8] sm:text-[16px]"
            >
              Pieces in this space
            </BlurRevealHeading>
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
          className={`bp-scrollbar-none -m-1 flex snap-x snap-mandatory gap-2.5 overflow-x-auto p-1 sm:m-0 sm:grid sm:gap-3 sm:overflow-visible sm:p-0 ${
            total === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"
          }`}
        >
          {items.map((item) => (
            <HotspotProductCard
              key={item.id}
              item={item}
              isActive={activeId === item.id}
              reduceMotion={reduceMotion}
              cardRef={(el) => {
                cardRefs.current[item.id] = el;
              }}
              onSelect={() => selectHotspot(item.id, false)}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() =>
                setHoveredId((prev) => (prev === item.id ? null : prev))
              }
              onFocus={() => setHoveredId(item.id)}
              onBlur={() =>
                setHoveredId((prev) => (prev === item.id ? null : prev))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
