"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  animate,
  stagger,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "motion/react";
import { EASE_EDITORIAL } from "./motion-tokens";

export type SplitTextMode = "words" | "chars" | "lines";
export type SplitTextTrigger = "inView" | "onLoad";
export type SplitTextElement =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "p"
  | "span"
  | "div";

export interface SplitTextProps {
  children: ReactNode;
  as?: SplitTextElement;
  mode?: SplitTextMode;
  trigger?: SplitTextTrigger;
  once?: boolean;
  delay?: number;
  duration?: number;
  staggerDuration?: number;
  y?: number;
  ease?: readonly [number, number, number, number];
  viewportAmount?: number;
  disabled?: boolean;
  className?: string;
  id?: string;
  style?: CSSProperties;
}

const DEFAULT_DEFAULTS: Record<
  SplitTextMode,
  { duration: number; stagger: number; y: number }
> = {
  words: { duration: 0.5, stagger: 0.045, y: 24 },
  chars: { duration: 0.5, stagger: 0.02, y: 15 },
  lines: { duration: 0.5, stagger: 0.09, y: 26 },
};

const VOID_TAGS = new Set([
  "BR",
  "HR",
  "IMG",
  "INPUT",
  "SVG",
  "WBR",
]);

const INTERACTIVE_SELECTOR = "a, button, input, select, textarea, [tabindex]";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function buildWordNodes(
  node: Node,
  splitChars: boolean,
  targets: HTMLElement[],
  inlineParent: HTMLElement | null = null
): Node[] {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent ?? "";
    if (!text) return [];

    // Preserve whitespace tokens as normal text nodes for natural wrapping
    const tokens = text.split(/(\s+)/);
    const result: Node[] = [];

    for (const token of tokens) {
      if (!token) continue;

      if (/^\s+$/.test(token)) {
        result.push(document.createTextNode(" "));
        continue;
      }

      if (splitChars) {
        const wordWrap = document.createElement("span");
        wordWrap.dataset.split = "word-wrap";
        wordWrap.style.display = "inline-block";
        wordWrap.style.whiteSpace = "nowrap";

        for (const char of Array.from(token)) {
          const charSpan = document.createElement("span");
          charSpan.dataset.split = "char";
          charSpan.style.display = "inline-block";
          charSpan.textContent = char;
          wordWrap.appendChild(charSpan);
          targets.push(charSpan);
        }

        result.push(wordWrap);
      } else {
        const wordSpan = document.createElement("span");
        wordSpan.dataset.split = "word";
        wordSpan.style.display = "inline-block";
        if (inlineParent) {
          wordSpan.dataset.inlineOwner = "1";
        }
        wordSpan.textContent = token;
        targets.push(wordSpan);
        result.push(wordSpan);
      }
    }

    return result;
  }

  if (node.nodeType === Node.ELEMENT_NODE) {
    const el = node as HTMLElement;

    if (VOID_TAGS.has(el.tagName)) {
      const clone = el.cloneNode(true) as HTMLElement;
      if (el.tagName === "BR") {
        clone.dataset.splitBr = "1";
      }
      return [clone];
    }

    const clone = el.cloneNode(false) as HTMLElement;
    const childNodes = Array.from(el.childNodes);
    for (const child of childNodes) {
      const built = buildWordNodes(child, splitChars, targets, el);
      for (const b of built) {
        clone.appendChild(b);
      }
    }
    return [clone];
  }

  return [];
}

function splitElementIntoWordsOrChars(
  container: HTMLElement,
  mode: "words" | "chars"
): HTMLElement[] {
  const targets: HTMLElement[] = [];
  const splitChars = mode === "chars";
  const fragment = document.createDocumentFragment();

  for (const child of Array.from(container.childNodes)) {
    const built = buildWordNodes(child, splitChars, targets);
    for (const b of built) {
      fragment.appendChild(b);
    }
  }

  container.replaceChildren(fragment);
  return targets;
}

interface WordEntry {
  word: HTMLElement;
  inlineAncestors: HTMLElement[];
  breakBefore: boolean;
}

function collectWordEntries(
  node: Node,
  ancestors: HTMLElement[],
  entries: WordEntry[],
  pendingBreak: { value: boolean }
): void {
  if (node.nodeType === Node.ELEMENT_NODE) {
    const el = node as HTMLElement;
    if (el.dataset.split === "word") {
      entries.push({
        word: el,
        inlineAncestors: ancestors,
        breakBefore: pendingBreak.value,
      });
      pendingBreak.value = false;
      return;
    }

    if (el.tagName === "BR" || el.dataset.splitBr === "1") {
      pendingBreak.value = true;
      return;
    }

    const nextAncestors = [...ancestors, el];
    for (const child of Array.from(el.childNodes)) {
      collectWordEntries(child, nextAncestors, entries, pendingBreak);
    }
  }
}

function splitElementIntoLines(container: HTMLElement): HTMLElement[] {
  // First split into words so we can measure each word's visual line position
  splitElementIntoWordsOrChars(container, "words");

  const entries: WordEntry[] = [];
  collectWordEntries(container, [], entries, { value: false });

  if (entries.length === 0) return [];

  // Batch-read all bounding rects before mutating the DOM
  const tops = entries.map((entry) => entry.word.getBoundingClientRect().top);

  const lines: WordEntry[][] = [];
  let currentLine: WordEntry[] = [];
  let currentTop = tops[0];

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const top = tops[i];
    const startsNewLine =
      i > 0 && (entry.breakBefore || Math.abs(top - currentTop) > 4);

    if (startsNewLine && currentLine.length > 0) {
      lines.push(currentLine);
      currentLine = [];
      currentTop = top;
    }

    currentLine.push(entry);
  }

  if (currentLine.length > 0) {
    lines.push(currentLine);
  }

  const lineElements: HTMLElement[] = [];
  const fragment = document.createDocumentFragment();

  for (const lineEntries of lines) {
    const lineSpan = document.createElement("span");
    lineSpan.dataset.split = "line";
    lineSpan.style.display = "block";

    // Map original inline ancestor -> cloned inline node within this line
    let activeChain: Array<{ source: HTMLElement; clone: HTMLElement }> = [];

    for (let idx = 0; idx < lineEntries.length; idx++) {
      const entry = lineEntries[idx];

      if (idx > 0) {
        lineSpan.appendChild(document.createTextNode(" "));
      }

      const ancestors = entry.inlineAncestors;
      if (ancestors.length === 0) {
        activeChain = [];
        lineSpan.appendChild(document.createTextNode(entry.word.textContent ?? ""));
      } else {
        // Reuse matching prefix of inline ancestors so consecutive words share the same inline element
        let commonLen = 0;
        while (
          commonLen < activeChain.length &&
          commonLen < ancestors.length &&
          activeChain[commonLen].source === ancestors[commonLen]
        ) {
          commonLen++;
        }

        activeChain = activeChain.slice(0, commonLen);
        let parentTarget: HTMLElement =
          commonLen > 0 ? activeChain[commonLen - 1].clone : lineSpan;

        for (let a = commonLen; a < ancestors.length; a++) {
          const sourceEl = ancestors[a];
          const clonedEl = sourceEl.cloneNode(false) as HTMLElement;
          parentTarget.appendChild(clonedEl);
          activeChain.push({ source: sourceEl, clone: clonedEl });
          parentTarget = clonedEl;
        }

        parentTarget.appendChild(
          document.createTextNode(entry.word.textContent ?? "")
        );
      }
    }

    lineElements.push(lineSpan);
    fragment.appendChild(lineSpan);
  }

  container.replaceChildren(fragment);
  return lineElements;
}

function setInitialHiddenState(targets: HTMLElement[], yOffset: number): void {
  for (const el of targets) {
    el.style.opacity = "0";
    el.style.transform = `translateY(${yOffset}px)`;
    el.style.willChange = "transform, opacity";
  }
}

function clearInlineAnimationStyles(targets: HTMLElement[]): void {
  for (const el of targets) {
    el.style.opacity = "1";
    el.style.transform = "none";
    el.style.willChange = "auto";
  }
}

/**
 * Motion.dev-inspired split-text reveal component supporting words, chars, and lines
 * with font-ready measurement, resize recalculation, inline formatting preservation,
 * and full reduced-motion & accessibility compliance.
 */
export function SplitText({
  children,
  as: Tag = "div",
  mode = "words",
  trigger = "inView",
  once = true,
  delay = 0,
  duration,
  staggerDuration,
  y,
  ease = EASE_EDITORIAL,
  viewportAmount = 0.15,
  disabled = false,
  className,
  id,
  style,
}: SplitTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const hostRef = useRef<HTMLElement>(null);
  const splitRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedOnceRef = useRef(false);
  const lastPlainTextRef = useRef<string | null>(null);

  const defaults = DEFAULT_DEFAULTS[mode];
  const resolvedDuration = duration ?? defaults.duration;
  const resolvedStagger = staggerDuration ?? defaults.stagger;
  const resolvedY = y ?? defaults.y;
  const isDisabled = disabled || Boolean(shouldReduceMotion);

  useIsomorphicLayoutEffect(() => {
    const host = hostRef.current;
    const container = splitRef.current;
    if (!host || !container || isDisabled) return;

    const originalHTML = container.innerHTML;
    const hasInteractive = Boolean(container.querySelector(INTERACTIVE_SELECTOR));
    const plainText = (container.textContent ?? "").replace(/\s+/g, " ").trim();

    if (
      once &&
      hasAnimatedOnceRef.current &&
      lastPlainTextRef.current === plainText
    ) {
      return;
    }

    lastPlainTextRef.current = plainText;
    const hadAriaLabel = host.hasAttribute("aria-label");
    const prevAriaLabel = host.getAttribute("aria-label");

    if (!hasInteractive && plainText && !hadAriaLabel) {
      host.setAttribute("aria-label", plainText);
      container.setAttribute("aria-hidden", "true");
    }

    let cancelled = false;
    let hasAnimated = false;
    let targets: HTMLElement[] = [];
    let activeControls: AnimationPlaybackControls | null = null;
    let intersectionObserver: IntersectionObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let resizeRaf = 0;
    let lastWidth = host.getBoundingClientRect().width;

    const runEnterAnimation = () => {
      if (cancelled || targets.length === 0) return;
      if (once && hasAnimated) return;

      hasAnimated = true;
      hasAnimatedOnceRef.current = true;
      activeControls?.stop();

      activeControls = animate(
        targets,
        { opacity: 1, y: 0 },
        {
          duration: resolvedDuration,
          delay: stagger(resolvedStagger, { startDelay: delay }),
          ease: ease as [number, number, number, number],
        }
      );

      activeControls.finished.then(
        () => {
          if (!cancelled) {
            clearInlineAnimationStyles(targets);
          }
        },
        () => {
          // Animation stopped or cancelled; ensure text never stays stuck invisible
          if (!cancelled && hasAnimated) {
            clearInlineAnimationStyles(targets);
          }
        }
      );
    };

    const prepareTargets = (keepVisible: boolean) => {
      if (cancelled) return;

      container.innerHTML = originalHTML;
      targets =
        mode === "lines"
          ? splitElementIntoLines(container)
          : splitElementIntoWordsOrChars(container, mode);

      if (targets.length === 0) return;

      if (keepVisible) {
        clearInlineAnimationStyles(targets);
      } else {
        setInitialHiddenState(targets, resolvedY);
      }
    };

    const setupObservers = () => {
      if (cancelled) return;

      if (trigger === "onLoad") {
        // Trigger on next frame so initial hidden state is painted cleanly
        requestAnimationFrame(() => {
          if (!cancelled) runEnterAnimation();
        });
      } else if (typeof IntersectionObserver !== "undefined") {
        intersectionObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                runEnterAnimation();
                if (once) {
                  intersectionObserver?.disconnect();
                }
              } else if (!once && hasAnimated) {
                hasAnimated = false;
                activeControls?.stop();
                setInitialHiddenState(targets, resolvedY);
              }
            }
          },
          { threshold: viewportAmount }
        );
        intersectionObserver.observe(host);
      } else {
        // Fallback if IntersectionObserver is unavailable
        runEnterAnimation();
      }

      if (mode === "lines" && typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver((entries) => {
          const entry = entries[0];
          if (!entry) return;
          const nextWidth = entry.contentRect.width;
          if (Math.abs(nextWidth - lastWidth) <= 1) return;
          lastWidth = nextWidth;

          cancelAnimationFrame(resizeRaf);
          resizeRaf = requestAnimationFrame(() => {
            if (cancelled) return;
            activeControls?.stop();
            prepareTargets(hasAnimated);
          });
        });
        resizeObserver.observe(host);
      }
    };

    try {
      if (mode === "lines") {
        // Prevent layout/flash before fonts settle for accurate line wrapping
        container.style.opacity = "0";
        const fontsReady =
          typeof document !== "undefined" && document.fonts?.ready
            ? document.fonts.ready
            : Promise.resolve();

        fontsReady
          .catch(() => undefined)
          .then(() => {
            if (cancelled) return;
            prepareTargets(false);
            container.style.opacity = "1";
            setupObservers();
          });
      } else {
        prepareTargets(false);
        setupObservers();
      }
    } catch {
      // Fail-safe: never leave text invisible if splitting fails
      container.style.opacity = "1";
      container.innerHTML = originalHTML;
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(resizeRaf);
      activeControls?.stop();
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();

      container.style.opacity = "";
      container.innerHTML = originalHTML;
      container.removeAttribute("aria-hidden");

      if (!hadAriaLabel) {
        host.removeAttribute("aria-label");
      } else if (prevAriaLabel !== null) {
        host.setAttribute("aria-label", prevAriaLabel);
      }
    };
  }, [
    isDisabled,
    mode,
    trigger,
    once,
    delay,
    resolvedDuration,
    resolvedStagger,
    resolvedY,
    ease,
    viewportAmount,
    children,
  ]);

  const Component = Tag as React.ElementType;

  return (
    <Component ref={hostRef} id={id} className={className} style={style}>
      <span ref={splitRef} className="inline">
        {children}
      </span>
    </Component>
  );
}
