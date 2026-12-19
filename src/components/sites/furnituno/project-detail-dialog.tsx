"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ProjectItem } from "@/types/furnituno";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CloseIcon } from "./icons";

export type ActiveModal =
  | { kind: "project"; project: ProjectItem; originRect?: DOMRect | null }
  | null;

interface ProjectDetailDialogProps {
  active: ActiveModal;
  onClose: () => void;
  onNavigate?: (direction: "prev" | "next") => void;
}

const FOLIO_EASE_OUT = [0.16, 1, 0.3, 1] as const;

function computeOriginOffset(originRect: DOMRect | null | undefined): {
  x: number;
  y: number;
  scale: number;
} {
  if (!originRect || typeof window === "undefined") {
    return { x: 0, y: 24, scale: 0.95 };
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cardCx = originRect.left + originRect.width * 0.5;
  const cardCy = originRect.top + originRect.height * 0.5;
  const dx = Math.max(-240, Math.min(240, (cardCx - vw * 0.5) * 0.35));
  const dy = Math.max(-180, Math.min(180, (cardCy - vh * 0.5) * 0.35));
  return { x: dx, y: dy, scale: 0.92 };
}

/**
 * Accessible native <dialog> presenting a selected project's specifications and materials,
 * enhanced with origin-aware spring entrance, 3D photo sheen, staggered spec reveal, and arrow-key navigation.
 */
export function ProjectDetailDialog({
  active,
  onClose,
  onNavigate,
}: ProjectDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const photoInnerRef = useRef<HTMLDivElement>(null);
  const photoSheenRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const reduceMotion = useReducedMotion();
  const isOpen = active !== null;
  const [navDirection, setNavDirection] = useState<1 | -1>(1);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }
  }, [isOpen]);

  // Keyboard ArrowLeft / ArrowRight navigation while dialog is open
  useEffect(() => {
    if (!isOpen || !onNavigate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setNavDirection(-1);
        onNavigate("prev");
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setNavDirection(1);
        onNavigate("next");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onNavigate]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        onClose();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  const handleNativeCancel = (e: React.SyntheticEvent<HTMLDialogElement>) => {
    e.preventDefault();
    onClose();
  };

  const handleNativeClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    onClose();
  };

  const handleExitComplete = () => {
    if (!isOpen) {
      const dialog = dialogRef.current;
      if (dialog?.open) {
        dialog.close();
      }
    }
  };

  const handlePhotoPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    if (photoInnerRef.current) {
      photoInnerRef.current.style.transform = `rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 7.5).toFixed(2)}deg) scale(1.025)`;
    }
    if (photoSheenRef.current) {
      photoSheenRef.current.style.opacity = "0.85";
      photoSheenRef.current.style.transform = `translateX(${(nx * 48).toFixed(1)}px) scale(1.25)`;
    }
  };

  const handlePhotoPointerLeave = () => {
    if (photoInnerRef.current) {
      photoInnerRef.current.style.transform = "";
    }
    if (photoSheenRef.current) {
      photoSheenRef.current.style.opacity = "0";
      photoSheenRef.current.style.transform = "translateX(0px) scale(1.25)";
    }
  };

  const originOffset = computeOriginOffset(active?.originRect);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      onCancel={handleNativeCancel}
      onClose={handleNativeClose}
      className="project-dialog w-full max-w-[920px] overflow-visible bg-transparent p-0 text-[#151311] dark:text-[var(--bp-ink)] border-0 shadow-none open:grid"
    >
      <AnimatePresence onExitComplete={handleExitComplete}>
        {active?.kind === "project" && (
          <motion.div
            key="project-dialog-shell"
            initial={
              reduceMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    x: originOffset.x,
                    y: originOffset.y,
                    scale: originOffset.scale,
                  }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 1, x: 0, y: 0, scale: 1 }
            }
            exit={
              reduceMotion
                ? { opacity: 0, transition: { duration: 0.14 } }
                : {
                    opacity: 0,
                    y: 14,
                    scale: 0.96,
                    transition: { duration: 0.2, ease: FOLIO_EASE_OUT },
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0.16 }
                : {
                    type: "spring",
                    stiffness: 310,
                    damping: 28,
                    mass: 0.9,
                  }
            }
            className="w-full overflow-hidden rounded-[24px] border border-black/8 dark:border-white/10 bg-white dark:bg-[#1d1a17] shadow-[0_2px_6px_rgba(110,80,50,0.05),0_24px_64px_rgba(21,19,17,0.22)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.project.slug}
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: navDirection * 18 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: navDirection * -14 }
                }
                transition={{
                  duration: reduceMotion ? 0.14 : 0.34,
                  ease: FOLIO_EASE_OUT,
                }}
                className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
              >
                {/* Left project photograph with subtle 3D focus tilt & specular sheen */}
                <div
                  onPointerMove={handlePhotoPointerMove}
                  onPointerLeave={handlePhotoPointerLeave}
                  className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[520px] bg-[#ece6de] dark:bg-[#24201c] overflow-hidden"
                  style={reduceMotion ? undefined : { perspective: "1400px" }}
                >
                  <div
                    ref={photoInnerRef}
                    className="absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none"
                  >
                    <Image
                      src={active.project.image}
                      alt={`${active.project.title} — ${active.project.location}`}
                      fill
                      sizes="(max-width: 1023px) 100vw, 460px"
                      className="object-cover"
                    />
                    <div
                      ref={photoSheenRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 motion-reduce:hidden"
                      style={{
                        background:
                          "linear-gradient(115deg, rgba(255,255,255,0) 24%, rgba(255,255,255,0.22) 48%, rgba(255,255,255,0) 72%)",
                        mixBlendMode: "soft-light",
                        transform: "translateX(0px) scale(1.25)",
                      }}
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/82 via-[#151311]/18 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="font-label inline-flex items-center rounded-full bg-white/92 px-3 py-1 text-[11.5px] font-medium text-[#151311] shadow-sm">
                      {active.project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="font-label text-[12px] text-white/80 mb-1">
                      {active.project.location}
                    </p>
                    <h2
                      id={titleId}
                      className="font-heading text-[26px] sm:text-[32px] font-normal leading-[1.12] tracking-[-0.02em]"
                    >
                      {active.project.title}
                    </h2>
                    <p className="mt-1 text-[13.5px] text-white/85">
                      {active.project.tagline}
                    </p>
                  </div>
                </div>

                {/* Right editorial specification panel with staggered Folio-style entrance */}
                <div className="lg:col-span-6 flex flex-col justify-between gap-6 p-6 sm:p-8 overflow-y-auto max-h-[75dvh] lg:max-h-[85dvh]">
                  <div className="space-y-6">
                    <motion.div
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduceMotion ? 0.14 : 0.45,
                        delay: reduceMotion ? 0 : 0.06,
                        ease: FOLIO_EASE_OUT,
                      }}
                      className="flex items-start justify-between gap-4"
                    >
                      <div>
                        <p className="eyebrow font-label text-[12px] uppercase tracking-[0.12em] text-[var(--color-brand-terracotta)]">
                          Project Brief
                        </p>
                        <p className="mt-1.5 text-[15px] leading-[1.6] text-[#151311] dark:text-[#f4efe8]">
                          {active.project.scope}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {onNavigate && (
                          <>
                            <button
                              type="button"
                              aria-label="Previous project"
                              onClick={() => {
                                setNavDirection(-1);
                                onNavigate("prev");
                              }}
                              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4f2ef] dark:bg-[#24201c] text-[#151311] dark:text-[#f4efe8] transition-colors duration-150 hover:bg-[#ece6de] dark:hover:bg-[#2d2823] active:scale-95 cursor-pointer"
                            >
                              <ArrowLeftIcon className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label="Next project"
                              onClick={() => {
                                setNavDirection(1);
                                onNavigate("next");
                              }}
                              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4f2ef] dark:bg-[#24201c] text-[#151311] dark:text-[#f4efe8] transition-colors duration-150 hover:bg-[#ece6de] dark:hover:bg-[#2d2823] active:scale-95 cursor-pointer"
                            >
                              <ArrowRightIcon className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          autoFocus
                          aria-label="Close project details"
                          onClick={onClose}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4f2ef] dark:bg-[#24201c] text-[#151311] dark:text-[#f4efe8] transition-colors duration-150 hover:bg-[#ece6de] dark:hover:bg-[#2d2823] active:scale-95 cursor-pointer"
                        >
                          <CloseIcon className="w-3 h-3" />
                        </button>
                      </div>
                    </motion.div>

                    {/* Location & Timeline metadata */}
                    <motion.div
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduceMotion ? 0.14 : 0.45,
                        delay: reduceMotion ? 0 : 0.12,
                        ease: FOLIO_EASE_OUT,
                      }}
                      className="grid grid-cols-2 gap-3 rounded-[14px] bg-[#f4f2ef] dark:bg-[#24201c] p-4"
                    >
                      <div>
                        <p className="font-label text-[11.5px] text-[#6f6962] dark:text-[#a89f95]">
                          Location
                        </p>
                        <p className="mt-0.5 text-[13.5px] font-medium text-[#151311] dark:text-[#f4efe8]">
                          {active.project.location}
                        </p>
                      </div>
                      <div>
                        <p className="font-label text-[11.5px] text-[#6f6962] dark:text-[#a89f95]">
                          Execution
                        </p>
                        <p className="mt-0.5 text-[13.5px] font-medium text-[#151311] dark:text-[#f4efe8]">
                          {active.project.timeline ?? "Turnkey"}
                        </p>
                      </div>
                    </motion.div>

                    {/* Scope & Deliverables */}
                    {active.project.deliverables &&
                      active.project.deliverables.length > 0 && (
                        <motion.div
                          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: reduceMotion ? 0.14 : 0.45,
                            delay: reduceMotion ? 0 : 0.18,
                            ease: FOLIO_EASE_OUT,
                          }}
                          className="space-y-2"
                        >
                          <p className="font-label text-[12px] font-medium text-[#6f6962] dark:text-[#a89f95]">
                            Scope &amp; Deliverables
                          </p>
                          <ol className="divide-y divide-black/8 dark:divide-white/10 border-y border-black/8 dark:border-white/10">
                            {active.project.deliverables.map((item, idx) => (
                              <li
                                key={item}
                                className="flex items-center justify-between gap-4 py-2.5 text-[13.5px]"
                              >
                                <span className="flex items-center gap-3 text-[#151311] dark:text-[#f4efe8]">
                                  <span className="font-label text-[11.5px] tabular-nums text-[var(--color-brand-terracotta)]">
                                    0{idx + 1}
                                  </span>
                                  <span>{item}</span>
                                </span>
                                <span className="font-label text-[11.5px] text-[#6f6962] dark:text-[#a89f95]">
                                  Completed
                                </span>
                              </li>
                            ))}
                          </ol>
                        </motion.div>
                      )}

                    {/* Curated Materials */}
                    {active.project.materials &&
                      active.project.materials.length > 0 && (
                        <motion.div
                          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: reduceMotion ? 0.14 : 0.45,
                            delay: reduceMotion ? 0 : 0.24,
                            ease: FOLIO_EASE_OUT,
                          }}
                          className="space-y-2.5"
                        >
                          <p className="font-label text-[12px] font-medium text-[#6f6962] dark:text-[#a89f95]">
                            Curated Materials &amp; Finishes
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {active.project.materials.map((mat) => (
                              <span
                                key={mat}
                                className="font-label rounded-full bg-[#f4f2ef] dark:bg-[#24201c] px-3.5 py-1.5 text-[12.5px] text-[#151311] dark:text-[#f4efe8]"
                              >
                                {mat}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                  </div>

                  {/* Footer actions */}
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduceMotion ? 0.14 : 0.42,
                      delay: reduceMotion ? 0 : 0.28,
                      ease: FOLIO_EASE_OUT,
                    }}
                    className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/8 dark:border-white/10"
                  >
                    <Link
                      href="/contacts"
                      onClick={onClose}
                      className="brand-button group inline-flex h-11 items-center gap-2 rounded-full px-6 text-[13.5px] font-medium"
                    >
                      <span>Inquire About Similar Space</span>
                      <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex h-11 items-center rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#24201c] px-5 text-[13.5px] font-medium text-[#151311] dark:text-[#f4efe8] transition-colors duration-150 hover:bg-[#f4f2ef] dark:hover:bg-[#2d2823] active:scale-[0.97] cursor-pointer"
                    >
                      Back to Projects
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
