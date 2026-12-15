"use client";

import React, { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { BRAND, HERO_ASSETS, SERVICES } from "@/lib/furnituno-data";
import type { ProjectItem } from "@/types/furnituno";
import { ArrowUpRightIcon, CloseIcon, ServiceGlyph } from "./icons";

export type ActiveModal =
  | { kind: "project"; project: ProjectItem }
  | { kind: "philosophy" }
  | null;

interface ProjectDetailDialogProps {
  active: ActiveModal;
  onClose: () => void;
}

/**
 * Accessible native <dialog> presenting completed project specifications,
 * curated materials, and studio philosophy using Furnituno's design tokens.
 */
export function ProjectDetailDialog({
  active,
  onClose,
}: ProjectDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const isOpen = active !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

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
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      onClose={handleClose}
      className="project-dialog w-full max-w-[920px] rounded-[24px] bg-white p-0 text-[#151311] shadow-[0_2px_6px_rgba(110,80,50,0.05),0_24px_64px_rgba(21,19,17,0.22)] border border-black/8 open:grid"
    >
      {active?.kind === "project" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left project photograph */}
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[520px] bg-[#ece6de]">
            <img
              src={active.project.image}
              alt={`${active.project.title} — ${active.project.location}`}
              className="h-full w-full object-cover"
            />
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

          {/* Right editorial specification panel */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 p-6 sm:p-8 overflow-y-auto max-h-[75dvh] lg:max-h-[85dvh]">
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow font-label text-[12px] uppercase tracking-[0.12em] text-[var(--color-brand-terracotta)]">
                    Project Brief
                  </p>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-[#151311]">
                    {active.project.scope}
                  </p>
                </div>
                <button
                  type="button"
                  autoFocus
                  aria-label="Close project details"
                  onClick={() => dialogRef.current?.close()}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f4f2ef] text-[#151311] transition-colors duration-150 hover:bg-[#ece6de] active:scale-95 cursor-pointer"
                >
                  <CloseIcon className="w-3 h-3" />
                </button>
              </div>

              {/* Location & Timeline metadata */}
              <div className="grid grid-cols-2 gap-3 rounded-[14px] bg-[#f4f2ef] p-4">
                <div>
                  <p className="font-label text-[11.5px] text-[#6f6962]">Location</p>
                  <p className="mt-0.5 text-[13.5px] font-medium text-[#151311]">
                    {active.project.location}
                  </p>
                </div>
                <div>
                  <p className="font-label text-[11.5px] text-[#6f6962]">Execution</p>
                  <p className="mt-0.5 text-[13.5px] font-medium text-[#151311]">
                    {active.project.timeline ?? "Turnkey"}
                  </p>
                </div>
              </div>

              {/* Scope & Deliverables */}
              {active.project.deliverables && active.project.deliverables.length > 0 && (
                <div className="space-y-2">
                  <p className="font-label text-[12px] font-medium text-[#6f6962]">
                    Scope &amp; Deliverables
                  </p>
                  <ol className="divide-y divide-black/8 border-y border-black/8">
                    {active.project.deliverables.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-center justify-between gap-4 py-2.5 text-[13.5px]"
                      >
                        <span className="flex items-center gap-3 text-[#151311]">
                          <span className="font-label text-[11.5px] tabular-nums text-[var(--color-brand-terracotta)]">
                            0{idx + 1}
                          </span>
                          <span>{item}</span>
                        </span>
                        <span className="font-label text-[11.5px] text-[#6f6962]">
                          Completed
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Curated Materials */}
              {active.project.materials && active.project.materials.length > 0 && (
                <div className="space-y-2.5">
                  <p className="font-label text-[12px] font-medium text-[#6f6962]">
                    Curated Materials &amp; Finishes
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {active.project.materials.map((mat) => (
                      <span
                        key={mat}
                        className="font-label rounded-full bg-[#f4f2ef] px-3.5 py-1.5 text-[12.5px] text-[#151311]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/8">
              <Link
                href="/contacts"
                onClick={() => dialogRef.current?.close()}
                className="brand-button group inline-flex h-11 items-center gap-2 rounded-full px-6 text-[13.5px] font-medium"
              >
                <span>Inquire About Similar Space</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex h-11 items-center rounded-full border border-black/15 bg-white px-5 text-[13.5px] font-medium text-[#151311] transition-colors duration-150 hover:bg-[#f4f2ef] active:scale-[0.97] cursor-pointer"
              >
                Back to Projects
              </button>
            </div>
          </div>
        </div>
      )}

      {active?.kind === "philosophy" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 overflow-y-auto max-h-[85dvh]">
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow font-label text-[12px] uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
                  Design Philosophy
                </p>
                <button
                  type="button"
                  autoFocus
                  aria-label="Close philosophy details"
                  onClick={() => dialogRef.current?.close()}
                  className="lg:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f4f2ef] text-[#151311] active:scale-95 cursor-pointer"
                >
                  <CloseIcon className="w-3 h-3" />
                </button>
              </div>
              <h2
                id={titleId}
                className="font-heading text-[30px] sm:text-[36px] font-normal leading-[1.12] tracking-[-0.025em] text-[#151311]"
              >
                Spaces that feel like you.
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-[#6f6962]">
                Rooted in {BRAND.parentBrand}&apos;s craftsmanship heritage since {BRAND.parentFounded}, Furnituno pairs made-to-order Indian joinery with curated international sourcing and seamless turnkey execution.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICES.map((svc) => (
                <div
                  key={svc.id}
                  className="rounded-[16px] bg-[#f4f2ef] p-4 space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-white text-[var(--color-brand-terracotta)]">
                      <ServiceGlyph type={svc.icon} className="w-4 h-4" />
                    </span>
                    <p className="font-heading text-[12.5px] font-medium tracking-[0.01em] text-[#151311]">
                      {svc.title}
                    </p>
                  </div>
                  <p className="text-[12.5px] leading-[1.55] text-[#6f6962] line-clamp-3">
                    {svc.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/about-us"
                onClick={() => dialogRef.current?.close()}
                className="brand-button group inline-flex h-11 items-center gap-2 rounded-full px-6 text-[13.5px] font-medium"
              >
                <span>Our Studio Story</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/contacts"
                onClick={() => dialogRef.current?.close()}
                className="brand-button-secondary inline-flex h-11 items-center rounded-full px-5 text-[13.5px] font-medium"
              >
                Book a Consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="hidden lg:flex items-center justify-between">
              <span className="font-label text-[12px] text-[#6f6962]">
                {BRAND.address}
              </span>
              <button
                type="button"
                aria-label="Close philosophy details"
                onClick={() => dialogRef.current?.close()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f4f2ef] text-[#151311] transition-colors duration-150 hover:bg-[#ece6de] active:scale-95 cursor-pointer"
              >
                <CloseIcon className="w-3 h-3" />
              </button>
            </div>

            <div className="relative flex-1 min-h-[240px] overflow-hidden rounded-[18px] bg-[#ece6de]">
              <img
                src={HERO_ASSETS.storyHands}
                alt="Furnituno bespoke furniture craftsmanship"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2 rounded-[12px] bg-white/94 p-3 text-[#151311] backdrop-blur-sm">
                <div>
                  <p className="font-heading text-[16px] font-normal">1981</p>
                  <p className="font-label text-[10.5px] text-[#6f6962]">Legacy</p>
                </div>
                <div>
                  <p className="font-heading text-[16px] font-normal">5 Nations</p>
                  <p className="font-label text-[10.5px] text-[#6f6962]">Sourcing</p>
                </div>
                <div>
                  <p className="font-heading text-[16px] font-normal">Turnkey</p>
                  <p className="font-label text-[10.5px] text-[#6f6962]">Execution</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
