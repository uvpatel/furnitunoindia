"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BRAND, PRODUCTS } from "@/lib/furnituno-data";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { useStore } from "@/components/sites/furnituno/store-provider";
import { ProductCard } from "@/components/sites/furnituno/product-card";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";
import { DecorativeBackground } from "@/components/ui/decorative-background";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";

export default function CartPage() {
  const { bag, updateBagQty, removeFromBag } = useStore();
  const reduceMotion = useReducedMotion();
  const totalCount = bag.reduce((sum, i) => sum + i.quantity, 0);
  const suggestions = PRODUCTS.slice(4, 8);

  return (
    <div className="relative isolate overflow-hidden">
      <DecorativeBackground variant="top-right" size="md" hideOnMobile seed={2857} />
      <div className="bp-container pt-12 pb-24 md:pt-16 md:pb-32 space-y-16">
      <BlurRevealHeading
        as="h1"
        tier="hero"
        className="font-heading text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8]"
      >
        Your bag
      </BlurRevealHeading>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-4">
          {bag.length === 0 ? (
            <div className="rounded-[20px] bg-[#f4f2ef] dark:bg-[#1d1a17] py-16 px-6 text-center">
              <p className="text-[15px] text-[#6f6962] dark:text-[#a89f95]">Your bag is empty.</p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout" initial={false}>
              {bag.map((item) => (
                <motion.div
                  layout={!reduceMotion}
                  key={`${item.slug}-${item.finish}`}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96, transition: { duration: DURATION.fast } }
                  }
                  transition={{ duration: DURATION.ui, ease: EASE_OUT }}
                  className="flex items-start sm:items-center gap-3 sm:gap-5 rounded-[20px] bg-[#f4f2ef] dark:bg-[#1d1a17] dark:border dark:border-white/[0.08] p-3.5 sm:p-4"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-white dark:bg-[#e8e2da] overflow-hidden shrink-0"
                  >
                    <OptimizedImage
                      src={item.image}
                      alt={item.name}
                      fill
                      preset="thumbnail"
                      sizes="96px"
                      className="object-contain p-2"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 space-y-1">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-heading text-[18px] text-[#151311] dark:text-[#f4efe8] block truncate brand-link"
                    >
                      {item.name}
                    </Link>
                    <p className="text-[13px] text-[#6f6962] dark:text-[#a89f95]">
                      {item.category} · {item.finish}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                      <div className="inline-flex items-center rounded-full bg-white dark:bg-[#24201c] px-1 h-9 gap-1 text-[13px] text-[#151311] dark:text-[#f4efe8]">
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.slug, item.finish, -1)}
                          aria-label="Decrease quantity"
                          className="inline-flex h-8 w-8 items-center justify-center text-[#6f6962] dark:text-[#a89f95] brand-link active:scale-90 transition-transform cursor-pointer"
                        >
                          −
                        </button>
                        <span className="min-w-[18px] text-center font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.slug, item.finish, 1)}
                          aria-label="Increase quantity"
                          className="inline-flex h-8 w-8 items-center justify-center text-[#6f6962] dark:text-[#a89f95] brand-link active:scale-90 transition-transform cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromBag(item.slug, item.finish)}
                        className="text-[13px] text-[#6f6962] dark:text-[#a89f95] brand-link cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}

          <Link
            href="/collections"
            className="inline-block pt-2 text-[14px] font-medium text-[#151311] dark:text-[#f4efe8] brand-link"
          >
            ← Continue exploring collections
          </Link>
        </div>

        <aside className="lg:col-span-4 rounded-[20px] bg-[#f4f2ef] dark:bg-[#1d1a17] dark:border dark:border-white/[0.08] p-6 space-y-5">
          <p className="text-[14px] font-medium text-[#151311] dark:text-[#f4efe8]">Selection summary</p>
          <div className="space-y-2.5 text-[14px]">
            <div className="flex justify-between gap-4">
              <span className="text-[#6f6962] dark:text-[#a89f95]">Selected pieces</span>
              <span className="text-right text-[var(--color-brand-terracotta)] font-medium">{totalCount}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6f6962] dark:text-[#a89f95]">Customization</span>
              <span className="text-right text-[#151311] dark:text-[#f4efe8]">Materials &amp; dimensions</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6f6962] dark:text-[#a89f95]">Studio support</span>
              <span className="text-right text-[#151311] dark:text-[#f4efe8]">Pan-India coordination</span>
            </div>
          </div>

          <Link
            href="/checkout"
            className="brand-button h-12 w-full rounded-full text-[14px] font-medium inline-flex items-center justify-center gap-2"
          >
            <span>Proceed to quote request</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </Link>

          <p className="break-words text-[12px] text-[#6f6962] dark:text-[#a89f95] text-center">
            Direct assistance: {BRAND.phone} · {BRAND.email}
          </p>
        </aside>
      </div>

      <div className="border-t border-black/10 dark:border-white/10 pt-12 space-y-7">
        <BlurRevealHeading
          as="h2"
          tier="section"
          className="font-heading text-[28px] font-normal text-[#151311] dark:text-[#f4efe8]"
        >
          Pairs well with
        </BlurRevealHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
          {suggestions.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
