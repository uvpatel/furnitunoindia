"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { DURATION, EASE_OUT } from "./motion-tokens";
import { LoadingSpinner } from "./loading-spinner";

interface AnimatedButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  children: ReactNode;
  variant?: "primary" | "secondary";
  loading?: boolean;
  success?: boolean;
  successText?: string;
}

/**
 * Tactile brand button with scale press feedback, loading spinner, and success state.
 */
export function AnimatedButton({
  children,
  className,
  variant = "primary",
  loading = false,
  success = false,
  successText,
  disabled,
  type = "button",
  ...props
}: AnimatedButtonProps) {
  const reduceMotion = useReducedMotion();
  const isDisabled = Boolean(disabled || loading);

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      whileTap={reduceMotion || isDisabled ? undefined : { scale: 0.97 }}
      transition={{ duration: DURATION.press, ease: EASE_OUT }}
      className={cn(
        variant === "primary" ? "brand-button" : "brand-button-secondary",
        "inline-flex items-center justify-center gap-2 rounded-full font-medium cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed",
        className
      )}
      {...props}
    >
      {loading ? (
        <>
          <LoadingSpinner size="sm" light={variant === "primary"} />
          <span>{children}</span>
        </>
      ) : success && successText ? (
        <span>{successText}</span>
      ) : (
        children
      )}
    </motion.button>
  );
}
