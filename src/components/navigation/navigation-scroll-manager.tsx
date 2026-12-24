"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { scrollToTopInstant } from "@/components/sites/furnituno/lenis-provider";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Centralized App Router scroll manager.
 *
 * Ensures every forward client-side navigation (via `<Link>`, `router.push()`,
 * or `router.replace()`, including dynamic routes and query parameter changes)
 * opens at `(0, 0)` before paint, while preserving:
 * - Browser back/forward scroll restoration (`popstate`)
 * - Hash / anchor link navigation (`#section`)
 * - Direct URL loads and page refreshes
 */
export function NavigationScrollManager() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const routeKey = search ? `${pathname}?${search}` : pathname;

  const isInitialMountRef = useRef(true);
  const isPopStateRef = useRef(false);
  const prevRouteKeyRef = useRef<string>(routeKey);

  // Track browser history back/forward so we do not override native restoration.
  useEffect(() => {
    const handlePopState = () => {
      isPopStateRef.current = true;
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Also reset to top when clicking an internal link to the current route without a hash.
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.hash) return;

      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        scrollToTopInstant();
      }
    };

    document.addEventListener("click", handleDocumentClick);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      prevRouteKeyRef.current = routeKey;
      return;
    }

    if (prevRouteKeyRef.current === routeKey) {
      return;
    }
    prevRouteKeyRef.current = routeKey;

    if (isPopStateRef.current) {
      isPopStateRef.current = false;
      return;
    }

    if (window.location.hash) {
      return;
    }

    scrollToTopInstant();

    // Guard against any deferred Next.js ScrollAndFocusHandler or Suspense layout shift.
    const rafId = window.requestAnimationFrame(() => {
      if (
        window.scrollY > 0 &&
        !window.location.hash &&
        !isPopStateRef.current
      ) {
        scrollToTopInstant();
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [routeKey]);

  return null;
}
