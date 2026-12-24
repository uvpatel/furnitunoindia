
"use client";

import React, { useCallback, useEffect } from "react";
import {
  motion,
  useAnimationControls,
  useReducedMotion,
} from "motion/react";
import { DecorativeBackground } from "@/components/ui/decorative-background";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: string;
  initials: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Michael Grant",
    role: "Interior Design Client",
    quote:
      "The furniture completely transformed our living space. The quality, attention to detail, and overall experience were exceptional.",
    rating: "5.0",
    initials: "MG",
  },
  {
    id: 2,
    name: "Emma Rodriguez",
    role: "Homeowner",
    quote:
      "Every piece feels thoughtfully designed. The craftsmanship and elegance are exactly what we were looking for.",
    rating: "5.0",
    initials: "ER",
  },
  {
    id: 3,
    name: "David Kim",
    role: "Architect",
    quote:
      "A wonderful collection of furniture. The designs bring character and warmth to every corner of the space.",
    rating: "5.0",
    initials: "DK",
  },
  {
    id: 4,
    name: "Sophia Williams",
    role: "Residential Client",
    quote:
      "From the design to the final experience, everything felt premium. I would absolutely recommend Furnituno.",
    rating: "5.0",
    initials: "SW",
  },
  {
    id: 5,
    name: "Daniel Parker",
    role: "Interior Designer",
    quote:
      "Beautiful proportions, timeless finishes, and an incredible attention to detail. Exactly what modern interiors need.",
    rating: "5.0",
    initials: "DP",
  },
  {
    id: 6,
    name: "Olivia Martin",
    role: "Homeowner",
    quote:
      "The collection strikes the perfect balance between comfort and contemporary design. Absolutely love it.",
    rating: "5.0",
    initials: "OM",
  },
  {
    id: 7,
    name: "James Wilson",
    role: "Design Consultant",
    quote:
      "A refreshing furniture experience with thoughtful designs and quality that speaks for itself.",
    rating: "5.0",
    initials: "JW",
  },
  {
    id: 8,
    name: "Isabella Brown",
    role: "Residential Client",
    quote:
      "Our home feels more inviting and beautifully put together. The furniture makes such a difference.",
    rating: "5.0",
    initials: "IB",
  },
];

const firstColumn = testimonials.filter((_, i) => i % 2 === 0);
const secondColumn = testimonials.filter((_, i) => i % 2 !== 0);

function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  return (
    <div className="group rounded-[20px] bg-[#F0F0F0] dark:bg-[#24201c] p-[5px] transition-colors duration-300 hover:bg-[#E8E3DC] dark:hover:bg-[#2d2823]">
      {/* Main quote card */}
      <div className="relative flex min-h-[218px] flex-col justify-between rounded-[16px] border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1d1a17] p-5 shadow-[0_3px_12px_rgba(0,0,0,0.07)] dark:shadow-[0_3px_14px_rgba(0,0,0,0.3)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_12px_28px_rgba(0,0,0,0.09)] dark:group-hover:shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-1 text-[12px] font-medium text-[#393939] dark:text-[#d5ccc2]">
          <span>{testimonial.rating}</span>
          <span className="text-[#E5A72F]">★</span>
          <span>Rating</span>
        </div>

        <p className="my-7 text-[15px] font-medium leading-[1.65] tracking-[-0.35px] text-[#222222] dark:text-[#f4efe8]">
          &ldquo;{testimonial.quote}&rdquo;
        </p>

        <span className="text-[11px] font-medium uppercase tracking-[0.13em] text-[#A09A93] dark:text-[#a89f95]">
          Verified experience
        </span>
      </div>

      {/* Customer information */}
      <div className="flex items-center gap-3 px-3 py-3">
        <div className="flex size-[42px] shrink-0 items-center justify-center rounded-full border border-black/5 dark:border-white/10 bg-[#D8D1C8] dark:bg-[#352e29] text-[12px] font-semibold text-[#39332D] dark:text-[#f4efe8]">
          {testimonial.initials}
        </div>

        <div className="min-w-0">
          <h4 className="truncate text-[13px] font-semibold text-[#252525] dark:text-[#f4efe8]">
            {testimonial.name}
          </h4>
          <p className="mt-0.5 truncate text-[12px] text-[#777777] dark:text-[#a89f95]">
            {testimonial.role}
          </p>
        </div>
      </div>
    </div>
  );
}

function MarqueeColumn({
  items,
  direction = "up",
  duration = 30,
}: {
  items: Testimonial[];
  direction?: "up" | "down";
  duration?: number;
}) {
  const controls = useAnimationControls();
  const shouldReduceMotion = useReducedMotion();

  const play = useCallback(() => {
    if (shouldReduceMotion) return;

    controls.start({
      y: direction === "up" ? ["0%", "-50%"] : ["-50%", "0%"],
      transition: {
        duration,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      },
    });
  }, [controls, direction, duration, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    controls.set({
      y: direction === "up" ? "0%" : "-50%",
    });

    play();

    return () => controls.stop();
  }, [controls, direction, play, shouldReduceMotion]);

  const contentGroups = shouldReduceMotion
    ? [items]
    : [items, items];

  return (
    <div
      className="relative h-full min-h-0 overflow-hidden"
      onMouseEnter={() => controls.stop()}
      onMouseLeave={play}
      onFocusCapture={() => controls.stop()}
      onBlurCapture={play}
    >
      <motion.div
        animate={controls}
        className="flex flex-col"
      >
        {contentGroups.map((group, groupIndex) => (
          <div
            key={groupIndex}
            className="flex flex-col gap-4 pb-4"
          >
            {group.map((item, index) => (
              <TestimonialCard
                key={`${item.id}-${groupIndex}-${index}`}
                testimonial={item}
              />
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-white dark:bg-[#151311] py-20 md:py-28 transition-colors duration-200"
    >
      <DecorativeBackground variant="editorial-left" />
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:px-20">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start"
        >
          <span className="mb-7 inline-flex items-center rounded-full border border-black/[0.06] dark:border-white/10 bg-[#F5F5F3] dark:bg-[#24201c] px-4 py-2 font-body text-[12px] font-medium text-[#454545] dark:text-[#d5ccc2]">
            Testimonials
          </span>

          <h2 className="max-w-[520px] font-heading text-[clamp(2rem,4.5vw,3.375rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#171717] dark:text-[#f4efe8]">
            Trusted by industry experts worldwide.
          </h2>

          <p className="mt-5 max-w-[420px] font-body text-[15px] leading-[1.8] text-[#888888] dark:text-[#a89f95] md:text-[16px]">
            <span className="font-medium text-[#242424] dark:text-[#f4efe8]">
              Our clients&apos; stories
            </span>{" "}
            highlight the passion, craftsmanship, and creativity behind every
            piece we create.
          </p>

          <a
            href="/contacts"
            className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#A56247] px-7 py-3.5 font-body text-[13px] font-semibold text-white transition-all duration-300 hover:bg-[#8F5039] dark:hover:bg-[#b87356] hover:shadow-lg"
          >
            Contact Us
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>

          {/* Trust / categories */}
          <div className="mt-10 w-full lg:mt-20">
            <p className="mb-5 font-body text-[13px] text-[#999999] dark:text-[#a89f95]">
              Designed for timeless spaces:
            </p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              {["RESIDENTIAL", "HOSPITALITY", "INTERIORS"].map((label) => (
                <span
                  key={label}
                  className="font-heading text-[12px] font-bold tracking-[0.12em] text-[#444444] dark:text-[#d5ccc2]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT TESTIMONIAL MARQUEE */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative h-[600px] min-h-0 w-full"
        >
          {/* Top fade */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-white via-white/75 dark:from-[#151311] dark:via-[#151311]/75 to-transparent" />

          {/* Bottom fade */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-white via-white/75 dark:from-[#151311] dark:via-[#151311]/75 to-transparent" />

          {/* Vertical marquee: 1 readable column on small phones, 2 columns from sm+ */}
          <div className="grid h-full grid-cols-1 gap-3 overflow-hidden sm:grid-cols-2 sm:gap-4">

            <MarqueeColumn
              items={firstColumn}
              direction="up"
              duration={32}
            />

            <div className="hidden h-full sm:block">
              <MarqueeColumn
                items={secondColumn}
                direction="down"
                duration={38}
              />
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
