"use client";

import { useCallback, useEffect, useRef } from "react";

interface SpringAxis {
  p: number;
  v: number;
}

interface CardSpringState {
  x: SpringAxis;
  y: SpringAxis;
  z: SpringAxis;
  rx: SpringAxis;
  ry: SpringAxis;
  rz: SpringAxis;
  s: SpringAxis;
  o: SpringAxis;
  gx: SpringAxis;
  seed: number;
  baseTilt: number;
  releaseAt: number;
  released: boolean;
  settled: boolean;
}

interface DragSession {
  slug: string;
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  lastTime: number;
  vx: number;
  vy: number;
  active: boolean;
}

const SPRING_PARAMS = {
  x: { k: 120, d: 17 },
  y: { k: 120, d: 17 },
  z: { k: 140, d: 20 },
  rx: { k: 160, d: 18 },
  ry: { k: 160, d: 18 },
  rz: { k: 120, d: 15 },
  s: { k: 170, d: 21 },
  o: { k: 90, d: 19 },
  gx: { k: 140, d: 19 },
} as const;

const BASE_TILTS = [-12, 9, -7, 11, -10, 8, -13, 9, -6, 12, -9, 7] as const;
const DRAG_THRESHOLD_PX = 6;
const SUBSTEPS = 4;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function stepAxis(
  axis: SpringAxis,
  target: number,
  k: number,
  d: number,
  dt: number
): void {
  const force = (target - axis.p) * k - axis.v * d;
  axis.v += force * dt;
  axis.p += axis.v * dt;
}

function createInitialCardState(
  index: number,
  now: number,
  instant: boolean
): CardSpringState {
  const seed = Math.sin(index * 91.7) * 0.5 + 0.5;
  const baseTilt = BASE_TILTS[index % BASE_TILTS.length] ?? 8;

  if (instant) {
    return {
      x: { p: 0, v: 0 },
      y: { p: 0, v: 0 },
      z: { p: 0, v: 0 },
      rx: { p: 0, v: 0 },
      ry: { p: 0, v: 0 },
      rz: { p: 0, v: 0 },
      s: { p: 1, v: 0 },
      o: { p: 1, v: 0 },
      gx: { p: 0, v: 0 },
      seed,
      baseTilt,
      releaseAt: now,
      released: true,
      settled: true,
    };
  }

  return {
    x: { p: 0, v: 0 },
    y: { p: 28, v: 0 },
    z: { p: -36, v: 0 },
    rx: { p: 5, v: 0 },
    ry: { p: (seed - 0.5) * 8, v: 0 },
    rz: { p: baseTilt * 0.22, v: 0 },
    s: { p: 0.9, v: 0 },
    o: { p: 0, v: 0 },
    gx: { p: -24, v: 0 },
    seed,
    baseTilt,
    releaseAt: now + 60 + Math.min(index, 8) * 52,
    released: false,
    settled: false,
  };
}

export interface ProjectSpringFieldOptions {
  slugs: string[];
  filterSignature: string;
  reduceMotion: boolean | null;
  paused: boolean;
}

export function useProjectSpringField({
  slugs,
  filterSignature,
  reduceMotion,
  paused,
}: ProjectSpringFieldOptions) {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cardElsRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const statesRef = useRef<Map<string, CardSpringState>>(new Map());
  const hoveredSlugRef = useRef<string | null>(null);
  const pressedSlugRef = useRef<string | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const dragRef = useRef<DragSession | null>(null);
  const suppressClickSlugRef = useRef<string | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(0);
  const prevFilterSignatureRef = useRef<string>(filterSignature);
  const isFinePointerRef = useRef<boolean>(false);
  const slugsRef = useRef<string[]>(slugs);
  const pausedRef = useRef<boolean>(paused);
  const reduceMotionRef = useRef<boolean>(Boolean(reduceMotion));

  useEffect(() => {
    slugsRef.current = slugs;
  }, [slugs]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    reduceMotionRef.current = Boolean(reduceMotion);
  }, [reduceMotion]);

  const applyCardVisuals = useCallback(
    (
      slug: string,
      el: HTMLButtonElement,
      st: CardSpringState,
      isDragging: boolean,
      isHovered: boolean
    ) => {
      if (reduceMotionRef.current) {
        el.style.transform = "";
        el.style.opacity = "";
        el.style.zIndex = "";
        el.style.boxShadow = "";
        el.style.removeProperty("--gx");
        return;
      }

      const settled =
        !isDragging &&
        !isHovered &&
        st.released &&
        Math.abs(st.x.p) < 0.08 &&
        Math.abs(st.x.v) < 0.25 &&
        Math.abs(st.y.p) < 0.08 &&
        Math.abs(st.y.v) < 0.25 &&
        Math.abs(st.z.p) < 0.12 &&
        Math.abs(st.z.v) < 0.25 &&
        Math.abs(st.rx.p) < 0.04 &&
        Math.abs(st.rx.v) < 0.15 &&
        Math.abs(st.ry.p) < 0.04 &&
        Math.abs(st.ry.v) < 0.15 &&
        Math.abs(st.rz.p) < 0.04 &&
        Math.abs(st.rz.v) < 0.15 &&
        Math.abs(st.s.p - 1) < 0.001 &&
        Math.abs(st.s.v) < 0.01 &&
        Math.abs(st.o.p - 1) < 0.005;

      st.settled = settled;

      if (settled) {
        el.style.transform = "";
        el.style.opacity = "";
        el.style.zIndex = "";
        el.style.boxShadow = "";
        el.style.setProperty("--gx", "0px");
        el.dataset.springActive = "false";
        return;
      }

      el.dataset.springActive = "true";
      el.style.transform = `translate3d(${st.x.p.toFixed(2)}px, ${st.y.p.toFixed(2)}px, ${st.z.p.toFixed(2)}px) rotateZ(${st.rz.p.toFixed(2)}deg) rotateX(${st.rx.p.toFixed(2)}deg) rotateY(${st.ry.p.toFixed(2)}deg) scale(${st.s.p.toFixed(4)})`;
      el.style.opacity = `${clamp(st.o.p, 0, 1).toFixed(3)}`;
      el.style.setProperty("--gx", `${st.gx.p.toFixed(1)}px`);

      if (isDragging) {
        el.style.zIndex = "50";
      } else if (isHovered || st.z.p > 8) {
        el.style.zIndex = "30";
      } else {
        el.style.zIndex = "";
      }

      const lift = clamp(st.z.p / 48, 0, 1.25);
      if (lift > 0.02) {
        const shadowY = (12 + lift * 26).toFixed(1);
        const shadowBlur = (24 + lift * 34).toFixed(1);
        const shadowAlpha = (0.1 + lift * 0.18).toFixed(3);
        el.style.boxShadow = `0 ${shadowY}px ${shadowBlur}px -8px rgba(34, 24, 16, ${shadowAlpha})`;
      } else {
        el.style.boxShadow = "";
      }
    },
    []
  );

  const scheduleTick = useCallback(() => {
    if (rafRef.current !== null || reduceMotionRef.current) return;

    lastFrameRef.current = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - lastFrameRef.current) / 1000, 0.033);
      lastFrameRef.current = now;
      const subDt = dt > 0 ? dt / SUBSTEPS : 0.004;

      const currentSlugs = slugsRef.current;
      const drag = dragRef.current;
      const hoveredSlug = pausedRef.current ? null : hoveredSlugRef.current;
      const pressedSlug = pausedRef.current ? null : pressedSlugRef.current;
      const pointer = pointerRef.current;
      const finePointer = isFinePointerRef.current && !pausedRef.current;

      let hoveredCenter: { x: number; y: number; w: number } | null = null;
      if (finePointer && hoveredSlug && !drag?.active) {
        const hEl = cardElsRef.current.get(hoveredSlug);
        if (hEl) {
          const r = hEl.getBoundingClientRect();
          hoveredCenter = {
            x: r.left + r.width * 0.5,
            y: r.top + r.height * 0.5,
            w: r.width,
          };
        }
      }

      let anyActive = false;

      for (let i = 0; i < currentSlugs.length; i += 1) {
        const slug = currentSlugs[i];
        const el = cardElsRef.current.get(slug);
        if (!el) continue;

        let st = statesRef.current.get(slug);
        if (!st) {
          st = createInitialCardState(i, now, false);
          statesRef.current.set(slug, st);
        }

        if (!st.released) {
          if (now >= st.releaseAt) {
            st.released = true;
          } else {
            anyActive = true;
            applyCardVisuals(slug, el, st, false, false);
            continue;
          }
        }

        const isDraggingThis = Boolean(drag?.active && drag.slug === slug);
        const isHoveredThis = hoveredSlug === slug;
        const isPressedThis = pressedSlug === slug;

        let tx = 0;
        let ty = 0;
        let tz = 0;
        let trx = 0;
        let tryDeg = 0;
        let trz = 0;
        let ts = 1;
        const to = 1;
        let tgx = 0;

        if (isDraggingThis && drag) {
          tx = drag.lastX - drag.startX;
          ty = drag.lastY - drag.startY;
          tz = 52;
          ts = 1.04;
          trz = clamp(drag.vx * 0.16, -8, 8);
          tryDeg = clamp(drag.vx * 0.34, -13, 13);
          trx = clamp(-drag.vy * 0.34, -13, 13);
          tgx = clamp(drag.vx * 1.1, -46, 46);
        } else if (finePointer && isHoveredThis && pointer.active) {
          const rect = el.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            const nx = clamp((pointer.x - rect.left) / rect.width - 0.5, -0.5, 0.5);
            const ny = clamp((pointer.y - rect.top) / rect.height - 0.5, -0.5, 0.5);
            trx = -ny * 9.5;
            tryDeg = nx * 11.5;
            trz = nx * 0.9;
            tz = isPressedThis ? 10 : 28;
            ts = isPressedThis ? 0.986 : 1.018;
            tgx = nx * 56;
          }
        } else if (finePointer && hoveredCenter && !drag?.active) {
          // Subtle cursor-repel & sympathetic tilt on immediate neighbors
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const dx = cx - hoveredCenter.x;
          const dy = cy - hoveredCenter.y;
          const dist = Math.hypot(dx, dy);
          const radius = Math.max(hoveredCenter.w * 1.35, 420);
          if (dist > 1 && dist < radius) {
            const falloff = 1 - dist / radius;
            const repel = falloff * falloff * 7;
            tx = (dx / dist) * repel;
            ty = (dy / dist) * repel;
            tryDeg = clamp((dx / radius) * -2.2 * falloff, -2.5, 2.5);
            trx = clamp((dy / radius) * 2.0 * falloff, -2.5, 2.5);
          }
        }

        if (isDraggingThis) {
          // Direct 1:1 pointer follow on x/y while tilt & lift remain spring-driven
          st.x.p = tx;
          st.y.p = ty;
          st.x.v = drag ? drag.vx * 22 : 0;
          st.y.v = drag ? drag.vy * 22 : 0;

          for (let step = 0; step < SUBSTEPS; step += 1) {
            stepAxis(st.z, tz, SPRING_PARAMS.z.k, SPRING_PARAMS.z.d, subDt);
            stepAxis(st.rx, trx, SPRING_PARAMS.rx.k, SPRING_PARAMS.rx.d, subDt);
            stepAxis(st.ry, tryDeg, SPRING_PARAMS.ry.k, SPRING_PARAMS.ry.d, subDt);
            stepAxis(st.rz, trz, SPRING_PARAMS.rz.k, SPRING_PARAMS.rz.d, subDt);
            stepAxis(st.s, ts, SPRING_PARAMS.s.k, SPRING_PARAMS.s.d, subDt);
            stepAxis(st.o, to, SPRING_PARAMS.o.k, SPRING_PARAMS.o.d, subDt);
            stepAxis(st.gx, tgx, SPRING_PARAMS.gx.k, SPRING_PARAMS.gx.d, subDt);
          }
        } else {
          for (let step = 0; step < SUBSTEPS; step += 1) {
            stepAxis(st.x, tx, SPRING_PARAMS.x.k, SPRING_PARAMS.x.d, subDt);
            stepAxis(st.y, ty, SPRING_PARAMS.y.k, SPRING_PARAMS.y.d, subDt);
            stepAxis(st.z, tz, SPRING_PARAMS.z.k, SPRING_PARAMS.z.d, subDt);
            stepAxis(st.rx, trx, SPRING_PARAMS.rx.k, SPRING_PARAMS.rx.d, subDt);
            stepAxis(st.ry, tryDeg, SPRING_PARAMS.ry.k, SPRING_PARAMS.ry.d, subDt);
            stepAxis(st.rz, trz, SPRING_PARAMS.rz.k, SPRING_PARAMS.rz.d, subDt);
            stepAxis(st.s, ts, SPRING_PARAMS.s.k, SPRING_PARAMS.s.d, subDt);
            stepAxis(st.o, to, SPRING_PARAMS.o.k, SPRING_PARAMS.o.d, subDt);
            stepAxis(st.gx, tgx, SPRING_PARAMS.gx.k, SPRING_PARAMS.gx.d, subDt);
          }
        }

        applyCardVisuals(slug, el, st, isDraggingThis, isHoveredThis);
        if (!st.settled || isDraggingThis || isHoveredThis) {
          anyActive = true;
        }
      }

      if (anyActive) {
        rafRef.current = requestAnimationFrame(loop);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(loop);
  }, [applyCardVisuals]);

  // Detect fine pointer capability
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      isFinePointerRef.current = mq.matches;
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Trigger initial staggered spring burst & filter-change velocity kicks
  useEffect(() => {
    const now = performance.now();
    const filterChanged = prevFilterSignatureRef.current !== filterSignature;
    prevFilterSignatureRef.current = filterSignature;

    if (reduceMotionRef.current) {
      slugs.forEach((slug, index) => {
        const st = createInitialCardState(index, now, true);
        statesRef.current.set(slug, st);
        const el = cardElsRef.current.get(slug);
        if (el) applyCardVisuals(slug, el, st, false, false);
      });
      return;
    }

    slugs.forEach((slug, index) => {
      const existing = statesRef.current.get(slug);
      if (!existing) {
        const fresh = createInitialCardState(index, now, false);
        statesRef.current.set(slug, fresh);
      } else if (filterChanged) {
        // Kick every card's velocity on filter/layout morph just like Folio Room
        const sign = index % 2 === 0 ? 1 : -1;
        existing.released = true;
        existing.settled = false;
        existing.rz.v += sign * (38 + existing.seed * 36);
        existing.z.v += 160 + existing.seed * 90;
        existing.y.v += -70 - index * 8;
        existing.s.p = Math.min(existing.s.p, 0.96);
        existing.s.v += 0.45;
      }
    });

    scheduleTick();
  }, [slugs, filterSignature, reduceMotion, applyCardVisuals, scheduleTick]);

  // Global pointer listeners for drag-to-throw and cursor tilt tracking
  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointerRef.current.x = event.clientX;
      pointerRef.current.y = event.clientY;
      pointerRef.current.active = true;

      const drag = dragRef.current;
      if (drag && event.pointerId === drag.pointerId) {
        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (!drag.active && Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
          drag.active = true;
          suppressClickSlugRef.current = drag.slug;
          const el = cardElsRef.current.get(drag.slug);
          if (el) {
            el.dataset.dragging = "true";
          }
        }

        const now = performance.now();
        const elapsed = Math.max(now - drag.lastTime, 4);
        const instVx = (event.clientX - drag.lastX) / elapsed;
        const instVy = (event.clientY - drag.lastY) / elapsed;
        drag.vx = drag.vx * 0.55 + instVx * 14 * 0.45;
        drag.vy = drag.vy * 0.55 + instVy * 14 * 0.45;
        drag.lastX = event.clientX;
        drag.lastY = event.clientY;
        drag.lastTime = now;
        scheduleTick();
        return;
      }

      if (hoveredSlugRef.current && isFinePointerRef.current && !pausedRef.current) {
        scheduleTick();
      }
    };

    const finishDrag = (event: PointerEvent) => {
      pressedSlugRef.current = null;
      const drag = dragRef.current;
      if (!drag || event.pointerId !== drag.pointerId) return;

      const el = cardElsRef.current.get(drag.slug);
      if (el) {
        delete el.dataset.dragging;
      }

      if (drag.active) {
        const st = statesRef.current.get(drag.slug);
        if (st && !reduceMotionRef.current) {
          // Throw momentum on release, then spring back cleanly to bento slot
          st.x.v = clamp(drag.vx * 55, -1300, 1300);
          st.y.v = clamp(drag.vy * 55, -1300, 1300);
          st.rz.v += clamp(drag.vx * 11, -180, 180);
          st.z.v += 140;
          st.settled = false;
        }
        window.setTimeout(() => {
          if (suppressClickSlugRef.current === drag.slug) {
            suppressClickSlugRef.current = null;
          }
        }, 60);
      }

      dragRef.current = null;
      scheduleTick();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", finishDrag);
    window.addEventListener("pointercancel", finishDrag);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", finishDrag);
      window.removeEventListener("pointercancel", finishDrag);
    };
  }, [scheduleTick]);

  // Cleanup rAF on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  // Re-kick tick when unpaused
  useEffect(() => {
    if (!paused) {
      scheduleTick();
    }
  }, [paused, scheduleTick]);

  const registerCard = useCallback(
    (slug: string) => (el: HTMLButtonElement | null) => {
      if (el) {
        cardElsRef.current.set(slug, el);
        scheduleTick();
      } else {
        cardElsRef.current.delete(slug);
      }
    },
    [scheduleTick]
  );

  const handleCardPointerEnter = useCallback(
    (slug: string) => {
      if (!isFinePointerRef.current || reduceMotionRef.current || pausedRef.current) {
        return;
      }
      hoveredSlugRef.current = slug;
      scheduleTick();
    },
    [scheduleTick]
  );

  const handleCardPointerLeave = useCallback(
    (slug: string) => {
      if (hoveredSlugRef.current === slug) {
        hoveredSlugRef.current = null;
      }
      if (pressedSlugRef.current === slug) {
        pressedSlugRef.current = null;
      }
      scheduleTick();
    },
    [scheduleTick]
  );

  const handleCardPointerDown = useCallback(
    (slug: string, event: React.PointerEvent<HTMLButtonElement>) => {
      if (reduceMotionRef.current || pausedRef.current) return;
      if (event.pointerType !== "mouse" || event.button !== 0) return;

      pressedSlugRef.current = slug;
      dragRef.current = {
        slug,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastY: event.clientY,
        lastTime: performance.now(),
        vx: 0,
        vy: 0,
        active: false,
      };
      scheduleTick();
    },
    [scheduleTick]
  );

  const shouldSuppressClick = useCallback((slug: string) => {
    return suppressClickSlugRef.current === slug;
  }, []);

  const getCardRect = useCallback((slug: string): DOMRect | null => {
    const el = cardElsRef.current.get(slug);
    return el ? el.getBoundingClientRect() : null;
  }, []);

  return {
    gridRef,
    registerCard,
    handleCardPointerEnter,
    handleCardPointerLeave,
    handleCardPointerDown,
    shouldSuppressClick,
    getCardRect,
  };
}
