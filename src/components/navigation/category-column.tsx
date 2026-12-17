"use client";

import React, { useId } from "react";

import type {
  FurnitureCategory,
  FurnitureCategoryGroup,
} from "@/lib/category-data";
import { CategoryLink } from "./category-link";

type CategoryColumnProps = {
  group: FurnitureCategoryGroup;
  activeSlug: string;
  pathname: string;
  onActivateCategory: (category: FurnitureCategory) => void;
  onSelectCategory: () => void;
};

export function CategoryColumn({
  group,
  activeSlug,
  pathname,
  onActivateCategory,
  onSelectCategory,
}: CategoryColumnProps) {
  const headingId = useId();

  return (
    <div className="min-w-0">
      <p
        id={headingId}
        className="mb-4 font-heading text-[22px] font-medium tracking-[-0.02em] text-[var(--color-text-primary)]"
      >
        {group.label}
      </p>

      <ul aria-labelledby={headingId} className="space-y-1">
        {group.categories.map((category) => (
          <CategoryLink
            key={category.slug}
            category={category}
            isHovered={activeSlug === category.slug}
            isCurrentPage={pathname === category.href}
            onActivate={onActivateCategory}
            onSelect={onSelectCategory}
          />
        ))}
      </ul>
    </div>
  );
}
