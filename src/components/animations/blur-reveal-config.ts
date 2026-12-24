/**
 * Centralized configuration for Furnituno's global initial-load
 * blur-to-focus typography animation system.
 */
export const BLUR_REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export type BlurRevealTier = "hero" | "section" | "card" | "footer" | "custom";

export const BLUR_REVEAL_CONFIG = {
  easing: BLUR_REVEAL_EASE,
  heading: {
    duration: 0.95,
    stagger: 0.075,
    initialBlur: 12,
    yOffset: 20,
    maxTotalStagger: 0.95,
  },
  paragraph: {
    duration: 0.82,
    stagger: 0.032,
    initialBlur: 6,
    yOffset: 10,
    maxTotalStagger: 0.85,
  },
  timing: {
    heroHeading: 0.04,
    heroBody: 0.18,
    sectionHeading: 0.14,
    sectionBody: 0.24,
    cardHeading: 0.22,
    cardBody: 0.3,
    footerHeading: 0.34,
    footerBody: 0.4,
  },
} as const;
