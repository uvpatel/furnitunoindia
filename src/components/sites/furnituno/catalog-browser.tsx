"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { CATEGORIES, PRODUCTS } from "@/lib/furnituno-data";
import { IMAGE_SIZES } from "@/lib/assets/images";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { ProductCard } from "./product-card";
import { ArrowUpRightIcon, SearchIcon } from "./icons";

type SortMode = "featured" | "name-asc" | "name-desc";

export function CatalogBrowser({
  initialCategory = "all",
  initialQuery = "",
  showCategoryGrid = true,
}: {
  initialCategory?: string;
  initialQuery?: string;
  showCategoryGrid?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const reduceMotion = useReducedMotion();

  const filterChips = [
    { slug: "all", name: "All" },
    ...CATEGORIES.map((c) => ({ slug: c.slug, name: c.name })),
  ];

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === "all" || p.categorySlug === selectedCategory;
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "name-desc") {
      return [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [selectedCategory, query, sortBy]);

  return (
    <div className="space-y-16">
      {showCategoryGrid && (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.slug}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0.18 : 0.45,
                  delay: reduceMotion ? 0 : Math.min(idx, 5) * 0.045,
                  ease: EASE_OUT,
                }}
              >
                <Link href={cat.route} className="group block">
                  <div className="relative overflow-hidden rounded-[20px] bg-[#f4f2ef] dark:bg-[#e8e2da] aspect-[4/3]">
                    <OptimizedImage
                      src={cat.image}
                      alt={cat.name}
                      fill
                      preset="product"
                      sizes={IMAGE_SIZES.cardGrid3}
                      className="object-contain object-center p-5 mix-blend-multiply transition-transform duration-600 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-3.5 space-y-1">
                    <BlurRevealHeading
                      as="h2"
                      tier="card"
                      className="font-heading text-[22px] font-normal text-[#151311] dark:text-[#f4efe8] brand-link-group"
                    >
                      {cat.name}
                    </BlurRevealHeading>
                  
                    <span className="pt-1 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#151311] dark:text-[#f4efe8] brand-link-group">
                      <span>Explore more </span>
                      <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Filterable Product Catalog (shown on /shop or when searching/filtering /collections) */}
      {!showCategoryGrid && (
      <div className="space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t border-black/10 dark:border-white/10 pt-10">
          <div className="bp-scrollbar-none -mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {filterChips.map((chip) => {
              const active = selectedCategory === chip.slug;
              return (
                <button
                  key={chip.slug}
                  type="button"
                  onClick={() => setSelectedCategory(chip.slug)}
                  className={`relative h-10 shrink-0 sm:h-9 rounded-full px-4 text-[13px] transition-colors duration-200 cursor-pointer ${
                    active
                      ? "text-white font-medium"
                      : "bg-[#f4f2ef] dark:bg-[#24201c] text-[#151311] dark:text-[#f4efe8] hover:bg-[#ece6de] dark:hover:bg-[#2d2823] hover:text-[var(--color-brand-sage)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "catalog-filter-pill"}
                      transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                      className="absolute inset-0 rounded-full bg-[var(--color-brand-terracotta)]"
                    />
                  )}
                  <span className="relative z-10">{chip.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              aria-label="Sort furniture"
              className="brand-input h-10 rounded-full bg-[#f4f2ef] dark:bg-[#24201c] px-4 text-[16px] sm:text-[13px] text-[#151311] dark:text-[#f4efe8] focus:bg-white dark:focus:bg-[#1d1a17] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="name-asc">Sort: Name (A–Z)</option>
              <option value="name-desc">Sort: Name (Z–A)</option>
            </select>

            <div className="brand-input flex items-center gap-2 h-10 w-full sm:w-[240px] rounded-full bg-[#f4f2ef] dark:bg-[#24201c] px-4 focus-within:bg-white dark:focus-within:bg-[#1d1a17]">
              <SearchIcon className="w-4 h-4 text-[#6f6962] dark:text-[#a89f95] shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search furniture"
                aria-label="Filter furniture"
                className="w-full bg-transparent text-[16px] sm:text-[14px] text-[#151311] dark:text-[#f4efe8] placeholder:text-[#6f6962] dark:placeholder:text-[#a89f95] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <p className="text-[13px] text-[#6f6962] dark:text-[#a89f95]">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? "piece" : "pieces"}
        </p>

        {filteredProducts.length === 0 ? (
          <div className="rounded-[20px] bg-[#f4f2ef] dark:bg-[#1d1a17] py-14 px-6 text-center">
            <p className="text-[15px] text-[#6f6962] dark:text-[#a89f95]">
              No matching pieces found. Try clearing your filter or contacting our studio for bespoke orders.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.slug}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0.16 : 0.4,
                  delay: reduceMotion ? 0 : Math.min(idx, 7) * 0.035,
                  ease: EASE_OUT,
                }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
      )}
    </div>
  );
}
