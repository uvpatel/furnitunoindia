import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  light?: boolean;
  label?: string;
}

const SIZE_MAP = {
  sm: "h-3.5 w-3.5 border-[1.5px]",
  md: "h-5 w-5 border-2",
  lg: "h-7 w-7 border-2",
} as const;

/**
 * Crisp editorial spinner with Terracotta accent (or white on dark/terracotta CTAs).
 */
export function LoadingSpinner({
  size = "md",
  className,
  light = false,
  label = "Loading",
}: LoadingSpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn(
        "inline-block shrink-0 animate-spin rounded-full",
        SIZE_MAP[size],
        light
          ? "border-white/30 border-t-white"
          : "border-[#151311]/15 dark:border-white/15 border-t-[var(--color-brand-terracotta)]",
        className
      )}
    />
  );
}
