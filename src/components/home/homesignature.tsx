"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Caveat } from "next/font/google";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";

import { PRODUCTS, PROJECTS } from "@/lib/furnituno-data";
import { PROJECT_IMAGE_OVERRIDES } from "@/lib/furnituno-project-images";
import type { ProductItem } from "@/types/furnituno";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

const SIGNATURE_SLUGS = [
  "the-57-sofa",
  "arya",
  "rico-divan",
  "ray",
  "eden-rock",
  "tami",
  "nara",
  "baxter-greta-chair",
  "albero",
  "baxter-so-soft",
] as const;

const CARD_PITCH = 164;
const AUTO_SCROLL_SPEED_DESKTOP_U = 38; // calm sculptural glide (right -> left)
const AUTO_SCROLL_SPEED_MOBILE_U = 30; // calmer editorial glide on touch screens
const MOMENTUM_DECAY_PER_SEC = 0.05; // ~95% decay per second
const DRAG_THRESHOLD_PX = 6;

/**
 * Multi-stop eased horizontal alpha mask (smoothstep curve) so moving cards
 * dissolve into the section background with zero visible seam in both light
 * and dark themes.
 */
function buildHorizontalFadeMask(fadePercent: number): string {
  const f = fadePercent;
  const stops: Array<[number, number]> = [
    [0, 0],
    [0.14, 0.03],
    [0.28, 0.1],
    [0.42, 0.22],
    [0.56, 0.4],
    [0.7, 0.62],
    [0.82, 0.81],
    [0.92, 0.94],
    [1, 1],
  ];

  const left = stops.map(
    ([t, a]) =>
      `rgba(0, 0, 0, ${a}) ${(t * f).toFixed(2)}%`
  );
  const right = [...stops]
    .reverse()
    .map(
      ([t, a]) =>
        `rgba(0, 0, 0, ${a}) ${(100 - t * f).toFixed(2)}%`
    );

  return `linear-gradient(to right, ${left.join(", ")}, ${right.join(", ")})`;
}

const EDGE_MASK_DESKTOP = buildHorizontalFadeMask(1.4);
const EDGE_MASK_TABLET = buildHorizontalFadeMask(1.8);
const EDGE_MASK_MOBILE = buildHorizontalFadeMask(2);

interface SignatureCardData {
  id: string;
  title: string;
  image: string;
  href: string;
  ariaLabel: string;
}

interface CurveProfile {
  refWidth: number;
  centerX: number;
  halfSpan: number;
  cyBase: number;
}

const DESKTOP_PROFILE: CurveProfile = {
  refWidth: 1440,
  centerX: 720,
  halfSpan: 650,
  cyBase: 672,
};

const TABLET_PROFILE: CurveProfile = {
  refWidth: 860,
  centerX: 430,
  halfSpan: 416,
  cyBase: 250,
};

const MOBILE_PROFILE: CurveProfile = {
  refWidth: 520,
  centerX: 260,
  halfSpan: 254,
  cyBase: 165,
};

function wrapSigned(value: number, period: number): number {
  const mod = ((value % period) + period) % period;
  return mod > period / 2 ? mod - period : mod;
}

function buildRoundedQuadPath(
  w: number,
  hL: number,
  hR: number,
  maxH: number,
  radiusPx: number
): string {
  const p0 = { x: 0, y: (maxH - hL) / 2 };
  const p1 = { x: w, y: (maxH - hR) / 2 };
  const p2 = { x: w, y: (maxH + hR) / 2 };
  const p3 = { x: 0, y: (maxH + hL) / 2 };
  const pts = [p0, p1, p2, p3];
  const r = Math.min(radiusPx, w * 0.25, hL * 0.25, hR * 0.25);

  const segments: string[] = [];
  for (let i = 0; i < 4; i++) {
    const prev = pts[(i + 3) % 4];
    const curr = pts[i];
    const next = pts[(i + 1) % 4];

    const vInX = prev.x - curr.x;
    const vInY = prev.y - curr.y;
    const lenIn = Math.hypot(vInX, vInY) || 1;

    const vOutX = next.x - curr.x;
    const vOutY = next.y - curr.y;
    const lenOut = Math.hypot(vOutX, vOutY) || 1;

    const sx = curr.x + (vInX / lenIn) * r;
    const sy = curr.y + (vInY / lenIn) * r;
    const ex = curr.x + (vOutX / lenOut) * r;
    const ey = curr.y + (vOutY / lenOut) * r;

    segments.push(
      `${i === 0 ? "M" : "L"} ${sx.toFixed(2)} ${sy.toFixed(2)} Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${ex.toFixed(2)} ${ey.toFixed(2)}`
    );
  }
  segments.push("Z");
  return segments.join(" ");
}

function getBestCoverImage(product: ProductItem): string {
  const coverIdx = product.galleryFits?.findIndex((fit) => fit === "cover") ?? -1;
  if (coverIdx >= 0 && product.gallery?.[coverIdx]) {
    return product.gallery[coverIdx];
  }
  return product.hoverImage || product.studioImage || product.image;
}

function selectSignatureCards(): SignatureCardData[] {
  const bySlug = new Map(PRODUCTS.map((p) => [p.slug, p]));
  const picked: ProductItem[] = [];

  for (const slug of SIGNATURE_SLUGS) {
    const found = bySlug.get(slug);
    if (found) picked.push(found);
  }

  if (picked.length < 10) {
    for (const product of PRODUCTS) {
      if (picked.length >= 10) break;
      if (!picked.some((item) => item.slug === product.slug)) {
        picked.push(product);
      }
    }
  }

  const productCards = picked.slice(0, 10).map((product) => ({
    id: `product-${product.slug}`,
    title: product.name,
    image: getBestCoverImage(product),
    href: `/products/${product.slug}`,
    ariaLabel: `${product.name} — ${product.category}`,
  }));
  const projectCards = PROJECTS.filter((project) => project.featuredOnHome).map(
    (project) => ({
      id: `project-${project.slug}`,
      title: project.title,
      image: PROJECT_IMAGE_OVERRIDES[project.slug] ?? project.image,
      href: `/our-projects/${project.slug}`,
      ariaLabel: `View project: ${project.title}`,
    })
  );

  return [...productCards, ...projectCards];
}

function SignatureCardTile({
  item,
  isMobile,
  cardRef,
  shouldSuppressClick,
}: {
  item: SignatureCardData;
  isMobile: boolean;
  cardRef: React.Ref<HTMLAnchorElement>;
  shouldSuppressClick: () => boolean;
}) {
  return (
    <Link
      ref={cardRef}
      href={item.href}
      onClick={(event) => {
        if (shouldSuppressClick()) {
          event.preventDefault();
        }
      }}
      draggable={false}
      aria-label={item.ariaLabel}
      className="group absolute left-0 top-0 block select-none focus:outline-none"
    >
      <div className="relative h-full w-full overflow-hidden bg-[#F4EEEA] dark:bg-[#24201c] transition-colors">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes={
            isMobile
              ? "(max-width: 767px) 160px, 220px"
              : "(max-width: 1279px) 220px, 280px"
          }
          quality={85}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2E1A12]/55 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90 motion-reduce:transition-none" />

        {/* Frosted round indicator at bottom-left + hover piece title */}
        <div
          className="pointer-events-none absolute flex items-center gap-1.5 sm:gap-2"
          style={{
            bottom: isMobile ? "8px" : "calc(var(--u) * 14)",
            left: isMobile ? "8px" : "calc(var(--u) * 14)",
            right: isMobile ? "8px" : "calc(var(--u) * 14)",
          }}
        >
          <span
            className="inline-flex shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/25 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-105 group-hover:border-[#A56247] group-hover:bg-[#A56247] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            style={{
              width: isMobile ? "22px" : "max(26px, calc(var(--u) * 32))",
              height: isMobile ? "22px" : "max(26px, calc(var(--u) * 32))",
            }}
          >
            <ArrowUpRight
              className={
                isMobile
                  ? "h-3 w-3"
                  : "h-[max(13px,calc(var(--u)*15))] w-[max(13px,calc(var(--u)*15))]"
              }
              strokeWidth={2}
            />
          </span>

          <span
            className="truncate rounded-full bg-white/20 px-2.5 py-0.5 font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
            style={{
              fontSize: isMobile ? "10.5px" : "max(11px, calc(var(--u) * 12))",
            }}
          >
            {item.title}
          </span>
        </div>

        {/* Accessible inner focus indicator (not clipped by outer path) */}
        <span className="pointer-events-none absolute inset-0 rounded-[15px] ring-2 ring-inset ring-white/0 transition-all group-focus-visible:ring-white/95" />
      </div>
    </Link>
  );
}
export default function Homesignature() {
  const cards = useMemo(() => selectSignatureCards(), []);

  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const mobileStageRef = useRef<HTMLDivElement>(null);
  const desktopBandRef = useRef<HTMLDivElement>(null);
  const mobileBandRef = useRef<HTMLDivElement>(null);
  const desktopCardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const mobileCardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const headlineLine1Ref = useRef<HTMLSpanElement>(null);
  const headlineLine2Ref = useRef<HTMLSpanElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const cardRowDesktopWrapRef = useRef<HTMLDivElement>(null);
  const doodleSlashRef = useRef<SVGSVGElement>(null);
  const noteRightRef = useRef<HTMLDivElement>(null);
  const arrowRightRef = useRef<SVGSVGElement>(null);

  const mobileBadgeRef = useRef<HTMLDivElement>(null);
  const mobileHeadline1Ref = useRef<HTMLSpanElement>(null);
  const mobileHeadline2Ref = useRef<HTMLSpanElement>(null);
  const mobileSublineRef = useRef<HTMLParagraphElement>(null);
  const mobileCtaRef = useRef<HTMLDivElement>(null);
  const mobileNoteRef = useRef<HTMLDivElement>(null);
  const mobileArrowRef = useRef<SVGSVGElement>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [isTabletMask, setIsTabletMask] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isPausedRef = useRef(false);
  const suppressClickRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const tabletQuery = window.matchMedia("(min-width: 768px) and (max-width: 1023px)");
    const sync = () => setIsTabletMask(tabletQuery.matches);
    sync();
    tabletQuery.addEventListener("change", sync);
    return () => tabletQuery.removeEventListener("change", sync);
  }, []);

  // One-time choreographed Web Animations entrance on scroll into view
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCompactViewport = window.matchMedia("(max-width: 1023px)").matches;
    const activeSvgs = isCompactViewport
      ? [mobileArrowRef.current]
      : [doodleSlashRef.current, arrowRightRef.current];
    const strokePaths = activeSvgs.flatMap((svg) =>
      svg ? Array.from(svg.querySelectorAll<SVGGeometryElement>("[data-draw-stroke]")) : []
    );

    if (reduced) {
      strokePaths.forEach((path) => {
        path.style.strokeDasharray = "";
        path.style.strokeDashoffset = "0";
      });
      return;
    }

    const hideInitially = (el: Element | null) => {
      if (el instanceof HTMLElement) {
        el.style.opacity = "0";
      }
    };

    const entranceTargets = isCompactViewport
      ? [
          mobileBadgeRef.current,
          mobileHeadline1Ref.current,
          mobileHeadline2Ref.current,
          mobileSublineRef.current,
          mobileBandRef.current,
          mobileCtaRef.current,
          mobileNoteRef.current,
        ]
      : [
          headlineLine1Ref.current,
          headlineLine2Ref.current,
          sublineRef.current,
          cardRowDesktopWrapRef.current,
          noteRightRef.current,
        ];

    entranceTargets.forEach(hideInitially);

    strokePaths.forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
    });

    const runAnimation = (
      el: Element | null,
      keyframes: Keyframe[],
      options: KeyframeAnimationOptions
    ) => {
      if (!el) return;
      el.animate(keyframes, { fill: "both", ...options });
    };

    const playEntrance = () => {
      const easeOut = "cubic-bezier(0.22, 1, 0.36, 1)";
      const easePop = "cubic-bezier(0.34, 1.42, 0.64, 1)";

      if (isCompactViewport) {
        // GPU-friendly transforms & opacity only on mobile/tablet (no text blur repaints)
        runAnimation(
          mobileBadgeRef.current,
          [
            { opacity: 0, transform: "scale(0.9) translateY(8px)" },
            { opacity: 1, transform: "scale(1) translateY(0)" },
          ],
          { duration: 460, delay: 40, easing: easePop }
        );
        runAnimation(
          mobileHeadline1Ref.current,
          [
            { opacity: 0, transform: "translateY(20px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 600, delay: 100, easing: easeOut }
        );
        runAnimation(
          mobileHeadline2Ref.current,
          [
            { opacity: 0, transform: "translateY(22px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 620, delay: 180, easing: easeOut }
        );
        runAnimation(
          mobileSublineRef.current,
          [
            { opacity: 0, transform: "translateY(14px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 540, delay: 260, easing: easeOut }
        );
        runAnimation(
          mobileBandRef.current,
          [
            { opacity: 0, transform: "translateY(26px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 680, delay: 320, easing: easeOut }
        );
        runAnimation(
          mobileCtaRef.current,
          [
            { opacity: 0, transform: "scale(0.9)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          { duration: 500, delay: 420, easing: easePop }
        );
        runAnimation(
          mobileNoteRef.current,
          [{ opacity: 0 }, { opacity: 1 }],
          { duration: 460, delay: 520, easing: easeOut }
        );
        if (mobileArrowRef.current) {
          mobileArrowRef.current
            .querySelectorAll<SVGGeometryElement>("[data-draw-stroke]")
            .forEach((path, idx) => {
              const len = path.getTotalLength();
              path.animate(
                [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
                {
                  duration: 420,
                  delay: 500 + idx * 140,
                  easing: easeOut,
                  fill: "both",
                }
              );
            });
        }
        return;
      }

      // Desktop choreographed Web Animations sequence
      runAnimation(
        headlineLine1Ref.current,
        [
          { opacity: 0, transform: "translateY(28px)", filter: "blur(10px)" },
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        ],
        { duration: 720, delay: 80, easing: easeOut }
      );

      runAnimation(
        headlineLine2Ref.current,
        [
          { opacity: 0, transform: "translateY(30px)", filter: "blur(10px)" },
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        ],
        { duration: 720, delay: 170, easing: easeOut }
      );

      runAnimation(
        sublineRef.current,
        [
          { opacity: 0, transform: "translateY(18px)", filter: "blur(6px)" },
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        ],
        { duration: 640, delay: 270, easing: easeOut }
      );

      runAnimation(
        cardRowDesktopWrapRef.current,
        [
          { opacity: 0, transform: "translateY(36px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 760, delay: 340, easing: easeOut }
      );

      const drawGroup = (svg: SVGSVGElement | null, baseDelay: number, stepDelay: number) => {
        if (!svg) return;
        svg
          .querySelectorAll<SVGGeometryElement>("[data-draw-stroke]")
          .forEach((path, idx) => {
            const len = path.getTotalLength();
            path.animate(
              [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
              {
                duration: idx === 0 ? 520 : 280,
                delay: baseDelay + idx * stepDelay,
                easing: easeOut,
                fill: "both",
              }
            );
          });
      };

      drawGroup(doodleSlashRef.current, 500, 120);
      drawGroup(arrowRightRef.current, 580, 260);

      runAnimation(
        noteRightRef.current,
        [
          { opacity: 0, transform: "rotate(16deg) translateY(8px)" },
          { opacity: 1, transform: "rotate(16deg) translateY(0)" },
        ],
        { duration: 520, delay: 540, easing: easeOut }
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          playEntrance();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Curved cylinder carousel loop with visibility gating + 1:1 drag & momentum
  useEffect(() => {
    const section = sectionRef.current;
    const compactQuery = window.matchMedia("(max-width: 1023px)");
    const tabletQuery = window.matchMedia("(min-width: 768px) and (max-width: 1023px)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let lastClockMs = performance.now();
    let scrollU = 0;
    let momentumU = 0;
    let rafId = 0;
    let isInView = true;
    let needsRender = true;
    let lastRenderedScrollU = Number.NaN;
    let lastRenderedWidth = -1;
    let lastRenderedHeight = -1;

    let pointerDown = false;
    let dragging = false;
    let activePointerId: number | null = null;
    let dragStartX = 0;
    let dragStartScrollU = 0;
    let lastPointerX = 0;
    let lastPointerMs = 0;
    let velocityU = 0;

    const totalLoop = cards.length * CARD_PITCH;

    const getActiveSurface = () => {
      const isCompact = compactQuery.matches;
      const isTablet = tabletQuery.matches;
      const profile = isCompact
        ? isTablet
          ? TABLET_PROFILE
          : MOBILE_PROFILE
        : DESKTOP_PROFILE;

      return {
        isCompact,
        profile,
        stageEl: isCompact ? mobileStageRef.current : desktopStageRef.current,
        bandEl: isCompact ? mobileBandRef.current : desktopBandRef.current,
        cardEls: isCompact ? mobileCardRefs.current : desktopCardRefs.current,
      };
    };

    const getUPx = (stageEl: HTMLElement | null, refWidth: number) => {
      if (!stageEl) return 1;
      const w = stageEl.clientWidth;
      return w > 0 ? w / refWidth : 1;
    };

    const renderCarousel = (force = false) => {
      const { profile, stageEl, cardEls, isCompact } = getActiveSurface();
      if (!stageEl) return;

      const stageW = stageEl.clientWidth;
      const stageH = stageEl.clientHeight;
      if (
        !force &&
        scrollU === lastRenderedScrollU &&
        stageW === lastRenderedWidth &&
        stageH === lastRenderedHeight
      ) {
        return;
      }

      lastRenderedScrollU = scrollU;
      lastRenderedWidth = stageW;
      lastRenderedHeight = stageH;

      const uPx = getUPx(stageEl, profile.refWidth);
      const { centerX, halfSpan } = profile;
      const cyBase = isCompact ? stageH / 2 / uPx : profile.cyBase;

      for (let i = 0; i < cards.length; i++) {
        const cardEl = cardEls[i];
        if (!cardEl) continue;

        // Sweeping concave cylinder perspective (compact receding center -> tall flared wings)
        const t = wrapSigned(i * CARD_PITCH - scrollU, totalLoop);
        const s = t / halfSpan;
        const x = centerX + t * (1 + 0.24 * s * s);
        const d = Math.abs(x - centerX) / halfSpan;
        const dClamped = Math.min(d, 1.15);
        const wU = 132 + 108 * Math.pow(dClamped, 1.85);

        const xL = x - wU / 2;
        const xR = x + wU / 2;
        const qL = Math.min(Math.abs(xL - centerX) / halfSpan, 1.15);
        const qR = Math.min(Math.abs(xR - centerX) / halfSpan, 1.15);

        const hLU = 192 + 258 * Math.pow(qL, 1.95);
        const hRU = 192 + 258 * Math.pow(qR, 1.95);
        const cyU = cyBase;
        const cornerPx = (10 + 9 * Math.min(d, 1.1)) * uPx;

        const wPx = wU * uPx;
        const hLPx = hLU * uPx;
        const hRPx = hRU * uPx;
        const maxHPx = Math.max(hLPx, hRPx);
        const leftPx = x * uPx - wPx / 2;
        const topPx = cyU * uPx - maxHPx / 2;

        const offscreen = x + wU < -160 || x - wU > profile.refWidth + 160;
        cardEl.style.visibility = offscreen ? "hidden" : "visible";
        cardEl.style.width = `${wPx.toFixed(2)}px`;
        cardEl.style.height = `${maxHPx.toFixed(2)}px`;
        cardEl.style.transform = `translate3d(${leftPx.toFixed(2)}px, ${topPx.toFixed(2)}px, 0)`;
        cardEl.style.zIndex = `${Math.round(50 - d * 20)}`;

        const clipTarget = cardEl.firstElementChild as HTMLElement | null;
        if (clipTarget) {
          clipTarget.style.clipPath = `path('${buildRoundedQuadPath(wPx, hLPx, hRPx, maxHPx, cornerPx)}')`;
        }
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const { bandEl } = getActiveSurface();
      if (!bandEl) return;

      pointerDown = true;
      dragging = false;
      activePointerId = event.pointerId;
      dragStartX = event.clientX;
      dragStartScrollU = scrollU;
      lastPointerX = event.clientX;
      lastPointerMs = performance.now();
      velocityU = 0;
      momentumU = 0;
      suppressClickRef.current = false;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!pointerDown) return;
      const { bandEl, stageEl, profile } = getActiveSurface();
      const uPx = getUPx(stageEl, profile.refWidth);

      const deltaPx = event.clientX - dragStartX;
      if (!dragging && Math.abs(deltaPx) > DRAG_THRESHOLD_PX) {
        dragging = true;
        suppressClickRef.current = true;
        if (bandEl) {
          bandEl.dataset.dragging = "true";
          if (activePointerId !== null && !bandEl.hasPointerCapture(activePointerId)) {
            bandEl.setPointerCapture(activePointerId);
          }
        }
      }

      if (!dragging) return;

      const nowMs = performance.now();
      const dtSec = (nowMs - lastPointerMs) / 1000;
      if (dtSec > 0.001) {
        const instantVel = -((event.clientX - lastPointerX) / uPx) / dtSec;
        velocityU = velocityU * 0.35 + instantVel * 0.65;
      }

      lastPointerX = event.clientX;
      lastPointerMs = nowMs;
      scrollU = dragStartScrollU - deltaPx / uPx;
      renderCarousel();
    };

    const finishDrag = (event: PointerEvent) => {
      if (!pointerDown) return;
      const { bandEl } = getActiveSurface();

      pointerDown = false;
      if (dragging) {
        momentumU = Math.max(-2400, Math.min(2400, velocityU));
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }

      dragging = false;
      activePointerId = null;
      if (bandEl) {
        delete bandEl.dataset.dragging;
        if (bandEl.hasPointerCapture(event.pointerId)) {
          bandEl.releasePointerCapture(event.pointerId);
        }
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      scrollU += event.key === "ArrowRight" ? CARD_PITCH : -CARD_PITCH;
      renderCarousel();
    };

    const attachBandListeners = (bandEl: HTMLDivElement | null) => {
      if (!bandEl) return () => {};
      bandEl.addEventListener("pointerdown", onPointerDown);
      bandEl.addEventListener("pointermove", onPointerMove);
      bandEl.addEventListener("pointerup", finishDrag);
      bandEl.addEventListener("pointercancel", finishDrag);
      bandEl.addEventListener("keydown", onKeyDown);
      return () => {
        bandEl.removeEventListener("pointerdown", onPointerDown);
        bandEl.removeEventListener("pointermove", onPointerMove);
        bandEl.removeEventListener("pointerup", finishDrag);
        bandEl.removeEventListener("pointercancel", finishDrag);
        bandEl.removeEventListener("keydown", onKeyDown);
      };
    };

    const detachDesktop = attachBandListeners(desktopBandRef.current);
    const detachMobile = attachBandListeners(mobileBandRef.current);

    const handleResize = () => {
      needsRender = true;
      renderCarousel(true);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (desktopStageRef.current) resizeObserver.observe(desktopStageRef.current);
    if (mobileStageRef.current) resizeObserver.observe(mobileStageRef.current);

    compactQuery.addEventListener("change", handleResize);
    tabletQuery.addEventListener("change", handleResize);

    let visibilityObserver: IntersectionObserver | null = null;
    if (section) {
      visibilityObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          isInView = visible;
          if (visible) {
            lastClockMs = performance.now();
            needsRender = true;
          }
        },
        { rootMargin: "120px 0px" }
      );
      visibilityObserver.observe(section);
    }

    const tick = () => {
      const nowMs = performance.now();
      const dt = Math.min(Math.max((nowMs - lastClockMs) / 1000, 0), 0.05);
      lastClockMs = nowMs;

      if (isInView && !dragging) {
        const shouldAutoScroll = !isPausedRef.current && !reducedQuery.matches;
        if (shouldAutoScroll) {
          const speed = compactQuery.matches
            ? AUTO_SCROLL_SPEED_MOBILE_U
            : AUTO_SCROLL_SPEED_DESKTOP_U;
          scrollU += speed * dt;
          needsRender = true;
        }
        if (Math.abs(momentumU) > 0.5) {
          scrollU += momentumU * dt;
          momentumU *= Math.pow(MOMENTUM_DECAY_PER_SEC, dt);
          needsRender = true;
        } else {
          momentumU = 0;
        }
      }

      if (needsRender) {
        renderCarousel();
        needsRender = false;
      }

      rafId = requestAnimationFrame(tick);
    };

    renderCarousel(true);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver?.disconnect();
      compactQuery.removeEventListener("change", handleResize);
      tabletQuery.removeEventListener("change", handleResize);
      detachDesktop();
      detachMobile();
    };
  }, [cards.length]);

  const shouldSuppressClick = () => suppressClickRef.current;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="signature-collection-heading"
      className="relative w-full overflow-hidden bg-white dark:bg-[#151311] transition-colors duration-200"
      style={{ containerType: "inline-size" }}
    >
      {/* DESKTOP STAGE (1024px+): 1440 x 964 frame units */}
      <div className="hidden lg:block">
        <div
          ref={desktopStageRef}
          className="relative mx-auto overflow-hidden"
          style={
            {
              "--u": "min(calc(100cqw / 1440), 1px)",
              width: "calc(var(--u) * 1440)",
              height: "calc(var(--u) * 964)",
            } as React.CSSProperties
          }
        >
          {/* 2-line blurred rise headline */}
          <h2
            id="signature-collection-heading"
            className="font-heading absolute inset-x-0 text-center font-bold text-[#151311] dark:text-[#f4efe8]"
            style={{
              top: "calc(var(--u) * 121)",
              fontSize: "calc(var(--u) * 88)",
              lineHeight: "calc(var(--u) * 92)",
            }}
          >
            <span
              ref={headlineLine1Ref}
              className="block"
              style={{ letterSpacing: "-0.035em" }}
            >
              The Furnituno
            </span>
            <span
              ref={headlineLine2Ref}
              className="block text-[#A56247]"
              style={{ letterSpacing: "-0.022em" }}
            >
              Signature Collection
            </span>
          </h2>

          {/* 3-line subline */}
          <div
            className="absolute inset-x-0 flex justify-center"
            style={{ top: "calc(var(--u) * 339)" }}
          >
            <p
              ref={sublineRef}
              className="text-center font-normal text-[#6F6962] dark:text-[#a89f95]"
              style={{
                maxWidth: "calc(var(--u) * 690)",
                fontSize: "max(15px, calc(var(--u) * 20.8))",
                lineHeight: "max(24px, calc(var(--u) * 32))",
                letterSpacing: "-0.01em",
              }}
            >
              Discover a carefully curated selection of exquisite furniture that
              <br />
              blends masterful Indian craftsmanship with globally inspired
              <br />
              designs—tailored for homes, hotels, and signature spaces.
            </p>
          </div>

          {/* Left "//" self-drawing doodle */}
          <svg
            ref={doodleSlashRef}
            aria-hidden="true"
            viewBox="0 0 36 36"
            fill="none"
            className="pointer-events-none absolute"
            style={{
              left: "calc(var(--u) * 263)",
              top: "calc(var(--u) * 322)",
              width: "calc(var(--u) * 36)",
              height: "calc(var(--u) * 36)",
            }}
          >
            <path
              data-draw-stroke
              d="M15.5 5.5C12.4 13.8 9.2 22.1 6.4 30.2"
              stroke="#A56247"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              data-draw-stroke
              d="M27.8 6.4C24.5 14.6 21.4 22.8 18.6 30.8"
              stroke="#A56247"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>

          {/* Right handwritten Caveat note */}
          <div
            ref={noteRightRef}
            aria-hidden="true"
            className={`${caveat.className} pointer-events-none absolute text-center font-semibold text-[#A56247]`}
            style={{
              left: "calc(var(--u) * 1205)",
              top: "calc(var(--u) * 255)",
              fontSize: "max(20px, calc(var(--u) * 26))",
              lineHeight: 1.05,
              transform: "rotate(16deg)",
            }}
          >
            Crafted
            <br />
            to order
          </div>

          {/* Long curving hand-drawn arrow starting strictly below the note */}
          <svg
            ref={arrowRightRef}
            aria-hidden="true"
            viewBox="0 0 130 165"
            fill="none"
            className="pointer-events-none absolute"
            style={{
              left: "calc(var(--u) * 1168)",
              top: "calc(var(--u) * 312)",
              width: "calc(var(--u) * 126)",
              height: "calc(var(--u) * 160)",
            }}
          >
            <path
              data-draw-stroke
              d="M92 6C110 38 118 74 96 108C79 133 48 142 18 144"
              stroke="#A56247"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              data-draw-stroke
              d="M32 132L14 144.5L31 157"
              stroke="#A56247"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Curved Cylinder Carousel with seamless editorial horizontal edge fade */}
          <div
            ref={cardRowDesktopWrapRef}
            className="absolute inset-0"
          >
            <div
              ref={desktopBandRef}
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label="Furnituno Signature Collection curved showcase. Drag horizontally or use left and right arrow keys."
              className="absolute inset-x-0 cursor-grab touch-pan-y select-none overflow-hidden focus-visible:outline-none data-[dragging=true]:cursor-grabbing"
              style={{
                top: "calc(var(--u) * 412)",
                height: "calc(var(--u) * 520)",
                maskImage: EDGE_MASK_DESKTOP,
                WebkitMaskImage: EDGE_MASK_DESKTOP,
              }}
            >
              {/* Offset wrapper so cards share stage coordinates */}
              <div
                className="relative h-full w-full"
                style={{ transform: "translateY(calc(var(--u) * -412))" }}
              >
                {cards.map((item, idx) => (
                  <SignatureCardTile
                    key={`d-${item.id}`}
                    item={item}
                    isMobile={false}
                    cardRef={(element) => {
                      desktopCardRefs.current[idx] = element;
                    }}
                    shouldSuppressClick={shouldSuppressClick}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET STAGE (320px–1023px) */}
      <div className="block lg:hidden py-10 sm:py-12 md:py-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center px-5 text-center sm:px-6 md:px-8">
          <div
            ref={mobileBadgeRef}
            className="inline-flex min-h-[34px] items-center justify-center rounded-full border border-[#A56247]/20 bg-[#FAF3F0] px-4 py-1 text-[12.5px] font-medium tracking-[-0.01em] text-[#8F5039] sm:text-[13.5px] dark:border-[#b87356]/30 dark:bg-[#24201c] dark:text-[#e2a489]"
          >
            Signature Collection · Curated Craft
          </div>

          <h2
            className="font-heading mt-4 font-bold text-[#151311] sm:mt-5 dark:text-[#f4efe8]"
            style={{
              fontSize: "clamp(32px, 9.2vw, 62px)",
              lineHeight: 1.04,
            }}
          >
            <span
              ref={mobileHeadline1Ref}
              className="block tracking-[-0.035em]"
            >
              The Furnituno
            </span>
            <span
              ref={mobileHeadline2Ref}
              className="block tracking-[-0.022em] text-[#A56247]"
            >
              Signature Collection
            </span>
          </h2>

          <p
            ref={mobileSublineRef}
            className="mt-3.5 max-w-[38ch] text-[clamp(14.5px,3.8vw,17px)] leading-[1.6] text-[#6F6962] sm:mt-4 md:max-w-[50ch] dark:text-[#a89f95]"
          >
            Discover a carefully curated selection of exquisite furniture that
            blends masterful Indian craftsmanship with globally inspired designs.
          </p>
        </div>

        {/* Responsive curved carousel with seamless horizontal edge fade */}
        <div
          ref={mobileStageRef}
          className="relative mt-6 h-[clamp(290px,88vw,460px)] w-full overflow-hidden sm:mt-8 md:mt-10 md:h-[clamp(420px,54vw,540px)]"
          style={{
            maskImage: isTabletMask ? EDGE_MASK_TABLET : EDGE_MASK_MOBILE,
            WebkitMaskImage: isTabletMask ? EDGE_MASK_TABLET : EDGE_MASK_MOBILE,
          }}
        >
          <div
            ref={mobileBandRef}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Furnituno Signature Collection curved showcase. Swipe horizontally to browse."
            className="relative h-full w-full cursor-grab touch-pan-y select-none focus-visible:outline-none data-[dragging=true]:cursor-grabbing"
          >
            {cards.map((item, idx) => (
              <SignatureCardTile
                key={`m-${item.id}`}
                item={item}
                isMobile
                cardRef={(element) => {
                  mobileCardRefs.current[idx] = element;
                }}
                shouldSuppressClick={shouldSuppressClick}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA + Handwritten Note + Touch-friendly Pause toggle */}
        <div className="relative mt-6 flex flex-col items-center px-5 sm:mt-8">
          <div className="flex max-w-full items-center justify-center gap-1.5 sm:gap-2.5">
            <div
              ref={mobileNoteRef}
              aria-hidden="true"
              className={`${caveat.className} pointer-events-none shrink-0 font-semibold text-[#A56247]`}
              style={{
                fontSize: "clamp(16px, 4.5vw, 20px)",
                transform: "rotate(-10deg)",
              }}
            >
              Bespoke
            </div>

            <svg
              ref={mobileArrowRef}
              aria-hidden="true"
              viewBox="0 0 46 28"
              fill="none"
              className="pointer-events-none h-5 w-7 shrink-0 sm:h-6 sm:w-9"
            >
              <path
                data-draw-stroke
                d="M4 18C16 21 28 17 39 9"
                stroke="#A56247"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                data-draw-stroke
                d="M31 7.5L40.5 8.5L37 17"
                stroke="#A56247"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div
              ref={mobileCtaRef}
              className="flex h-[58px] shrink-0 items-center justify-center rounded-full border border-dashed border-[#A56247]/45 px-1.5 sm:h-[64px] sm:px-2"
            >
              <Link
                href="/collections"
                className="inline-flex h-[46px] items-center justify-center rounded-full bg-[#A56247] px-6 text-[14.5px] font-medium text-white transition-all duration-200 hover:bg-[#8F5039] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A56247] sm:h-[50px] sm:px-7 sm:text-[15px]"
              >
                Discover More
              </Link>
            </div>
          </div>

          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Play carousel" : "Pause carousel"}
              className="mt-4 inline-flex h-10 min-w-[96px] items-center justify-center gap-1.5 rounded-full border border-[#A56247]/25 bg-[#FAF3F0] px-4 text-[13px] font-medium text-[#8F5039] transition-colors hover:bg-[#F3E5DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A56247] dark:border-[#b87356]/35 dark:bg-[#24201c] dark:text-[#e2a489] dark:hover:bg-[#2d2823]"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 fill-current" />
                  <span>Pause</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
