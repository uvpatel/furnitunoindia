"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import { PROJECTS } from "@/lib/furnituno-data";
import type { ProjectItem } from "@/types/furnituno";

const DESKTOP_CARD_WIDTH = 320;
const MOBILE_CARD_WIDTH = 280;
const CARD_GAP = 28;
const DRAG_THRESHOLD_PX = 6;
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

function modulo(value: number, divisor: number) {
  return ((value % divisor) + divisor) % divisor;
}

export default function OurProjectShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const suppressClickRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track) return;

    const cards = cardRefs.current.filter(
      (card): card is HTMLAnchorElement => card !== null
    );

    if (!cards.length) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let animationFrame = 0;
    let lastTime = performance.now();
    let offset = 0;
    let momentum = 0;
    let pointerDown = false;
    let dragging = false;
    let activePointerId: number | null = null;
    let dragStartX = 0;
    let dragStartOffset = 0;
    let lastPointerX = 0;
    let lastPointerTime = 0;
    let velocity = 0;
    let containerWidth = section.clientWidth;
    let cardWidth =
      containerWidth < 768 ? MOBILE_CARD_WIDTH : DESKTOP_CARD_WIDTH;
    let pitch = cardWidth + CARD_GAP;
    let totalWidth = cards.length * pitch;

    const render = () => {
      const center = containerWidth / 2;

      cards.forEach((card, index) => {
        const rawX =
          modulo(index * pitch - offset + totalWidth / 2, totalWidth) -
          totalWidth / 2;

        const distance = rawX / Math.max(containerWidth * 0.48, 1);
        const curve = distance * distance;

        const x = rawX * (1 + 0.11 * curve);
        const scale = Math.max(0.8, 1 - curve * 0.11);
        const rotation = Math.max(-4.5, Math.min(4.5, distance * 4.5));
        const opacity = Math.max(0.5, 1 - curve * 0.3);

        card.style.transform = `translate3d(${center + x - cardWidth / 2}px, ${curve * 22}px, 0) scale(${scale}) rotate(${rotation}deg)`;
        card.style.opacity = `${opacity}`;
        card.style.zIndex = `${Math.round(100 - curve * 20)}`;
      });
    };

    const onResize = () => {
      containerWidth = section.clientWidth;
      cardWidth =
        containerWidth < 768 ? MOBILE_CARD_WIDTH : DESKTOP_CARD_WIDTH;
      pitch = cardWidth + CARD_GAP;
      totalWidth = cards.length * pitch;
      render();
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(section);

    if (reducedMotion.matches) {
      cards.forEach((card) => {
        card.style.position = "relative";
        card.style.top = "0";
        card.style.left = "0";
        card.style.width = "100%";
        card.style.transform = "none";
        card.style.opacity = "1";
        card.style.zIndex = "auto";
      });

      track.style.height = "auto";
      track.style.display = "grid";
      track.style.gridTemplateColumns =
        "repeat(auto-fit, minmax(min(100%, 280px), 1fr))";
      track.style.gap = "24px";
      track.style.paddingLeft = "24px";
      track.style.paddingRight = "24px";

      return () => resizeObserver.disconnect();
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      pointerDown = true;
      dragging = false;
      activePointerId = event.pointerId;
      dragStartX = event.clientX;
      dragStartOffset = offset;
      lastPointerX = event.clientX;
      lastPointerTime = performance.now();
      momentum = 0;
      velocity = 0;
      suppressClickRef.current = false;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!pointerDown) return;

      const deltaFromStart = event.clientX - dragStartX;
      if (!dragging && Math.abs(deltaFromStart) > DRAG_THRESHOLD_PX) {
        dragging = true;
        suppressClickRef.current = true;
        section.dataset.dragging = "true";
        if (activePointerId !== null && !section.hasPointerCapture(activePointerId)) {
          section.setPointerCapture(activePointerId);
        }
      }

      if (!dragging) return;

      const now = performance.now();
      const elapsed = now - lastPointerTime;

      if (elapsed > 0) {
        velocity = -((event.clientX - lastPointerX) / elapsed) * 1000;
      }

      lastPointerX = event.clientX;
      lastPointerTime = now;
      offset = dragStartOffset - deltaFromStart;
      render();
    };

    const finishDrag = (event: PointerEvent) => {
      if (!pointerDown) return;

      pointerDown = false;
      if (dragging) {
        momentum = velocity;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }
      dragging = false;
      activePointerId = null;
      section.dataset.dragging = "false";

      if (section.hasPointerCapture(event.pointerId)) {
        section.releasePointerCapture(event.pointerId);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      event.preventDefault();
      offset += event.key === "ArrowRight" ? pitch : -pitch;
      render();
    };

    section.addEventListener("pointerdown", onPointerDown);
    section.addEventListener("pointermove", onPointerMove);
    section.addEventListener("pointerup", finishDrag);
    section.addEventListener("pointercancel", finishDrag);
    section.addEventListener("keydown", onKeyDown);

    const tick = (now: number) => {
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!dragging) {
        offset += 24 * delta;
        offset += momentum * delta;
        momentum *= Math.pow(0.045, delta);

        if (Math.abs(momentum) < 2) momentum = 0;

        render();
      }

      animationFrame = requestAnimationFrame(tick);
    };

    render();
    animationFrame = requestAnimationFrame(tick);

    const revealObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        section
          .querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach((element, index) => {
            element.animate(
              [
                {
                  opacity: 0,
                  transform: "translateY(18px)",
                },
                {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              ],
              {
                duration: 560,
                delay: index * 80,
                easing: EASE_OUT,
                fill: "both",
              }
            );
          });

        revealObserver.disconnect();
      },
      { threshold: 0.12 }
    );

    revealObserver.observe(section);

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      revealObserver.disconnect();

      section.removeEventListener("pointerdown", onPointerDown);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerup", finishDrag);
      section.removeEventListener("pointercancel", finishDrag);
      section.removeEventListener("keydown", onKeyDown);

      delete section.dataset.dragging;
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate cursor-grab overflow-hidden bg-[#f4f2ef] dark:bg-[#1a1714] py-16 focus-visible:outline-none data-[dragging=true]:cursor-grabbing md:py-24 transition-colors duration-200"
      aria-labelledby="projects-showcase-heading"
      tabIndex={0}
    >
      <div className="bp-container">
        {/* Editorial header matching About page typography */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <p
              data-reveal
              className="eyebrow font-label text-[13px] font-medium text-[#6f6962] dark:text-[#a89f95]"
            >
              Spaces That Inspire
            </p>

            <BlurRevealHeading
              as="h2"
              id="projects-showcase-heading"
              tier="section"
              className="font-heading text-[32px] font-normal leading-[1.12] tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8] md:text-[40px]"
            >
              Thoughtfully designed.
              <br />
              <span className="text-[var(--color-brand-terracotta)]">
                Beautifully lived.
              </span>
            </BlurRevealHeading>
          </div>

          <Link
            href="/our-projects"
            data-reveal
            className="brand-button group inline-flex h-10 w-fit shrink-0 items-center gap-2 rounded-full px-5 font-body text-[14px] font-medium"
          >
            <span>Explore all projects</span>
            <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {/* Infinite curved project carousel */}
      <div
        ref={trackRef}
        className="relative h-[505px] touch-pan-y select-none md:h-[555px]"
        aria-label="Project showcase carousel"
        role="region"
        aria-roledescription="carousel"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[200] hidden w-16 bg-gradient-to-r from-[#f4f2ef] dark:from-[#1a1714] to-transparent sm:block md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-[200] hidden w-16 bg-gradient-to-l from-[#f4f2ef] dark:from-[#1a1714] to-transparent sm:block md:w-24" />

        {PROJECTS.map((project: ProjectItem, index: number) => (
          <Link
            key={project.slug ?? project.title ?? index}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
            href={`/our-projects/${project.slug}`}
            onClick={(event) => {
              if (suppressClickRef.current) {
                event.preventDefault();
              }
            }}
            className="group absolute left-0 top-6 block w-[280px] overflow-hidden rounded-[20px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#24201c] p-3 will-change-transform md:w-[320px]"
            draggable={false}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-[#ece6de] dark:bg-[#2d2823]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 767px) 280px, 320px"
                quality={80}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#151311]/45 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />

              <span className="font-label absolute bottom-4 left-4 text-[11px] font-medium uppercase tracking-[0.14em] text-white/90">
                View Project
              </span>

              <span className="absolute bottom-3.5 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#151311] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="flex items-start justify-between gap-3 px-2 pb-1.5 pt-4">
              <div className="min-w-0">
                <BlurRevealHeading
                  as="h3"
                  tier="card"
                  className="font-heading truncate text-[18px] font-normal leading-[1.3] tracking-[-0.01em] text-[#151311] dark:text-[#f4efe8] transition-colors duration-250 group-hover:text-[var(--color-brand-terracotta)] md:text-[19px]"
                >
                  {project.title}
                </BlurRevealHeading>

                {project.location && (
                  <BlurRevealParagraph
                    tier="card"
                    className="font-body mt-1 truncate text-[13px] leading-[1.5] text-[#6f6962] dark:text-[#a89f95]"
                  >
                    {project.location}
                  </BlurRevealParagraph>
                )}
              </div>

              <span className="font-label shrink-0 pt-1 text-[12px] font-medium tabular-nums tracking-[0.06em] text-[var(--color-brand-terracotta)]">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer indicator */}
      <div className="bp-container mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="font-label text-[12px] tracking-[0.06em] text-[#6f6962] dark:text-[#a89f95]">
          Drag or use arrow keys to explore
        </p>

        <p className="font-label text-[12px] tracking-[0.06em] text-[#6f6962] dark:text-[#a89f95]">
          Furnituno — Project Collection
        </p>
      </div>
    </section>
  );
}
