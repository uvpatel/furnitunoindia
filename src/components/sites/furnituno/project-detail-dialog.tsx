"use client";

import React, { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Layers, MapPin, X } from "lucide-react";
import type { ProjectItem } from "@/types/furnituno";
import { SERVICES } from "@/lib/furnituno-data";
import { ProjectStageshow } from "@/components/stageshow/projects-stageshow";

export type ActiveModal =
  | { kind: "project"; project: ProjectItem }
  | { kind: "philosophy" }
  | null;

interface ProjectDetailDialogProps {
  active: ActiveModal;
  onClose: () => void;
}

const PHILOSOPHY_PROJECT_PREVIEW: ProjectItem = {
  slug: "furnituno-studio",
  title: "Turnkey Studio",
  location: "Anand & Ahmedabad",
  scope: "Bespoke design, international sourcing & on-site styling",
  category: "Studio",
  tagline: "Spaces that feel like you.",
  image: "",
  deliverables: [
    "Bespoke Furniture Craft",
    "Global Material Sourcing",
    "Turnkey Site Styling",
  ],
};

/**
 * Accessible native <dialog> quick-view with light-dismiss fallback and an
 * embedded Stageshow walkthrough of Furnituno's bespoke specification flow.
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
      className="project-dialog w-full max-w-[920px] rounded-[24px] bg-[#FAF7F2] p-0 text-[#151311] shadow-[0_24px_80px_rgba(21,19,17,0.28)] border border-black/10 open:grid"
    >
      {active?.kind === "project" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-full bg-[#ece6de]">
            <img
              src={active.project.image}
              alt={`${active.project.title} — ${active.project.location}`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute top-4 left-4">
              <span className="font-label inline-flex items-center gap-1.5 rounded-full bg-black/35 backdrop-blur-md border border-white/15 px-3 py-1 text-[11.5px] font-medium text-white">
                {active.project.category}
              </span>
            </div>
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="font-label inline-flex items-center gap-1.5 text-[12px] text-white/80 mb-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{active.project.location}</span>
              </p>
              <h1
                id={titleId}
                className="font-heading text-[26px] sm:text-[30px] font-normal leading-[1.15] tracking-[-0.02em]"
              >
                {active.project.title}
              </h1>
              <p className="text-[13.5px] text-white/85 mt-1">
                {active.project.tagline}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-5 p-6 sm:p-7 overflow-y-auto max-h-[75dvh] lg:max-h-[85dvh]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow font-label text-[11px] uppercase tracking-[0.14em] text-[#6f6962]">
                  Project Brief &amp; Spec
                </p>
                <p className="mt-1 text-[14.5px] leading-[1.55] text-[#151311]">
                  {active.project.scope}
                </p>
              </div>
              <button
                type="button"
                autoFocus
                aria-label="Close project details"
                onClick={() => dialogRef.current?.close()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-[#151311] transition-transform duration-150 hover:bg-[#ece6de] active:scale-95 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {active.project.materials && active.project.materials.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[12px] text-[#6f6962]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#151311]">
                    <Layers className="w-3.5 h-3.5 text-[var(--color-brand-terracotta)]" />
                    Curated Materials
                  </span>
                  {active.project.timeline && (
                    <span className="inline-flex items-center gap-1 text-[#6f6962]">
                      <Clock className="w-3.5 h-3.5" />
                      {active.project.timeline}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {active.project.materials.map((mat) => (
                    <span
                      key={mat}
                      className="font-label rounded-full border border-black/10 bg-white px-3 py-1 text-[12px] text-[#151311]"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11.5px] text-[#6f6962]">
                <span>Interactive Studio Spec Walkthrough</span>
                <span className="font-label text-[11px] text-[var(--color-brand-terracotta)] font-medium">
                  Live Stageshow
                </span>
              </div>
              <ProjectStageshow project={active.project} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Link
                href="/contacts"
                onClick={() => dialogRef.current?.close()}
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#151311] px-6 text-[13.5px] font-medium text-white transition-transform duration-150 hover:bg-[#2e2824] active:scale-[0.97]"
              >
                <span>Inquire About Similar Space</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex h-11 items-center rounded-full border border-black/15 bg-white px-5 text-[13.5px] font-medium text-[#151311] transition-colors duration-150 hover:bg-[#ece6de] active:scale-[0.97] cursor-pointer"
              >
                Back to Projects
              </button>
            </div>
          </div>
        </div>
      )}

      {active?.kind === "philosophy" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 overflow-y-auto max-h-[85dvh]">
          <div className="lg:col-span-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="eyebrow font-label text-[11px] uppercase tracking-[0.14em] text-[#6f6962]">
                    Design Philosophy
                  </span>
                  <span className="h-px w-12 bg-black/15" />
                </div>
                <button
                  type="button"
                  autoFocus
                  aria-label="Close philosophy details"
                  onClick={() => dialogRef.current?.close()}
                  className="lg:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-[#151311] active:scale-95 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h1
                id={titleId}
                className="font-heading text-[30px] sm:text-[34px] font-normal leading-[1.12] tracking-[-0.025em] text-[#151311]"
              >
                Spaces that feel like you.
              </h1>
              <p className="text-[14.5px] leading-[1.6] text-[#6f6962]">
                Blending aesthetics with functionality, we pair Maruti Furniture’s craftsmanship heritage since 1981 with curated international sourcing and seamless turnkey execution.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICES.map((svc) => (
                <div
                  key={svc.id}
                  className="rounded-[14px] border border-black/8 bg-white p-3.5"
                >
                  <p className="text-[12px] font-medium text-[#151311]">
                    {svc.title}
                  </p>
                  <p className="mt-1 text-[12px] leading-[1.5] text-[#6f6962] line-clamp-3">
                    {svc.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/about-us"
                onClick={() => dialogRef.current?.close()}
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#151311] px-6 text-[13.5px] font-medium text-white transition-transform duration-150 hover:bg-[#2e2824] active:scale-[0.97]"
              >
                <span>Our Studio Story</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contacts"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex h-11 items-center rounded-full border border-black/15 bg-white px-5 text-[13.5px] font-medium text-[#151311] transition-colors duration-150 hover:bg-[#ece6de] active:scale-[0.97]"
              >
                Book a Consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="hidden lg:flex items-center justify-between">
              <span className="text-[12px] text-[#6f6962]">
                How every turnkey commission moves from concept to handover
              </span>
              <button
                type="button"
                aria-label="Close philosophy details"
                onClick={() => dialogRef.current?.close()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-[#151311] transition-transform duration-150 hover:bg-[#ece6de] active:scale-95 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ProjectStageshow project={PHILOSOPHY_PROJECT_PREVIEW} />
          </div>
        </div>
      )}
    </dialog>
  );
}
