"use client";

import React, { useState, ViewTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ProductItem } from "@/types/furnituno";
import { IMAGE_SIZES } from "@/lib/assets/images";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import {
  DURATION,
  EASE_OUT,
  SPRING_TACTILE,
} from "@/components/animations/motion-tokens";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { useStore } from "./store-provider";
import { ProductCard } from "./product-card";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  HeartIcon,
  ServiceGlyph,
} from "./icons";

export function ProductDetailClient({
  product,
  related,
  prevProduct,
  nextProduct,
}: {
  product: ProductItem;
  related: ProductItem[];
  prevProduct?: ProductItem;
  nextProduct?: ProductItem;
}) {
  const router = useRouter();
  const { addToBag, setBagOpen, toggleWishlist, isWishlisted } = useStore();
  const reduceMotion = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [selectedFinish, setSelectedFinish] = useState<string>(
    product.swatches[0]?.name ?? "Custom Studio Finish"
  );
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [openAcc, setOpenAcc] = useState<string>("Materials");

  const saved = isWishlisted(product.slug);
  const slides = product.gallery;

  const handleAddToBag = () => {
    addToBag(product, selectedFinish, qty);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  const accordions = [
    { title: "Materials", body: product.materials },
    { title: "Craftsmanship", body: product.craftsmanship },
    { title: "Sourcing & Delivery", body: product.sourcing },
  ];

  const handleRequestQuote = () => {
    addToBag(product, selectedFinish, qty);
    setBagOpen(false);
    router.push("/checkout");
  };

  return (
    <div className="bp-container py-8 md:py-12 space-y-16">
      {/* Breadcrumb */}
      <nav className="text-[13px] text-[#6f6962] dark:text-[#a89f95] flex items-center gap-2">
        <Link href="/collections" className="brand-link">
          Collections
        </Link>
        <span>›</span>
        <Link
          href={`/${product.categorySlug}`}
          className="brand-link"
        >
          {product.category}
        </Link>
      </nav>

      {/* Top Two-Column Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-7 space-y-3.5">
          <ViewTransition
            name={`product-image-${product.slug}`}
            share="morph"
            default="none"
          >
            <div
              className={`relative overflow-hidden rounded-[20px] aspect-[4/4.3] ${
                product.galleryFits?.[slideIdx] === "cover"
                  ? "bg-[#f4f2ef] dark:bg-[#24201c]"
                  : "bg-[#f4f2ef] dark:bg-[#e8e2da]"
              }`}
            >
            <AnimatePresence mode="wait">
              <motion.button
                key={slides[slideIdx]}
                type="button"
                aria-label={zoomed ? "Reset zoom" : "Zoom product image"}
                onClick={() => setZoomed((z) => !z)}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                animate={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: zoomed ? 1.2 : 1 }
                }
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: DURATION.ui, ease: EASE_OUT }}
                className={`relative block h-full w-full ${
                  zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                }`}
              >
                <OptimizedImage
                  src={slides[slideIdx]}
                  alt={`${product.name} view ${slideIdx + 1}`}
                  fill
                  isLcp={slideIdx === 0}
                  loading="eager"
                  preset="hero"
                  sizes="(max-width: 1023px) calc(100vw - 40px), 58vw"
                  className={
                    product.galleryFits?.[slideIdx] === "cover"
                      ? "object-cover object-center"
                      : "object-contain object-center p-6 sm:p-10 mix-blend-multiply"
                  }
                />
              </motion.button>
            </AnimatePresence>

            <button
              type="button"
              aria-label="Previous image"
              onClick={() => {
                setZoomed(false);
                setSlideIdx((i) => (i - 1 + slides.length) % slides.length);
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#151311] flex items-center justify-center shadow-sm hover:bg-white brand-link active:scale-95 transition-transform duration-150 cursor-pointer"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => {
                setZoomed(false);
                setSlideIdx((i) => (i + 1) % slides.length);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#151311] flex items-center justify-center shadow-sm hover:bg-white brand-link active:scale-95 transition-transform duration-150 cursor-pointer"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`View image ${idx + 1}`}
                  onClick={() => {
                    setZoomed(false);
                    setSlideIdx(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === slideIdx
                      ? "w-5 bg-[var(--color-brand-terracotta)]"
                      : "w-1.5 bg-[#151311]/25 hover:bg-[var(--color-brand-sage)]"
                  }`}
                />
              ))}
            </div>
          </div>
          </ViewTransition>

          <div className="grid grid-cols-4 gap-3 max-w-[340px]">
            {slides.map((src, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setZoomed(false);
                  setSlideIdx(idx);
                }}
                className={`relative aspect-square overflow-hidden rounded-[12px] p-1.5 cursor-pointer transition-[opacity,transform,box-shadow] duration-200 active:scale-95 ${
                  product.galleryFits?.[idx] === "cover"
                    ? "bg-[#f4f2ef] dark:bg-[#24201c]"
                    : "bg-[#f4f2ef] dark:bg-[#e8e2da]"
                } ${
                  idx === slideIdx
                    ? "ring-2 ring-[var(--color-brand-terracotta)]"
                    : "opacity-75 hover:opacity-100"
                }`}
              >
                <OptimizedImage
                  src={src}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  fill
                  preset="thumbnail"
                  sizes={IMAGE_SIZES.thumbnail}
                  className={`rounded-[8px] ${
                    product.galleryFits?.[idx] === "cover"
                      ? "object-cover object-center"
                      : "object-contain object-center p-1 mix-blend-multiply"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Info & Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2.5">
            <p className="eyebrow font-label text-[13px] text-[#6f6962] dark:text-[#a89f95]">{product.category}</p>
            <BlurRevealHeading
              as="h1"
              tier="hero"
              className="font-heading text-[clamp(1.875rem,4vw,2.625rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8]"
            >
              {product.name}
            </BlurRevealHeading>
            <BlurRevealParagraph
              tier="hero"
              className="text-[15px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95] pt-1"
            >
              {product.shortDescription}
            </BlurRevealParagraph>
          </div>

          {/* Swatch Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#6f6962] dark:text-[#a89f95]">
                Finish: <span className="text-[#151311] dark:text-[#f4efe8] font-medium">{selectedFinish}</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-2.5">
              {product.swatches.map((sw) => {
                const active = selectedFinish === sw.name;
                return (
                  <motion.button
                    key={sw.name}
                    type="button"
                    aria-label={sw.name}
                    title={sw.name}
                    whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                    onClick={() => setSelectedFinish(sw.name)}
                    className={`w-9 h-9 sm:w-8 sm:h-8 rounded-full border cursor-pointer transition-transform duration-150 ${
                      active
                        ? "ring-2 ring-[var(--color-brand-terracotta)] ring-offset-2 ring-offset-white dark:ring-offset-[#151311] scale-105"
                        : "border-black/15 dark:border-white/25 hover:scale-105"
                    }`}
                    style={{ backgroundColor: sw.color }}
                  />
                );
              })}
            </div>
          </div>

          {/* Quantity + Bag CTAs */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-between h-12 px-1.5 rounded-full bg-[#f4f2ef] dark:bg-[#24201c] w-[112px] sm:w-[120px] shrink-0">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="inline-flex h-10 w-9 items-center justify-center text-[18px] text-[#6f6962] dark:text-[#a89f95] brand-link active:scale-90 transition-transform cursor-pointer"
                >
                  −
                </button>
                <span className="text-[15px] font-medium text-[#151311] dark:text-[#f4efe8]">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  className="inline-flex h-10 w-9 items-center justify-center text-[18px] text-[#6f6962] dark:text-[#a89f95] brand-link active:scale-90 transition-transform cursor-pointer"
                >
                  +
                </button>
              </div>

              <motion.button
                type="button"
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                onClick={handleAddToBag}
                className="brand-button flex-1 h-12 rounded-full text-[15px] font-medium cursor-pointer"
              >
                {addedFeedback ? "Added to bag ✓" : "Add to bag"}
              </motion.button>
            </div>

            <button
              type="button"
              onClick={handleRequestQuote}
              className="brand-button-secondary w-full h-12 rounded-full bg-transparent text-[15px] font-medium cursor-pointer"
            >
              Request bespoke quote
            </button>

            <motion.button
              type="button"
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              onClick={() => toggleWishlist(product.slug)}
              className={`inline-flex items-center gap-2 text-[14px] brand-link pt-1 cursor-pointer ${
                saved ? "font-medium text-[var(--color-brand-terracotta)]" : "text-[#151311] dark:text-[#f4efe8]"
              }`}
            >
              <motion.span
                key={saved ? "saved" : "unsaved"}
                initial={reduceMotion ? false : { scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={SPRING_TACTILE}
                className="inline-flex"
              >
                <HeartIcon
                  filled={saved}
                  className={`w-4 h-4 ${saved ? "text-[var(--color-brand-terracotta)]" : ""}`}
                />
              </motion.span>
              <span>{saved ? "Saved to wishlist" : "Save for later"}</span>
            </motion.button>
          </div>

          {/* Guarantees */}
          <div className="space-y-3 border-t border-black/10 dark:border-white/10 pt-5 text-[14px] text-[#6f6962] dark:text-[#a89f95]">
            <div className="flex items-center gap-3">
              <ServiceGlyph type="bespoke" className="w-4 h-4 text-[var(--color-brand-terracotta)] shrink-0" />
              <span>Custom materials, finishes, and dimensions tailored to your space</span>
            </div>
            <div className="flex items-center gap-3">
              <ServiceGlyph type="sourcing" className="w-4 h-4 text-[var(--color-brand-terracotta)] shrink-0" />
              <span>Curated global sourcing &amp; doorstep delivery across India</span>
            </div>
            <div className="flex items-center gap-3">
              <ServiceGlyph type="turnkey" className="w-4 h-4 text-[var(--color-brand-terracotta)] shrink-0" />
              <span>Turnkey coordination for residential, hotel &amp; commercial projects</span>
            </div>
          </div>

          {/* Accordions */}
          <div className="divide-y divide-black/10 dark:divide-white/10 border-t border-b border-black/10 dark:border-white/10">
            {accordions.map((acc) => {
              const isOpen = openAcc === acc.title;
              return (
                <div key={acc.title} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenAcc(isOpen ? "" : acc.title)}
                    className="flex w-full items-center justify-between text-left text-[15px] font-medium text-[#151311] dark:text-[#f4efe8] brand-link cursor-pointer"
                  >
                    <span>{acc.title}</span>
                    <span
                      className={`text-[18px] transition-colors duration-200 ${
                        isOpen ? "text-[var(--color-brand-terracotta)]" : "text-[#6f6962] dark:text-[#a89f95]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
                        }
                        animate={
                          reduceMotion
                            ? { opacity: 1 }
                            : { opacity: 1, height: "auto" }
                        }
                        exit={
                          reduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0 }
                        }
                        transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="mt-2.5 text-[14px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95]">
                          {acc.body}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* About this piece & Specification card */}
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0.18 : 0.48, ease: EASE_OUT }}
        className="rounded-[24px] bg-[#f4f2ef] dark:bg-[#1d1a17] dark:border dark:border-white/[0.08] p-5 sm:p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10"
      >
        <div className="lg:col-span-6 space-y-3">
          <p className="eyebrow font-label text-[13px] font-medium text-[#151311] dark:text-[#f4efe8]">About this piece</p>
          <BlurRevealParagraph
            tier="section"
            className="text-[15px] leading-[1.7] text-[#6f6962] dark:text-[#a89f95]"
          >
            {product.about}
          </BlurRevealParagraph>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <p className="eyebrow font-label text-[13px] font-medium text-[#151311] dark:text-[#f4efe8]">Specification</p>
          <dl className="divide-y divide-black/10 dark:divide-white/10 text-[14px]">
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-[#6f6962] dark:text-[#a89f95]">Material</dt>
              <dd className="sm:col-span-2 text-[#151311] dark:text-[#f4efe8] font-medium break-words">{product.materials}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-[#6f6962] dark:text-[#a89f95]">Finish</dt>
              <dd className="sm:col-span-2 text-[#151311] dark:text-[#f4efe8] font-medium break-words">{selectedFinish}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-[#6f6962] dark:text-[#a89f95]">Category</dt>
              <dd className="sm:col-span-2 text-[#151311] dark:text-[#f4efe8] font-medium">{product.category}</dd>
            </div>
            {product.dimensions && product.dimensions.length > 0 && (
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-[#6f6962] dark:text-[#a89f95]">Dimensions</dt>
                <dd className="sm:col-span-2 text-[#151311] dark:text-[#f4efe8] font-medium">
                  {product.dimensions.join(" · ")}
                </dd>
              </div>
            )}
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-[#6f6962] dark:text-[#a89f95]">Customization</dt>
              <dd className="sm:col-span-2 text-[#151311] dark:text-[#f4efe8] font-medium break-words">{product.customization}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="text-[#6f6962] dark:text-[#a89f95]">Studio</dt>
              <dd className="sm:col-span-2 text-[#151311] dark:text-[#f4efe8] font-medium">{product.origin}</dd>
            </div>
          </dl>
        </div>
      </motion.div>

      {/* Related Products */}
      <div className="relative isolate overflow-hidden space-y-7 pb-12">
        <BlurRevealHeading
          as="h2"
          tier="section"
          className="font-heading text-[30px] font-normal text-[#151311] dark:text-[#f4efe8]"
        >
          You may also like
        </BlurRevealHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
          {related.map((p, idx) => (
            <motion.div
              key={p.slug}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.16 : 0.42,
                delay: reduceMotion ? 0 : idx * 0.05,
                ease: EASE_OUT,
              }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Prev / Next navigation */}
      <div className="border-t border-black/10 dark:border-white/10 pt-6 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 text-[14px] text-[#151311] dark:text-[#f4efe8]">
        {prevProduct ? (
          <Link href={`/products/${prevProduct.slug}`} className="brand-link">
            ‹ {prevProduct.name}
          </Link>
        ) : (
          <span />
        )}
        {nextProduct ? (
          <Link href={`/products/${nextProduct.slug}`} className="brand-link">
            {nextProduct.name} ›
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
