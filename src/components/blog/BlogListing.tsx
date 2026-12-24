"use client";

import * as React from "react";
import { SearchIcon } from "@/components/sites/furnituno/icons";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import type { BlogArticle, BlogCategory } from "@/lib/blog/blog-types";
import { BlogGrid } from "./BlogGrid";
import { BlogHero } from "./BlogHero";
import { PagePatternLayer } from "@/components/ui/page-pattern-layer";

interface BlogListingProps {
  articles: BlogArticle[];
  categories: { category: "All" | BlogCategory; count: number }[];
  initialCategory?: "All" | BlogCategory;
}

export function BlogListing({
  articles,
  categories,
  initialCategory = "All",
}: BlogListingProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<
    "All" | BlogCategory
  >(initialCategory);
  const [searchQuery, setSearchQuery] = React.useState("");

  const [featured, ...rest] = articles;
  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isFiltering = selectedCategory !== "All" || trimmedQuery.length > 0;

  const displayedArticles = React.useMemo(() => {
    const source = isFiltering ? articles : rest;
    return source.filter((article) => {
      if (selectedCategory !== "All" && article.category !== selectedCategory) {
        return false;
      }
      if (!trimmedQuery) return true;
      const haystack = [
        article.title,
        article.excerpt,
        article.category,
        article.author,
        ...article.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmedQuery);
    });
  }, [articles, isFiltering, rest, selectedCategory, trimmedQuery]);

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <div className="relative isolate overflow-hidden">
      <PagePatternLayer page="blog" />
      <div className="bp-container pt-12 pb-24 md:pt-16 md:pb-32 space-y-16">
      <BlogHero featured={featured} />

      <div className="space-y-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-baseline gap-3">
            <BlurRevealHeading
              key={isFiltering ? "filtered" : "default"}
              as="h2"
              tier="section"
              className="font-heading text-[26px] font-normal text-[#151311] dark:text-[#f4efe8]"
            >
              {isFiltering ? "Filtered articles" : "More from our blog"}
            </BlurRevealHeading>
            <span className="font-label text-[13px] text-[#6f6962] dark:text-[#a89f95] tabular-nums">
              {isFiltering
                ? `${displayedArticles.length} of ${articles.length}`
                : `${articles.length} stories`}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Search Filter */}
            <div className="relative flex h-10 items-center rounded-full border border-black/10 dark:border-white/12 bg-[#f4f2ef] dark:bg-[#24201c] px-4 focus-within:border-[var(--color-brand-terracotta)] transition-colors">
              <SearchIcon className="w-3.5 h-3.5 text-[#6f6962] dark:text-[#a89f95] shrink-0 mr-2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full sm:w-44 bg-transparent text-[16px] sm:text-[13px] text-[#151311] dark:text-[#f4efe8] placeholder:text-[#6f6962] dark:placeholder:text-[#a89f95] focus:outline-none"
              />
            </div>

            {/* Category Pills */}
            <div
              role="group"
              aria-label="Filter blog articles by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {categories.map(({ category }) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`font-label inline-flex min-h-11 sm:min-h-9 items-center rounded-full px-3.5 text-[12px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#151311] text-white dark:bg-[#f4efe8] dark:text-[#151311]"
                        : "bg-[#f4f2ef] dark:bg-[#24201c] text-[#6f6962] dark:text-[#a89f95] hover:text-[#151311] dark:hover:text-[#f4efe8]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <BlogGrid
          articles={displayedArticles}
          onResetFilters={isFiltering ? handleResetFilters : undefined}
        />
      </div>
      </div>
    </div>
  );
}
