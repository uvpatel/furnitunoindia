"use client";

import React from "react";
import Link from "next/link";

import type { FurnitureCategory } from "@/lib/category-data";

type CategoryLinkProps = {
  category: FurnitureCategory;
  isHovered: boolean;
  isCurrentPage: boolean;
  onActivate: (category: FurnitureCategory) => void;
  onSelect: () => void;
};

export function CategoryLink({
  category,
  isHovered,
  isCurrentPage,
  onActivate,
  onSelect,
}: CategoryLinkProps) {
  const isHighlighted = isHovered || isCurrentPage;

  return (
    <li>
      <Link
        href={category.href}
        aria-current={isCurrentPage ? "page" : undefined}
        onMouseEnter={() => onActivate(category)}
        onFocus={() => onActivate(category)}
        onClick={onSelect}
        className={`group/cat relative inline-flex min-h-9 items-center text-[17px] leading-6 no-underline transition-[color,transform] duration-200 ease-[var(--ease-out)] focus-visible:rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-brand-terracotta)] motion-reduce:transition-none motion-reduce:transform-none ${
          isHighlighted
            ? "text-[var(--color-brand-terracotta)]"
            : "text-[var(--color-text-primary)]"
        } ${
          isHovered
            ? "translate-x-1 motion-reduce:translate-x-0"
            : "translate-x-0"
        }`}
      >
        <span className="relative py-0.5">
          {category.title}
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 bottom-0 h-[1px] origin-left bg-[var(--color-brand-terracotta)] transition-transform duration-250 ease-[var(--ease-out)] motion-reduce:transition-none ${
              isHighlighted ? "scale-x-100" : "scale-x-0"
            }`}
          />
        </span>
      </Link>
    </li>
  );
}
