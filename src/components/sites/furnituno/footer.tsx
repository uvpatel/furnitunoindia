
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND } from "@/lib/furnituno-data";
import { FadeIn } from "@/components/animations/fade-in";
import { LoadingSpinner } from "@/components/animations/loading-spinner";
import { AnimatePresence, motion } from "motion/react";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { BrandWordmark } from "@/components/ui/brand-wordmark";
import {
  ArrowRightIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
  type IconProps,
} from "@/components/icons";


const SOCIAL_ICONS: Record<string, React.ComponentType<IconProps>> = {
  Instagram: InstagramIcon,
  YouTube: YouTubeIcon,
  WhatsApp: WhatsAppIcon,
};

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
        <div className="rounded-t-[24px] bg-[#2e2824] dark:bg-[#1d1a17] dark:border-t dark:border-x dark:border-white/[0.08] px-6 py-12 text-white md:px-14 md:py-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Brand, Contact & Newsletter */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div className="space-y-4">
                <Link
                  href="/"
                  aria-label="Furnituno Home"
                  className="inline-block"
                >
                  <BrandWordmark
                    color="#FFFFFF"
                    className="block h-auto w-full max-w-[260px] md:w-[320px] md:max-w-none lg:w-[350px]"
                  />
                </Link>

               


                <div className="flex items-center gap-3 pt-2">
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
              <div className="space-y-3 pt-2">
                <p className="text-[14px] font-medium text-white">
                  Stay updated with our latest furniture collections!
                </p>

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
                    className="brand-input h-12 min-w-[200px] max-w-full sm:max-w-[260px] flex-1 rounded-full bg-white/10 px-5 text-[16px] sm:text-[14px] text-white placeholder:text-white/55 focus:bg-white/15"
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
                      transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                      className="text-[12px] text-[#939E80]"
                    >
                      Thank you for subscribing!
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right: Footer Navigation */}
            <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:col-span-7 lg:pl-12">
              <div className="space-y-3">
                <p className="text-[14px] font-medium text-white">
                  Collections
                </p>

                <ul className="space-y-1 text-[14px] text-white/66">
                  <li><Link href="/collections" className="brand-link inline-flex min-h-9 items-center">Collection</Link></li>
                  <li><Link href="/sofa" className="brand-link inline-flex min-h-9 items-center">Living</Link></li>
                  <li><Link href="/dining" className="brand-link inline-flex min-h-9 items-center">Dining</Link></li>
                  <li><Link href="/beds" className="brand-link inline-flex min-h-9 items-center">Bedroom</Link></li>
                  <li><Link href="/armchairs" className="brand-link inline-flex min-h-9 items-center">Armchairs</Link></li>
                  <li><Link href="/coffee-tables" className="brand-link inline-flex min-h-9 items-center">Coffee Tables</Link></li>
                  <li><Link href="/consoles" className="brand-link inline-flex min-h-9 items-center">Consoles</Link></li>
                </ul>
              </div>

              <div className="space-y-3">
                <p className="text-[14px] font-medium text-white">
                  Studio
                </p>

                <ul className="space-y-1 text-[14px] text-white/66">
                  <li><Link href="/about-us" className="brand-link inline-flex min-h-9 items-center">About Us</Link></li>
                  <li><Link href="/our-projects" className="brand-link inline-flex min-h-9 items-center">Our Projects</Link></li>
                  <li><Link href="/blog-page" className="brand-link inline-flex min-h-9 items-center">Blog Page</Link></li>
                  <li><Link href="/contacts" className="brand-link inline-flex min-h-9 items-center">Contacts</Link></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 text-[13px] text-white/60 sm:flex-row sm:items-center">
            <p>{BRAND.copyright}</p>

            <div className="flex items-center gap-6">
              <Link href="/privacy" className="brand-link">Privacy</Link>
              <Link href="/terms" className="brand-link">Terms</Link>
            </div>
          </div>
        </div>
      </FadeIn>
    </footer>
  );
}
