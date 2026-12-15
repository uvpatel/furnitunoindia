
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { FAQS, TESTIMONIALS } from "@/lib/furnituno-data";
import { Reveal } from "../animations/reveal";
import { ArrowUpRightIcon, StarIcon } from "../sites/furnituno/icons";
import { FaqAccordion } from "../sites/furnituno/home/faq-accordion";

// Inside your existing page component:
export default function Testimonial() {
  
const [activeTestimonial, setActiveTestimonial] = useState(0);

const nextTestimonials = () => {
  setActiveTestimonial((current) =>
    (current + 1) % TESTIMONIALS.length
  );
};

const previousTestimonials = () => {
  setActiveTestimonial((current) =>
    (current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
  );
};

const visibleTestimonials = Array.from(
  { length: Math.min(2, TESTIMONIALS.length) },
  (_, index) =>
    TESTIMONIALS[(activeTestimonial + index) % TESTIMONIALS.length]
);



    



return (
  <Reveal className="bp-container space-y-20 py-12 md:py-20">

    {/* TESTIMONIALS */}
    <section className="space-y-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

        <div className="space-y-3">
          <p className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.18em] text-[#A56247]">
            Testimonials
          </p>

          <h2 className="max-w-[550px] font-heading text-[34px] font-normal leading-[1.15] tracking-[-0.035em] text-[#29231F] md:text-[46px]">
            Stories from the people who
            <span className="text-[#A56247]"> love good design.</span>
          </h2>

          <p className="max-w-[440px] text-[14px] leading-[1.7] text-[#777069]">
            Discover what our clients have to say about their experience
            with Furnituno.
          </p>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center gap-3">

          <span className="mr-2 font-label text-[12px] tracking-wide text-[#827970]">
            {String(activeTestimonial + 1).padStart(2, "0")} /{" "}
            {String(TESTIMONIALS.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={previousTestimonials}
            aria-label="Previous testimonials"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DAD3CB] text-[#29231F] transition-all duration-300 hover:border-[#A56247] hover:bg-[#A56247] hover:text-white"
          >
            <span className="text-xl">←</span>
          </button>

          <button
            type="button"
            onClick={nextTestimonials}
            aria-label="Next testimonials"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#A56247] text-white transition-all duration-300 hover:bg-[#874E39]"
          >
            <span className="text-xl">→</span>
          </button>

        </div>
      </div>

      {/* Testimonial Slider */}
      <div className="overflow-hidden">

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTestimonial}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >

            {visibleTestimonials.map((t, index) => (
              <article
                key={`${activeTestimonial}-${t.author}`}
                className="flex min-h-[290px] flex-col justify-between rounded-[20px] bg-[#F3F0EB] p-7 md:p-9"
              >

                {/* Rating */}
                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-1 text-[#A56247]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon
                        key={i}
                        className="h-[15px] w-[15px]"
                      />
                    ))}
                  </div>

                  <span className="font-heading text-[46px] leading-none text-[#D5C8B9]">
                    “
                  </span>

                </div>

                {/* Review */}
                <p className="py-6 font-body text-[19px] leading-[1.55] tracking-[-0.015em] text-[#29231F] md:text-[21px]">
                  {t.quote}
                </p>

                {/* Customer Details */}
                <div className="flex items-center gap-3 border-t border-[#DED8D0] pt-5">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DDD1C3] font-heading text-[15px] text-[#71533F]">
                    {t.author
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")
                      .toUpperCase()}
                  </div>

                  <div>
                    <p className="text-[14px] font-medium text-[#29231F]">
                      {t.author}
                    </p>

                    <p className="mt-0.5 font-label text-[12px] text-[#827970]">
                      {t.role}
                    </p>
                  </div>

                  <div className="ml-auto font-label text-[11px] uppercase tracking-[0.12em] text-[#A56247]">
                    Client
                  </div>

                </div>

              </article>
            ))}

          </motion.div>
        </AnimatePresence>

      </div>

      {/* Slider Indicators */}
      <div className="flex items-center justify-center gap-2 pt-1">
        {TESTIMONIALS.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveTestimonial(index)}
            aria-label={`Go to testimonial ${index + 1}`}
            aria-current={activeTestimonial === index ? "true" : undefined}
            className={`h-[5px] rounded-full transition-all duration-300 ${
              activeTestimonial === index
                ? "w-8 bg-[#A56247]"
                : "w-[5px] bg-[#D5CCC2] hover:bg-[#A56247]"
            }`}
          />
        ))}
      </div>

    </section>


    {/* FREQUENT QUESTIONS */}
    <section className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">

      {/* Left Content */}
      <div className="space-y-5 lg:col-span-5">

        <p className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.18em] text-[#A56247]">
          Need to know more?
        </p>

        <h2 className="max-w-[420px] font-heading text-[34px] font-normal leading-[1.15] tracking-[-0.035em] text-[#29231F] md:text-[44px]">
          A few things you might be
          <span className="text-[#A56247]"> wondering.</span>
        </h2>

        <p className="max-w-[360px] text-[14px] leading-[1.8] text-[#777069]">
          Furnituno: Bringing the world's finest designs to your doorstep.
          Find answers to common questions about our furniture and services.
        </p>

        <div className="pt-2">
          <Link
            href="/contacts"
            className="brand-button group inline-flex h-12 items-center gap-3 rounded-full px-7 text-[14px] font-medium"
          >
            <span>Still have questions?</span>
            <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

      </div>

      {/* Right FAQ */}
      <div className="lg:col-span-7">
        <FaqAccordion items={FAQS} />
      </div>

    </section>

  </Reveal>
);
}