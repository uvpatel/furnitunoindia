import React from "react";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  className?: string;
  shimmer?: boolean;
};

export function ImagePlaceholder({
  className,
}: ImagePlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 bg-[#f4f2ef] dark:bg-[#24201c]",
        className
      )}
    />
  );
}
