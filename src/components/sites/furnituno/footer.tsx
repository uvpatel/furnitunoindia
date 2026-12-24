
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND } from "@/lib/furnituno-data";
import { FadeIn } from "@/components/animations/fade-in";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import { LoadingSpinner } from "@/components/animations/loading-spinner";
import { AnimatePresence, motion } from "motion/react";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { AnimatedLogo } from "@/components/ui/animated-logo";
import {
  ArrowRightIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
  type IconProps,
} from "@/components/icons";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

type FooterLink = {
  label: string;
  href: string;
};

type FooterCollection = {
  title: string;
  links: FooterLink[];
};

// -----------------------------------------------------------------------------
// Footer Data
// -----------------------------------------------------------------------------

const SOCIAL_ICONS: Record<string, React.ComponentType<IconProps>> = {
  Instagram: InstagramIcon,
  YouTube: YouTubeIcon,
  WhatsApp: WhatsAppIcon,
};

const FOOTER_COLLECTIONS: FooterCollection[] = [
  {
    title: "Lounge & Living",
    links: [
      { label: "Sofas", href: "/sofa" },
      { label: "Console", href: "/consoles" },
      { label: "Lounger", href: "/loungers" },
      { label: "Ottoman & Puffy", href: "/puffy" },
      { label: "Recliners", href: "/recliners" },
      { label: "Book Shelves", href: "/book-shelves" },
    ],
  },
  {
    title: "Tables & Chairs",
    links: [
      { label: "Armchair", href: "/armchairs" },
      { label: "Dining", href: "/dining" },
      { label: "Chair", href: "/chairs" },
      { label: "Bar Chair", href: "/bar-chair" },
      { label: "Coffee Table", href: "/coffee-tables" },
      { label: "Rocking Chair", href: "/rocking-chairs" },
    ],
  },
  {
    title: "Bedroom Furniture",
    links: [
      { label: "Bed", href: "/beds" },
      { label: "Kids", href: "/kids" },
      { label: "Sofa Cum Bed", href: "/sofa-cum-bed" },
      { label: "Bench", href: "/bench" },
      { label: "Lamps", href: "/lamps" },
    ],
  },
];

// -----------------------------------------------------------------------------
// Reusable Components
// -----------------------------------------------------------------------------

function FooterCollectionColumn({
  title,
  links,
}: FooterCollection) {
  return (
    <div className="space-y-4">
      <BlurRevealHeading
        as="h3"
        tier="footer"
        className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white"
      >
        {title}
      </BlurRevealHeading>

      <ul className="space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="brand-link inline-flex min-h-8 items-center text-[13px] text-white/65 transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Site Footer
// -----------------------------------------------------------------------------

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || submitting) return;

    setSubmitting(true);

    window.setTimeout(() => {
      setSubmitting(false);
      setSubscribed(true);
      setEmail("");
    }, 280);
  };

  return (
    <footer className="mt-20">
      <FadeIn y={16} className="bp-hero-shell">
        <div className="rounded-t-[24px] border-x border-t border-transparent bg-[#2e2824] px-6 py-12 text-white dark:border-white/[0.08] dark:bg-[#1d1a17] md:px-10 md:py-16 lg:px-14">

          {/* Main Footer Content */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">

            {/* Brand, Socials & Newsletter */}
            <div className="flex flex-col justify-between gap-10 lg:col-span-5">

              {/* Brand */}
              <div className="space-y-6">
                <Link
                  href="/"
                  aria-label="Furnituno Home"
                  className="inline-block"
                >
                  <AnimatedLogo
                    color="#FFFFFF"
                    showTopBar={false}
                    trigger="mount"
                    className="block h-auto w-full max-w-[260px] md:w-[320px] md:max-w-none lg:w-[350px]"
                  />
                </Link>

                {/* Social Links */}
                <div className="flex items-center gap-3">
                  {BRAND.socials.map((social) => {
                    const SocialIcon = SOCIAL_ICONS[social.name];

                    if (!SocialIcon) return null;

                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={
                          social.name === "WhatsApp"
                            ? "Chat with us on WhatsApp"
                            : `Visit our ${social.name} page`
                        }
                        title={social.name}
                        className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/75 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#939E80] hover:bg-[#A56247] hover:text-white hover:shadow-[0_6px_20px_rgba(165,98,71,0.25)] active:scale-95"
                      >
                        <SocialIcon
                          size={18}
                          className="transition-transform duration-300 group-hover:scale-110"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Newsletter */}
              {/* <div className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <p className="text-[14px] font-medium text-white">
                    Stay updated with our latest furniture collections!
                  </p>

                  <p className="text-[12px] text-white/50">
                    Discover new arrivals, inspiration and exclusive updates.
                  </p>
                </div>

                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-wrap items-center gap-2.5"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSubscribed(false);
                    }}
                    placeholder="Email address"
                    aria-label="Email address"
                    className="brand-input h-12 min-w-[200px] max-w-full flex-1 rounded-full bg-white/10 px-5 text-[16px] text-white placeholder:text-white/55 focus:bg-white/15 sm:max-w-[260px] sm:text-[14px]"
                  />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="brand-button group inline-flex h-12 cursor-pointer items-center gap-2 rounded-full px-6 text-[14px] font-medium disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <LoadingSpinner size="sm" light />
                        <span>Subscribing</span>
                      </>
                    ) : (
                      <>
                        <span>
                          {subscribed ? "Subscribed ✓" : "Subscribe"}
                        </span>

                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </form>

                <AnimatePresence>
                  {subscribed && (
                    <motion.p
                      role="status"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: DURATION.fast,
                        ease: EASE_OUT,
                      }}
                      className="text-[12px] text-[#939E80]"
                    >
                      Thank you for subscribing!
                    </motion.p>
                  )}
                </AnimatePresence>
              </div> */}
            </div>

            {/* Three Collection Columns */}
            <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-10 sm:grid-cols-2 sm:gap-8 lg:col-span-7 lg:grid-cols-3 lg:gap-6 lg:border-t-0 lg:pt-1 lg:pl-10">
              {FOOTER_COLLECTIONS.map((collection) => (
                <FooterCollectionColumn
                  key={collection.title}
                  title={collection.title}
                  links={collection.links}
                />
              ))}
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 text-[12px] text-white/60 sm:flex-row sm:items-center">
            <BlurRevealParagraph tier="footer">{BRAND.copyright}</BlurRevealParagraph>

            <div className="flex items-center gap-6">
              <Link href="/privacy" className="brand-link">
                Privacy
              </Link>

              <Link href="/terms" className="brand-link">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </FadeIn>
    </footer>
  );
}
