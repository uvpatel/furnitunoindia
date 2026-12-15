"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { HERO_ASSETS, PRODUCTS } from "@/lib/furnituno-data";
import { EASE_OUT } from "@/components/animations/motion-tokens";
import { ArrowUpRightIcon } from "../icons";

export function HeroSection() {
  const sofa = PRODUCTS.find((p) => p.slug === "the-57-sofa") ?? PRODUCTS[0];
  const chair = PRODUCTS.find((p) => p.slug === "eden-rock") ?? PRODUCTS[1];
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const pendantsY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const chairY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  return (
    <section ref={heroRef} className="bp-hero-shell pt-1">
      <div className="relative overflow-hidden rounded-[24px] bg-[#f4f2ef] px-6 pt-12 pb-10 md:px-16 md:pt-16 md:pb-16 lg:min-h-[756px] lg:flex lg:items-center">
        {/* Left Content Column */}
        <div className="relative z-10 max-w-[560px] space-y-6">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduceMotion ? 0.18 : 0.36, ease: EASE_OUT }}
            className="text-[14px] font-normal tracking-[0.01em] text-[#6f6962]"
          >
            Modern Family House
          </motion.p>

          <motion.h1
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.54, ease: EASE_OUT }}
            className="font-display text-[44px] sm:text-[54px] lg:text-[64px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]"
          >
            Bespoke Design Studio
          </motion.h1>

          <motion.p
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0.2 : 0.48,
              delay: reduceMotion ? 0 : 0.07,
              ease: EASE_OUT,
            }}
            className="text-[16px] leading-[1.6] text-[#6f6962] max-w-[440px]"
          >
            Blending bespoke Indian artistry with world-class designs — tailored furniture for homes, hotels, and commercial spaces.
          </motion.p>

          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0.2 : 0.44,
              delay: reduceMotion ? 0 : 0.12,
              ease: EASE_OUT,
            }}
            className="pt-1"
          >
            <Link
              href="/collections"
              className="brand-button group inline-flex h-[46px] items-center gap-2.5 rounded-full px-6 text-[14px] font-medium"
            >
              <span>Discover More</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          {/* Floating Hero Product Cards */}
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-[490px]">
            {[
              { item: chair, tag: "Bespoke", delay: 0.16 },
              { item: sofa, tag: "Custom", delay: 0.21 },
            ].map(({ item, tag, delay }) => (
              <motion.div
                key={item.slug}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0.2 : 0.45,
                  delay: reduceMotion ? 0 : delay,
                  ease: EASE_OUT,
                }}
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="group flex items-center gap-3.5 rounded-[16px] bg-white p-3 shadow-[0_4px_20px_rgba(21,19,17,0.04)] transition-[transform,box-shadow] duration-250 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(21,19,17,0.08)]"
                >
                  <div className="w-[62px] h-[62px] rounded-[12px] bg-[#f4f2ef] shrink-0 overflow-hidden">
                    <img
                      src={item.studioImage}
                      alt={item.name}
                      className="w-full h-full object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[15px] font-normal leading-snug text-[#151311] truncate brand-link-group">
                      {item.name}
                    </p>
                    <p className="text-[13px] text-[#6f6962] pt-0.5">
                      {item.category} ·{" "}
                      <span className="text-[var(--color-brand-terracotta)] font-medium">
                        {tag}
                      </span>
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Layered Visuals (Pendants + Lounge Chair) with gentle scroll parallax */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.65, ease: EASE_OUT }}
          className="relative mt-10 lg:mt-0 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[54%] flex flex-col items-center justify-end pointer-events-none select-none"
        >
          <motion.img
            src={HERO_ASSETS.pendants}
            alt="Suspended dome pendant lamps"
            style={reduceMotion ? undefined : { y: pendantsY }}
            className="w-[170px] sm:w-[210px] lg:w-[235px] lg:absolute lg:top-0 lg:left-[30%] object-contain"
          />
          <motion.img
            src={HERO_ASSETS.chair}
            alt="Sculpted upholstered lounge chair"
            style={reduceMotion ? undefined : { y: chairY }}
            className="w-[320px] sm:w-[420px] lg:w-[495px] lg:mr-8 lg:mb-2 object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
}
