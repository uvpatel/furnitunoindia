
"use client";

import { motion, useReducedMotion } from "motion/react";

const heading = "From Vision to Perfection";

export default function StoryHeading() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.h2
      aria-label={heading}
      className="font-heading text-[32px] md:text-[40px] font-normal leading-[1.12] tracking-[-0.02em] text-[#A56247]"
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : 0.035,
            delayChildren: shouldReduceMotion ? 0 : 0.1,
          },
        },
      }}
    >
      <span aria-hidden="true">
        {Array.from(heading).map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            className="inline-block"
            variants={{
              hidden: {
                opacity: 0,
                y: 22,
                filter: "blur(8px)",
                rotateX: -35,
              },
              visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                rotateX: 0,
                transition: {
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </motion.h2>
  );
}
