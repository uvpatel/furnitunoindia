"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let activeLenis: Lenis | null = null;

/**
 * Resets scroll position to the very top immediately, keeping Lenis's
 * internal scroll state in sync when smooth scrolling is active.
 */
export function scrollToTopInstant(): void {
  if (typeof window === "undefined") return;

  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: true, force: true });
  }

  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

export function LenisProvider() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      stopInertiaOnNavigate: true,
    });
    activeLenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      lenis.destroy();
    };
  }, []);

  return null;
}
