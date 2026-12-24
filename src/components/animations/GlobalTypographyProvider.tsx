"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { animate, useReducedMotion } from "motion/react";
import { BLUR_REVEAL_CONFIG } from "./blur-reveal-config";

const SKIP_ANCESTORS_SELECTOR = [
  "header",
  "nav",
  "button",
  "a",
  "form",
  "[role='tablist']",
  "[role='button']",
  "[aria-live]",
  "[aria-hidden='true']",
  "[data-blur-reveal='true']",
  "[data-no-blur-reveal='true']",
].join(", ");

const HEADING_TAGS = new Set(["H1", "H2", "H3", "H4"]);

/**
 * Centralized mount-only typography observer mounted in RootLayout.
 * Ensures any non-wrapped headings (h1-h4) and paragraphs (p) across all routes
 * and client-side navigations smoothly emerge with the global blur-to-focus
 * signature on mount without scroll triggers or React DOM reconciliation conflicts.
 */
export function GlobalTypographyProvider({
  children,
}: {
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const controlsList: Array<ReturnType<typeof animate>> = [];

    const revealElement = (el: HTMLElement, index: number) => {
      if (el.dataset.blurRevealed === "1") return;
      if (el.closest(SKIP_ANCESTORS_SELECTOR)) return;

      const text = (el.textContent ?? "").trim();
      if (!text) return;

      el.dataset.blurRevealed = "1";

      if (reduceMotion) {
        const ctrl = animate(
          el,
          { opacity: [0, 1] },
          { duration: 0.16, ease: "easeOut" }
        );
        controlsList.push(ctrl);
        return;
      }

      const isHeading = HEADING_TAGS.has(el.tagName);
      const preset = isHeading
        ? BLUR_REVEAL_CONFIG.heading
        : BLUR_REVEAL_CONFIG.paragraph;
      const baseDelay = isHeading
        ? BLUR_REVEAL_CONFIG.timing.sectionHeading
        : BLUR_REVEAL_CONFIG.timing.sectionBody;
      const staggerDelay = Math.min(index * 0.035, 0.35);

      const ctrl = animate(
        el,
        {
          opacity: [0, 1],
          filter: [`blur(${preset.initialBlur}px)`, "blur(0px)"],
          y: [preset.yOffset, 0],
        },
        {
          duration: preset.duration,
          delay: baseDelay + staggerDelay,
          ease: BLUR_REVEAL_CONFIG.easing as [number, number, number, number],
        }
      );

      ctrl.finished.then(
        () => {
          el.style.filter = "";
          el.style.transform = "";
          el.style.opacity = "";
        },
        () => {
          el.style.filter = "";
          el.style.transform = "";
          el.style.opacity = "";
        }
      );

      controlsList.push(ctrl);
    };

    const scanContainer = (container: ParentNode) => {
      const elements = container.querySelectorAll<HTMLElement>(
        "h1, h2, h3, h4, p"
      );
      let idx = 0;
      elements.forEach((el) => {
        if (el.dataset.blurRevealed !== "1" && !el.closest(SKIP_ANCESTORS_SELECTOR)) {
          revealElement(el, idx);
          idx += 1;
        }
      });
    };

    scanContainer(root);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLElement) {
            if (HEADING_TAGS.has(node.tagName) || node.tagName === "P") {
              revealElement(node, 0);
            }
            scanContainer(node);
          }
        }
      }
    });

    observer.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      for (const ctrl of controlsList) {
        ctrl.stop();
      }
    };
  }, [pathname, reduceMotion]);

  return (
    <>
      <noscript>
        <style>{`[data-blur-reveal], [data-blur-reveal] * { opacity: 1 !important; filter: none !important; transform: none !important; }`}</style>
      </noscript>
      <div ref={rootRef} className="contents">
        {children}
      </div>
    </>
  );
}
