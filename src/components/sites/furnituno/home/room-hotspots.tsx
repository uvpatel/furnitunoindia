"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { HERO_ASSETS, PRODUCTS, ROOM_HOTSPOTS } from "@/lib/furnituno-data";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { ArrowUpRightIcon } from "../icons";

export function RoomHotspotsSection() {
  const [activeId, setActiveId] = useState<string>(ROOM_HOTSPOTS[2].id);
  const reduceMotion = useReducedMotion();

  const hotspotProducts = ROOM_HOTSPOTS.map((hs) => ({
    hotspot: hs,
    product: PRODUCTS.find((p) => p.slug === hs.productSlug) ?? PRODUCTS[0],
  }));

  return (
    <section className="bp-container py-12 md:py-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[13px] text-[#6f6962] mb-1.5">Featured project</p>
          <h2 className="font-display text-[30px] md:text-[36px] font-normal tracking-[-0.02em] text-[#151311]">
            Vertical design of the Eden Rock collection
          </h2>
        </div>
        <Link
          href="/collections"
          className="brand-button group inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-medium shrink-0 self-start sm:self-auto"
        >
          <span>Discover More</span>
          <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      {/* Interactive Room Scene */}
      <div className="relative overflow-hidden rounded-[20px] bg-[#f4f2ef]">
        <img
          src={HERO_ASSETS.livingScene}
          alt="Vertical design of the Eden Rock collection living room"
          className="w-full h-[360px] sm:h-[520px] lg:h-[680px] object-cover"
        />

        {hotspotProducts.map(({ hotspot, product }) => {
          const isActive = activeId === hotspot.id;
          return (
            <div
              key={hotspot.id}
              style={{ left: `${hotspot.xPct}%`, top: `${hotspot.yPct}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
            >
              <button
                type="button"
                aria-label={`Inspect ${hotspot.title}`}
                onClick={() => setActiveId(hotspot.id)}
                onMouseEnter={() => setActiveId(hotspot.id)}
                className={`group relative flex h-8 w-8 items-center justify-center rounded-full bg-white/95 shadow-[0_4px_16px_rgba(21,19,17,0.22)] transition-transform cursor-pointer ${
                  isActive
                    ? "scale-110 ring-4 ring-[var(--color-brand-terracotta)]/35"
                    : "hover:scale-110"
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-colors duration-250 ${
                    isActive
                      ? "bg-[var(--color-brand-terracotta)]"
                      : "bg-[#151311] group-hover:bg-[var(--color-brand-sage)]"
                  }`}
                />
              </button>

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.95, y: 4 }
                    }
                    animate={
                      reduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1, y: 0 }
                    }
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96, y: 2 }
                    }
                    transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                    className={`hidden sm:block absolute z-20 ${
                      hotspot.cardPosition === "left"
                        ? "right-10 top-1/2 -translate-y-1/2"
                        : "left-1/2 -translate-x-1/2 top-10"
                    }`}
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      className="group flex items-center gap-3 w-[228px] rounded-[14px] bg-white p-2.5 shadow-[0_14px_40px_rgba(21,19,17,0.2)]"
                    >
                      <img
                        src={product.studioImage}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg bg-[#f4f2ef] object-contain p-1 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-medium text-[#151311] truncate brand-link-group">
                          {product.name}
                        </p>
                        <p className="text-[12px] text-[#6f6962]">{product.category}</p>
                        <p className="text-[12px] font-medium text-[var(--color-brand-terracotta)] pt-0.5 brand-link-group">
                          View piece →
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Everything in this space strip */}
      <div className="mt-5 rounded-[20px] bg-[#f4f2ef] p-5 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <p className="text-[15px] font-medium text-[#151311]">Pieces in this space</p>
          <span className="text-[13px] text-[#6f6962]">{hotspotProducts.length} pieces</span>
        </div>

        <div className="bp-scrollbar-none flex gap-3.5 overflow-x-auto pb-1">
          {hotspotProducts.map(({ hotspot, product }) => (
            <Link
              key={hotspot.id}
              href={`/products/${product.slug}`}
              onMouseEnter={() => setActiveId(hotspot.id)}
              className={`group shrink-0 w-[230px] flex items-center gap-3 rounded-[14px] bg-white p-2.5 transition-all ${
                activeId === hotspot.id
                  ? "ring-2 ring-[var(--color-brand-terracotta)] shadow-sm"
                  : "hover:ring-1 hover:ring-[var(--color-brand-sage)]/50"
              }`}
            >
              <div className="w-[62px] h-[62px] rounded-[10px] bg-[#f4f2ef] shrink-0 overflow-hidden">
                <img
                  src={product.studioImage}
                  alt={product.name}
                  className="w-full h-full object-contain p-1.5"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[14px] font-medium text-[#151311] truncate brand-link-group">{product.name}</p>
                <p className="text-[12px] text-[#6f6962]">{product.category}</p>
                <p className="text-[12px] text-[var(--color-brand-terracotta)] font-medium pt-0.5">Bespoke</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
