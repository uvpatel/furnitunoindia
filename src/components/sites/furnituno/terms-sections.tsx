"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";

interface TermsBlock {
  id: string;
  title: string;
  body: string;
}

export function TermsSections({ blocks }: { blocks: TermsBlock[] }) {
  const [activeId, setActiveId] = useState(blocks[0]?.id ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduceMotion = useReducedMotion();
  const activeBlock = blocks.find((block) => block.id === activeId) ?? blocks[0];

  if (!activeBlock) return null;

  const activeTabId = `terms-tab-${activeBlock.id}`;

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
    setActiveId(nextBlock.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <aside className="lg:col-span-4 rounded-[18px] bg-[#f4f2ef] p-6 space-y-2.5">
        <p className="text-[14px] font-medium text-[#151311]">On this page</p>
        <div
          role="tablist"
          aria-label="Terms of service sections"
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
                id={`terms-tab-${block.id}`}
                type="button"
                role="tab"
                aria-controls="terms-panel"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(block.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`flex min-h-11 w-full items-center rounded-lg px-3 py-2 text-left text-[14px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)] ${
                  selected
                    ? "bg-white font-medium text-[#151311]"
                    : "text-[#6f6962] hover:bg-white/70 hover:text-[#151311]"
                }`}
              >
                {block.title}
              </button>
            );
          })}
        </div>
      </aside>

      <div
        id="terms-panel"
        role="tabpanel"
        aria-labelledby={activeTabId}
        tabIndex={0}
        className="min-h-[270px] outline-none sm:min-h-[240px] lg:col-span-8 lg:min-h-[220px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={activeBlock.id}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT }}
            className="space-y-2.5 py-2"
          >
            <h2 className="font-heading text-[26px] font-normal text-[#151311]">
              {activeBlock.title}
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#6f6962]">
              {activeBlock.body}
            </p>
          </motion.section>
        </AnimatePresence>
      </div>
    </div>
  );
}
