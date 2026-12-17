import React from "react";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  className?: string;
  shimmer?: boolean;
};

export function ImagePlaceholder({
  className,
  shimmer = false,
}: ImagePlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0",
        shimmer ? "brand-skeleton" : "bg-[#f4f2ef]",
        className
      )}
    />
  );
}
