
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND } from "@/lib/furnituno-data";
import { FadeIn } from "@/components/animations/fade-in";
import { LoadingSpinner } from "@/components/animations/loading-spinner";
import { AnimatePresence, motion } from "motion/react";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { ArrowRightIcon } from "./icons";
import {
  IconBrandInstagram,
  IconBrandFacebook,
  IconBrandPinterest,
  IconBrandYoutube,
} from "@tabler/icons-react";

// Furnituno SVG Logo
function FurnitunoLogo() {
  return (
    <svg
      viewBox="0 0 2000 1000"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Furnituno"
      className="h-auto w-[180px] md:w-[200px]"
      fill="none"
    >
      <g fill="#D8B99A">
        <path d="M308.4 497.8h-7c-7.4 0-13.4-6-13.4-13.4s6-13.4 13.4-13.4h93.9v-31.5h-100.4c-20.1 0-37.2 13.2-42.9 31.5-1.3 4.2-2 8.7-2 13.4s.7 9.2 2 13.4c5.3 16.8 20.2 29.4 38.3 31.3v.2c-.1 0-18.2 31.4-18.2 31.4h42.1l18.1-31.4h63.1v-31.5h-86.9Z" />
        <path d="M687.8 497.8h7c7.4 0 13.4-6 13.4-13.4s-6-13.4-13.4-13.4h-93.9v-31.5h100.4c20.1 0 37.2 13.2 42.9 31.5 1.3 4.2 2 8.7 2 13.4s-.7 9.2-2 13.4c-5.3 16.8-20.2 29.4-38.3 31.3v.2c.1 0 18.2 31.4 18.2 31.4h-42.1l-18.1-31.4h-63.1v-31.5h86.9Z" />
        <polygon points="1126.5 439.5 1089.3 439.5 1012.6 439.5 1012.6 471.7 1077.5 471.7 1045.1 560.7 1082.4 560.7 1114.8 471.7 1177.9 471.7 1177.9 439.5 1126.5 439.5" />
        <rect x="954.1" y="439.5" width="38.5" height="121.2" />
        <polygon points="895.7 439.5 895.7 511.2 804.6 440.1 804.6 439.5 803.9 439.5 790.9 439.5 766.1 439.5 766.1 560.7 804.6 560.7 804.6 489 895.7 560.1 895.7 560.7 896.4 560.7 909.4 560.7 934.2 560.7 934.2 439.5 895.7 439.5" />
        <polygon points="1513 439.5 1513 511.2 1421.9 440.1 1421.9 439.5 1421.2 439.5 1408.2 439.5 1383.4 439.5 1383.4 560.7 1421.9 560.7 1421.9 489 1513 560.1 1513 560.7 1513.7 560.7 1526.7 560.7 1551.5 560.7 1551.5 439.5 1513 439.5" />
        <path d="M1323.2 560.5c1.4 0 2.7-.1 4.1-.3 3.9-.7 7.6-1.9 11.1-3.5 14.9-7 25.2-22.2 25.2-39.7v-77.7h-38.5v74.2c0 8.7-7.1 15.8-15.8 15.8h-57.1c-8.7 0-15.8-7.1-15.8-15.8v-74.2h-38.5v77.7c0 15.1 7.6 28.5 19.3 36.4 5 3.4 10.8 5.8 17 6.9 1.3.2 2.6.3 4 .3h85.1Z" />
        <path d="M540.6 560.7c1.4 0 2.7-.1 4.1-.3 3.9-.7 7.6-1.9 11.1-3.5 14.9-7 25.2-22.2 25.2-39.7v-77.7h-38.5v74.2c0 8.7-7.1 15.8-15.8 15.8h-57.1c-8.7 0-15.8-7.1-15.8-15.8v-74.2h-38.5v77.7c0 15.1 7.6 28.5 19.3 36.4 5 3.4 10.8 5.8 17 6.9 1.3.2 2.6.3 4 .3h85.1Z" />
        <path d="M1571.4 500.4c0-8.1 1.1-15.8 3.2-23.2 2.1-7.4 5.6-13.8 10.5-19.4 4.8-5.6 11.1-10.1 18.8-13.4 7.7-3.3 17.2-5 28.4-5h56.3c11 0 20.4 1.7 28.2 5.1 7.8 3.4 14.1 7.9 19 13.5 4.9 5.6 8.5 12.1 10.8 19.4 2.3 7.4 3.4 15 3.4 23s-1.1 15.6-3.4 22.9c-2.3 7.3-5.8 13.7-10.8 19.3-4.9 5.6-11.3 10-19 13.2-7.8 3.3-17.1 4.9-28.2 4.9h-56.3c-11.2 0-20.7-1.6-28.4-4.9-7.7-3.3-14-7.6-18.8-13.1-4.8-5.5-8.3-11.9-10.5-19.2-2.2-7.3-3.2-15-3.2-23.1Zm37.8-.2c0 3.8.4 7.5 1.3 10.9.9 3.5 2.5 6.6 5 9.3 2.4 2.7 5.7 4.8 9.8 6.4 4.1 1.6 9.4 2.4 15.9 2.4h38.9c6.3 0 11.5-.8 15.7-2.4 4.2-1.6 7.5-3.7 9.9-6.4 2.4-2.7 4.1-5.8 5.1-9.3 1-3.5 1.5-7.1 1.5-10.9s-.5-7.5-1.5-10.9c-1-3.5-2.7-6.6-5.1-9.3-2.4-2.7-5.7-4.9-9.9-6.5-4.2-1.6-9.4-2.4-15.7-2.4h-38.9c-6.5 0-11.8.8-15.9 2.4-4.1 1.6-7.3 3.7-9.8 6.4-2.4 2.7-4.1 5.8-5 9.3-.9 3.5-1.3 7.2-1.3 11Z" />
      </g>
    </svg>
  );
}

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  Instagram: IconBrandInstagram,
  Facebook: IconBrandFacebook,
  Pinterest: IconBrandPinterest,
  YouTube: IconBrandYoutube,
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
        <div className="rounded-t-[24px] bg-[#2e2824] px-6 py-12 text-white md:px-14 md:py-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Brand, Contact & Newsletter */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div className="space-y-4">
                <Link
                  href="/"
                  aria-label="Furnituno Home"
                  className="inline-block"
                >
                  <FurnitunoLogo />
                </Link>

                <p className="max-w-[340px] text-[14px] leading-[1.6] text-white/70">
                  {BRAND.tagline}. {BRAND.closingHeading}
                </p>

                <div className="space-y-1 pt-1 text-[14px] text-white/80">
                  <p>
                    <a href={BRAND.phoneHref} className="brand-link">
                      {BRAND.phone}
                    </a>
                  </p>
                  <p>
                    <a href={BRAND.emailHref} className="brand-link">
                      {BRAND.email}
                    </a>
                  </p>
                  <p className="text-white/65">{BRAND.address}</p>
                </div>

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
                        aria-label={`Visit our ${social.name} page`}
                        title={social.name}
                        className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/75 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#939E80] hover:bg-[#A56247] hover:text-white hover:shadow-[0_6px_20px_rgba(165,98,71,0.25)] active:scale-95"
                      >
                        <SocialIcon
                          size={19}
                          stroke={1.7}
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
                    className="brand-input h-12 min-w-[200px] max-w-[260px] flex-1 rounded-full bg-white/10 px-5 text-[14px] text-white placeholder:text-white/55 focus:bg-white/15"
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
            <div className="grid grid-cols-2 gap-8 lg:col-span-7 lg:pl-12">
              <div className="space-y-3.5">
                <p className="text-[14px] font-medium text-white">
                  Collections
                </p>

                <ul className="space-y-2.5 text-[14px] text-white/66">
                  <li><Link href="/collections" className="brand-link">Collection</Link></li>
                  <li><Link href="/sofa" className="brand-link">Living</Link></li>
                  <li><Link href="/dining" className="brand-link">Dining</Link></li>
                  <li><Link href="/beds" className="brand-link">Bedroom</Link></li>
                  <li><Link href="/armchairs" className="brand-link">Armchairs</Link></li>
                  <li><Link href="/coffee-tables" className="brand-link">Coffee Tables</Link></li>
                  <li><Link href="/consoles" className="brand-link">Consoles</Link></li>
                </ul>
              </div>

              <div className="space-y-3.5">
                <p className="text-[14px] font-medium text-white">
                  Studio
                </p>

                <ul className="space-y-2.5 text-[14px] text-white/66">
                  <li><Link href="/about-us" className="brand-link">About Us</Link></li>
                  <li><Link href="/our-projects" className="brand-link">Our Projects</Link></li>
                  <li><Link href="/blog-page" className="brand-link">Blog Page</Link></li>
                  <li><Link href="/contacts" className="brand-link">Contacts</Link></li>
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
