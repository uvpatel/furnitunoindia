"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import type { CategoryMeta } from "@/types/furnituno";
import { IMAGE_SIZES } from "@/lib/assets/images";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "../icons";

export function FreshPicksCarousel({
  categories,
}: {
  categories: CategoryMeta[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0.25);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setProgress(1);
      return;
    }
    setProgress(Math.max(0.15, Math.min(1, 0.25 + (el.scrollLeft / max) * 0.75)));
  };

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(260, el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section className="relative isolate overflow-hidden py-16 md:py-24">
      <div className="bp-container">
      <div className="mb-8 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <BlurRevealHeading
            as="h2"
            tier="section"
            className="font-heading text-[clamp(1.65rem,3vw,2.25rem)] font-normal tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8]"
          >
            Our Product Range
          </BlurRevealHeading>
        </div>
        <Link
          href="/collections"
          className="brand-button group inline-flex h-11 sm:h-10 items-center gap-2 rounded-full px-5 text-[14px] font-medium shrink-0"
        >
          <span>Discover More</span>
          <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="bp-scrollbar-none flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2"
      >
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={cat.route}
            className="group snap-start shrink-0 w-[78%] sm:w-[46%] lg:w-[calc(25%-15px)] flex flex-col"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[#f4f2ef] dark:bg-[#e8e2da]">
              <OptimizedImage
                src={cat.image}
                alt={cat.name}
                fill
                preset="product"
                sizes={IMAGE_SIZES.carouselCard}
                className="object-contain object-center p-5 mix-blend-multiply transition-transform duration-600 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2">
              <span className="font-label text-[13px] text-[#6f6962] dark:text-[#a89f95] brand-link-group">
                {cat.group}
              </span>
             
            </div>
            <BlurRevealHeading
              as="h3"
              tier="card"
              className="mt-0.5 font-heading text-[15px] font-medium text-[#151311] dark:text-[#f4efe8] brand-link-group"
            >
              {cat.name}
            </BlurRevealHeading>
          </Link>
        ))}
      </div>

      {/* Progress bar + Prev/Next */}
      <div className="mt-8 flex items-center justify-between gap-6">
        <div className="relative h-[2px] flex-1 bg-black/10 dark:bg-white/12 overflow-hidden rounded-full">
          <div
            className="h-full w-full origin-left bg-[var(--color-brand-terracotta)] transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollByCard(-1)}
            className="brand-button-secondary group w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-transparent flex items-center justify-center cursor-pointer"
          >
            <ArrowLeftIcon className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollByCard(1)}
            className="brand-button group w-11 h-11 sm:w-10 sm:h-10 rounded-full flex items-center justify-center cursor-pointer"
          >
            <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
      </div>
    </section>
  );
}
