"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/icons";
import {
  DURATION,
  EASE_OUT,
  SPRING_TACTILE,
} from "@/components/animations/motion-tokens";
import { BRAND } from "@/lib/furnituno-data";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";

export interface LegalBlock {
  id: string;
  title: string;
  body: string;
  showContactLinks?: boolean;
}

interface LegalPageHeaderProps {
  title: string;
  subtitle: string;
  activeRoute: "/privacy" | "/terms";
}

const LEGAL_DOC_LINKS = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of service" },
] as const;

export function LegalPageHeader({
  title,
  subtitle,
  activeRoute,
}: LegalPageHeaderProps) {
  return (
    <div className="flex flex-col gap-6 border-b border-black/10 dark:border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
      <div className="max-w-[660px] space-y-3">
        <p className="eyebrow font-label text-[13px] text-[#6f6962] dark:text-[#a89f95]">Legal</p>
        <BlurRevealHeading
          as="h1"
          tier="hero"
          className="font-heading text-[40px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8] md:text-[52px]"
        >
          {title}
        </BlurRevealHeading>
        <BlurRevealParagraph
          tier="hero"
          className="text-[15px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95]"
        >
          {subtitle}
        </BlurRevealParagraph>
      </div>

      <nav
        aria-label="Legal documents"
        className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full bg-[#f4f2ef] dark:bg-[#24201c] p-1"
      >
        {LEGAL_DOC_LINKS.map((item) => {
          const isCurrent = item.href === activeRoute;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent ? "page" : undefined}
              className={`inline-flex min-h-10 items-center rounded-full px-4 py-2 text-[13px] leading-none whitespace-nowrap no-underline transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)] ${
                isCurrent
                  ? "bg-white dark:bg-[#1d1a17] font-medium text-[#151311] dark:text-[#f4efe8] shadow-[0_1px_2px_rgba(21,19,17,0.06)]"
                  : "text-[#6f6962] dark:text-[#a89f95] hover:text-[#151311] dark:hover:text-[#f4efe8]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

interface LegalSectionsProps {
  blocks: LegalBlock[];
  idPrefix: string;
  navLabel: string;
}

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

function SectionBody({
  block,
  index,
  total,
  interactive,
}: {
  block: LegalBlock;
  index: number;
  total: number;
  interactive: boolean;
}) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2.5 font-label text-[12px] tracking-[0.12em] uppercase text-[#6f6962] dark:text-[#a89f95] tabular-nums">
        <span
          className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand-terracotta)]"
          aria-hidden="true"
        />
        <span>
          Section {formatIndex(index)} of {formatIndex(total - 1)}
        </span>
      </div>

      <div className="space-y-3">
        {interactive ? (
          <>
            <BlurRevealHeading
              as="h2"
              tier="section"
              className="font-heading text-[26px] sm:text-[30px] font-normal leading-[1.2] tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8]"
            >
              {block.title}
            </BlurRevealHeading>
            <BlurRevealParagraph
              tier="section"
              className="max-w-[62ch] text-[15px] sm:text-[15.5px] leading-[1.75] text-[#6f6962] dark:text-[#a89f95]"
            >
              {block.body}
            </BlurRevealParagraph>
          </>
        ) : (
          <>
            <h2 className="font-heading text-[26px] sm:text-[30px] font-normal leading-[1.2] tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8]">
              {block.title}
            </h2>
            <p className="max-w-[62ch] text-[15px] sm:text-[15.5px] leading-[1.75] text-[#6f6962] dark:text-[#a89f95]">
              {block.body}
            </p>
          </>
        )}
      </div>

      {block.showContactLinks && (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-black/8 dark:border-white/10 pt-4 text-[14px] text-[#151311] dark:text-[#f4efe8]">
          {interactive ? (
            <>
              <a
                href={BRAND.emailHref}
                className="inline-flex min-h-10 items-center gap-2 text-[#151311] dark:text-[#f4efe8] underline decoration-black/20 dark:decoration-white/25 underline-offset-4 transition-colors duration-200 hover:text-[var(--color-brand-terracotta)] hover:decoration-[var(--color-brand-terracotta)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)]"
              >
                <MailIcon className="h-4 w-4 text-[var(--color-brand-terracotta)]" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.phoneHref}
                className="inline-flex min-h-10 items-center gap-2 text-[#151311] dark:text-[#f4efe8] underline decoration-black/20 dark:decoration-white/25 underline-offset-4 transition-colors duration-200 hover:text-[var(--color-brand-terracotta)] hover:decoration-[var(--color-brand-terracotta)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)]"
              >
                <PhoneIcon className="h-4 w-4 text-[var(--color-brand-terracotta)]" />
                <span>{BRAND.phone}</span>
              </a>
            </>
          ) : (
            <>
              <span className="inline-flex min-h-10 items-center gap-2">
                <MailIcon className="h-4 w-4" />
                <span>{BRAND.email}</span>
              </span>
              <span className="inline-flex min-h-10 items-center gap-2">
                <PhoneIcon className="h-4 w-4" />
                <span>{BRAND.phone}</span>
              </span>
            </>
          )}
          <span className="inline-flex min-h-10 items-center gap-2 text-[#6f6962] dark:text-[#a89f95]">
            <MapPinIcon className="h-4 w-4 text-[#6f6962] dark:text-[#a89f95]" />
            <span>{BRAND.address}</span>
          </span>
        </div>
      )}
    </div>
  );
}

export function LegalSections({
  blocks,
  idPrefix,
  navLabel,
}: LegalSectionsProps) {
  const [activeId, setActiveId] = useState(blocks[0]?.id ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && blocks.some((block) => block.id === hash)) {
        setActiveId(hash);
      }
    };

    const rafId = window.requestAnimationFrame(syncFromHash);
    window.addEventListener("hashchange", syncFromHash);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [blocks]);

  const activeIndex = Math.max(
    0,
    blocks.findIndex((block) => block.id === activeId),
  );
  const activeBlock = blocks[activeIndex] ?? blocks[0];

  if (!activeBlock) return null;

  const activeTabId = `${idPrefix}-tab-${activeBlock.id}`;
  const panelId = `${idPrefix}-panel`;
  const hasPrevious = activeIndex > 0;
  const hasNext = activeIndex < blocks.length - 1;

  const selectSection = (id: string, focusIndex?: number) => {
    setActiveId(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
    if (typeof focusIndex === "number") {
      tabRefs.current[focusIndex]?.focus({ preventScroll: true });
    }
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    let nextIndex: number | undefined;

    switch (event.key) {
      case "ArrowDown":
        nextIndex = (currentIndex + 1) % blocks.length;
        break;
      case "ArrowUp":
        nextIndex = (currentIndex - 1 + blocks.length) % blocks.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = blocks.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextBlock = blocks[nextIndex];
    if (!nextBlock) return;
    selectSection(nextBlock.id, nextIndex);
  };

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      <aside className="rounded-[18px] bg-[#f4f2ef] dark:bg-[#1d1a17] dark:border dark:border-white/[0.08] p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-4">
        <div className="mb-3 flex items-center justify-between px-1">
          <p className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-[#6f6962] dark:text-[#a89f95]">
            On this page
          </p>
          <span className="font-label text-[12px] text-[#6f6962] dark:text-[#a89f95] tabular-nums">
            {formatIndex(activeIndex)}/{formatIndex(blocks.length - 1)}
          </span>
        </div>

        <LayoutGroup id={`${idPrefix}-legal-nav`}>
          <div
            role="tablist"
            aria-label={navLabel}
            aria-orientation="vertical"
            className="space-y-1"
          >
            {blocks.map((block, index) => {
              const selected = block.id === activeBlock.id;

              return (
                <button
                  key={block.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`${idPrefix}-tab-${block.id}`}
                  type="button"
                  role="tab"
                  aria-controls={panelId}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectSection(block.id)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={`group relative flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-[14px] leading-[1.35] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)] ${
                    selected
                      ? "font-medium text-[#151311] dark:text-[#f4efe8]"
                      : "text-[#6f6962] dark:text-[#a89f95] hover:bg-white/60 dark:hover:bg-[#24201c] hover:text-[#151311] dark:hover:text-[#f4efe8]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${idPrefix}-active-pill`}
                      aria-hidden="true"
                      transition={
                        reduceMotion ? { duration: 0 } : SPRING_TACTILE
                      }
                      className="absolute inset-0 rounded-xl bg-white dark:bg-[#24201c] shadow-[0_1px_3px_rgba(21,19,17,0.06)] ring-1 ring-black/[0.05] dark:ring-white/10"
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-3">
                    <span
                      className={`font-label text-[11px] tabular-nums transition-colors duration-200 ${
                        selected
                          ? "text-[var(--color-brand-terracotta)]"
                          : "text-[#6f6962]/75 dark:text-[#a89f95]/75 group-hover:text-[#151311] dark:group-hover:text-[#f4efe8]"
                      }`}
                    >
                      {formatIndex(index)}
                    </span>
                    <span>{block.title}</span>
                  </span>

                  <ArrowRightIcon
                    aria-hidden="true"
                    className={`relative z-10 h-3.5 w-3.5 shrink-0 transition-[opacity,transform,color] duration-200 ${
                      selected
                        ? "translate-x-0 text-[var(--color-brand-terracotta)] opacity-100"
                        : "-translate-x-1 text-[#6f6962] dark:text-[#a89f95] opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </aside>

      <div className="rounded-[18px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#1d1a17] p-6 sm:p-8 lg:col-span-8 lg:p-10">
        {/*
          Stack all panels in a 1x1 CSS grid sizer so the panel height always
          matches the tallest section across every breakpoint with zero shift.
        */}
        <div className="grid grid-cols-1">
          <div
            aria-hidden="true"
            className="pointer-events-none invisible hidden lg:grid col-start-1 row-start-1 grid-cols-1 select-none"
          >
            {blocks.map((block, index) => (
              <div key={block.id} className="col-start-1 row-start-1">
                <SectionBody
                  block={block}
                  index={index}
                  total={blocks.length}
                  interactive={false}
                />
              </div>
            ))}
          </div>

          <div
            id={panelId}
            role="tabpanel"
            aria-labelledby={activeTabId}
            tabIndex={0}
            className="col-start-1 row-start-1 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]/40 focus-visible:ring-offset-4 rounded-lg"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.section
                key={activeBlock.id}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
              >
                <SectionBody
                  block={activeBlock}
                  index={activeIndex}
                  total={blocks.length}
                  interactive
                />
              </motion.section>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-black/8 dark:border-white/10 pt-5">
          <button
            type="button"
            disabled={!hasPrevious}
            onClick={() => {
              const prev = blocks[activeIndex - 1];
              if (prev) selectSection(prev.id);
            }}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium text-[#151311] dark:text-[#f4efe8] transition-colors duration-200 hover:bg-[#f4f2ef] dark:hover:bg-[#24201c] disabled:pointer-events-none disabled:opacity-35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)]"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            disabled={!hasNext}
            onClick={() => {
              const next = blocks[activeIndex + 1];
              if (next) selectSection(next.id);
            }}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium text-[#151311] dark:text-[#f4efe8] transition-colors duration-200 hover:bg-[#f4f2ef] dark:hover:bg-[#24201c] disabled:pointer-events-none disabled:opacity-35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)]"
          >
            <span>Next</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
