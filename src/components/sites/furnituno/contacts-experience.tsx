"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PinterestIcon,
  YouTubeIcon,
  type IconProps,
} from "@/components/icons";
import { BRAND, HERO_ASSETS } from "@/lib/furnituno-data";
import { ContactInquiryForm } from "@/components/sites/furnituno/contact-form";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import {
  DURATION,
  EASE_EDITORIAL,
  EASE_OUT,
  SPRING_TACTILE,
} from "@/components/animations/motion-tokens";

const SOCIAL_ICONS: Record<string, React.ComponentType<IconProps>> = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  Pinterest: PinterestIcon,
  YouTube: YouTubeIcon,
};

function CopyButton({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleCopy}
      whileTap={reduceMotion ? undefined : { scale: 0.95 }}
      aria-label={`Copy ${label}`}
      className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 font-label text-[11px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 cursor-pointer ${
        copied
          ? "border-[#3e7b57]/30 bg-[#3e7b57]/10 text-[#3e7b57]"
          : "border-black/10 bg-white/85 text-[#6f6962] hover:border-[var(--color-brand-terracotta)]/40 hover:text-[#151311]"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT }}
            className="inline-flex items-center gap-1"
          >
            <CheckIcon className="size-3" />
            <span>Copied</span>
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT }}
          >
            Copy
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export function ContactsExperience() {
  const reduceMotion = useReducedMotion();
  const heroMediaRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroMediaRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const scrollToInquiry = () => {
    const el = document.getElementById("inquiry-studio");
    if (!el) return;
    el.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="overflow-x-clip bg-white">
      {/* =====================================================
          BAND 1: ARCHITECTURAL SPLIT HERO + SHOWROOM FRAME
      ===================================================== */}
      <section className="bp-container pt-10 pb-10 md:pt-14 md:pb-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Intro & Quick Actions */}
          <StaggerContainer
            immediate
            staggerStep={0.07}
            delayChildren={0.02}
            className="space-y-6 lg:col-span-6"
          >
            <StaggerItem distance={12}>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-7 bg-[var(--color-brand-terracotta)]" />
                <p className="eyebrow font-label text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
                  Contacts
                </p>
              </div>
            </StaggerItem>

            <StaggerItem distance={18}>
              <h1 className="font-heading text-[clamp(2.5rem,4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#151311] text-balance">
                Let&apos;s create something{" "}
                <span className="text-[var(--color-brand-terracotta)]">
                  beautiful.
                </span>
              </h1>
            </StaggerItem>

            <StaggerItem distance={14} className="max-w-[52ch] text-pretty">
              <p className="font-body text-[16px] leading-[1.7] text-[#6f6962]">
                From thoughtfully designed furniture to complete interior
                solutions, our team is here to bring your vision to life. Tell
                us about your space.
              </p>
            </StaggerItem>

            <StaggerItem distance={12}>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <motion.button
                  type="button"
                  onClick={scrollToInquiry}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  className="brand-button group inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-medium cursor-pointer"
                >
                  <span>Make an inquiry</span>
                  <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </motion.button>

                <a
                  href={BRAND.phoneHref}
                  className="group inline-flex h-11 items-center gap-2 rounded-full border border-black/12 bg-[#f4f2ef]/75 px-5 text-[14px] font-medium text-[#151311] no-underline transition-colors duration-200 hover:border-[var(--color-brand-terracotta)]/45 hover:bg-[#f4f2ef]"
                >
                  <PhoneIcon className="size-4 text-[var(--color-brand-terracotta)] transition-transform duration-200 group-hover:scale-105" />
                  <span>{BRAND.phone}</span>
                </a>
              </div>
            </StaggerItem>
          </StaggerContainer>

          {/* Right: Showroom Architectural Frame with Scroll Parallax */}
          <div className="lg:col-span-6" ref={heroMediaRef}>
            <motion.div
              initial={
                reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.035, y: 12 }
              }
              animate={
                reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
              }
              transition={{
                duration: reduceMotion ? 0.2 : DURATION.editorial,
                ease: EASE_EDITORIAL,
              }}
              className="group relative h-[320px] overflow-hidden rounded-[22px] bg-[#f4f2ef] sm:h-[380px] lg:h-[430px]"
            >
              <motion.div
                style={reduceMotion ? undefined : { y: parallaxY }}
                className="absolute -inset-y-6 inset-x-0"
              >
                <Image
                  src={HERO_ASSETS.showroom}
                  alt="Explore the Furnituno India furniture showroom"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center transition-transform duration-[1100ms] ease-out group-hover:scale-[1.025]"
                />
              </motion.div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/85 via-[#151311]/30 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end gap-3 p-6 sm:p-8">
                <p className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.16em] text-white/80">
                  The Furnituno Experience
                </p>

                <h2 className="font-heading text-[32px] md:text-[40px] font-normal leading-[1.12] tracking-[-0.02em] text-white">
                  Designed for living. Made to belong.
                </h2>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-white/15">
                  <span className="font-body text-[13px] leading-[1.5] text-white/85">
                    {BRAND.fullName}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-body text-[13px] leading-[1.5] text-white/80">
                    <MapPinIcon className="size-3.5 text-[var(--color-brand-terracotta)]" />
                    {BRAND.address}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Animated Architectural Hairline */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
          animate={reduceMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
          transition={{
            duration: reduceMotion ? 0.15 : 0.7,
            delay: reduceMotion ? 0 : 0.18,
            ease: EASE_EDITORIAL,
          }}
          style={{ transformOrigin: "left center" }}
          className="mt-10 md:mt-14 h-px w-full bg-black/10"
        />
      </section>

      {/* =====================================================
          BAND 2: PRIMARY INQUIRY STUDIO + DIRECT CONTACT RAIL
      ===================================================== */}
      <section className="bp-container pb-16 md:pb-24">
        {/* Section Opener */}
        <div className="grid grid-cols-1 gap-6 pb-8 md:grid-cols-12 md:items-end md:gap-12 md:pb-10">
          <Reveal className="space-y-2.5 md:col-span-7">
            <p className="eyebrow font-label text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
              Get in Touch
            </p>

            <h2 className="font-heading text-[32px] md:text-[40px] font-normal leading-[1.12] tracking-[-0.02em] text-[#151311]">
              Good spaces begin with{" "}
              <span className="text-[var(--color-brand-terracotta)]">
                good conversations.
              </span>
            </h2>
          </Reveal>

          <Reveal y={14} delay={80} className="md:col-span-5">
            <p className="max-w-[54ch] font-body text-[15px] leading-[1.65] text-[#6f6962]">
              Whether you are furnishing a home, designing a hospitality space,
              or exploring bespoke furniture, we would love to hear from you and
              help you find the right solution.
            </p>
          </Reveal>
        </div>

        {/* 12-Col Workspace Split */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: INQUIRY STUDIO PANEL */}
          <section
            id="inquiry-studio"
            aria-labelledby="inquiry-heading"
            className="scroll-mt-28 lg:col-span-7"
          >
            <Reveal y={16}>
              <div className="rounded-[24px] border border-black/8 bg-white p-6 sm:p-9 lg:p-10 shadow-[0_1px_2px_rgba(21,19,17,0.03),0_18px_48px_rgba(21,19,17,0.04)]">
                <div className="mb-7 flex items-start justify-between gap-5 border-b border-black/10 pb-6">
                  <div className="space-y-2">
                    <p className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
                      Your Project Starts Here
                    </p>

                    <h3
                      id="inquiry-heading"
                      className="font-heading text-[28px] md:text-[32px] font-normal leading-[1.15] tracking-[-0.02em] text-[#151311]"
                    >
                      Make an inquiry.
                    </h3>

                    <p className="max-w-[48ch] font-body text-[15px] leading-[1.65] text-[#6f6962]">
                      Share a little about what you have in mind. Our team will
                      get back to you with the right guidance.
                    </p>
                  </div>

                  <span className="hidden font-heading text-[32px] font-normal tracking-[-0.02em] text-[#d5ccc2] sm:block">
                    01
                  </span>
                </div>

                <ContactInquiryForm />
              </div>
            </Reveal>
          </section>

          {/* RIGHT: STICKY DIRECT CONTACT & FAQ RAIL */}
          <aside className="space-y-6 lg:col-span-5 lg:sticky lg:top-28">
            {/* Direct Contact Card */}
            <Reveal y={16} delay={60}>
              <div className="rounded-[24px] border border-black/[0.07] bg-[#f4f2ef]/75 p-6 sm:p-8">
                <div className="mb-2 flex items-start justify-between gap-4 pb-4 border-b border-black/10">
                  <div className="space-y-2">
                    <p className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
                      Direct Contact
                    </p>

                    <h3 className="font-heading text-[28px] font-normal leading-[1.18] tracking-[-0.02em] text-[#151311]">
                      We&apos;re here to help.
                    </h3>
                  </div>

                  <span className="hidden font-heading text-[28px] font-normal tracking-[-0.02em] text-[#d5ccc2] sm:block">
                    02
                  </span>
                </div>

                <div className="divide-y divide-black/10">
                  {/* EMAIL */}
                  <div className="flex items-center justify-between gap-3 py-4.5">
                    <a
                      href={BRAND.emailHref}
                      className="group flex min-w-0 flex-1 items-center gap-4 no-underline"
                    >
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-brand-terracotta)] shadow-[0_1px_4px_rgba(21,19,17,0.05)] transition-all duration-300 group-hover:scale-105 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
                        <MailIcon className="size-[18px]" />
                      </div>

                      <div className="min-w-0 space-y-0.5">
                        <p className="font-label text-[12px] font-medium uppercase tracking-[0.1em] text-[#6f6962]">
                          Email Us
                        </p>

                        <p className="truncate font-body text-[15px] font-medium leading-[1.5] text-[#151311] transition-colors group-hover:text-[var(--color-brand-terracotta)]">
                          {BRAND.email}
                        </p>
                      </div>
                    </a>

                    <CopyButton value={BRAND.email} label="email address" />
                  </div>

                  {/* PHONE */}
                  <div className="flex items-center justify-between gap-3 py-4.5">
                    <a
                      href={BRAND.phoneHref}
                      className="group flex min-w-0 flex-1 items-center gap-4 no-underline"
                    >
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-brand-terracotta)] shadow-[0_1px_4px_rgba(21,19,17,0.05)] transition-all duration-300 group-hover:scale-105 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
                        <PhoneIcon className="size-[18px]" />
                      </div>

                      <div className="min-w-0 space-y-0.5">
                        <p className="font-label text-[12px] font-medium uppercase tracking-[0.1em] text-[#6f6962]">
                          Call Us
                        </p>

                        <p className="font-body text-[15px] font-medium leading-[1.5] text-[#151311] transition-colors group-hover:text-[var(--color-brand-terracotta)]">
                          {BRAND.phone}
                        </p>
                      </div>
                    </a>

                    <CopyButton value={BRAND.phone} label="phone number" />
                  </div>

                  {/* LOCATION */}
                  <div className="flex items-center gap-4 py-4.5">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-brand-terracotta)] shadow-[0_1px_4px_rgba(21,19,17,0.05)]">
                      <MapPinIcon className="size-[18px]" />
                    </div>

                    <div className="space-y-0.5">
                      <p className="font-label text-[12px] font-medium uppercase tracking-[0.1em] text-[#6f6962]">
                        Visit Our Studio
                      </p>

                      <p className="font-body text-[15px] font-medium leading-[1.55] text-[#151311]">
                        {BRAND.address}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5">
                  <span className="font-label text-[12px] font-medium uppercase tracking-[0.1em] text-[#6f6962]">
                    Follow Studio
                  </span>

                  <div className="flex items-center gap-2">
                    {BRAND.socials.map((social) => {
                      const SocialIcon = SOCIAL_ICONS[social.name];
                      if (!SocialIcon) return null;

                      return (
                        <motion.a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit our ${social.name} page`}
                          title={social.name}
                          whileHover={reduceMotion ? undefined : { y: -2 }}
                          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                          transition={SPRING_TACTILE}
                          className="flex size-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#151311]/75 transition-colors duration-200 hover:border-[var(--color-brand-terracotta)] hover:bg-[var(--color-brand-terracotta)] hover:text-white"
                        >
                          <SocialIcon size={16} />
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* FAQ Card */}
            <Reveal y={16} delay={120}>
              <div className="group relative overflow-hidden rounded-[22px] border border-black/[0.07] bg-[#f4f2ef] p-6 sm:p-8 transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(21,19,17,0.06)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full border border-[#d5ccc2]/60 transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -top-6 size-32 rounded-full border border-[#d5ccc2]/60 transition-transform duration-700 ease-out group-hover:scale-110"
                />

                <div className="relative space-y-3.5">
                  <p className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
                    Helpful Information
                  </p>

                  <h3 className="font-heading text-[28px] font-normal leading-[1.18] tracking-[-0.02em] text-[#151311]">
                    Have a few questions?
                  </h3>

                  <p className="max-w-[38ch] font-body text-[15px] leading-[1.65] text-[#6f6962]">
                    Learn more about bespoke customization, international
                    sourcing, furniture collections, and delivery across India.
                  </p>

                  <Link
                    href="/faq"
                    className="group/link inline-flex items-center gap-2.5 border-b border-[#151311] pb-1 pt-2 font-body text-[14px] font-medium text-[#151311] no-underline transition-colors hover:border-[var(--color-brand-terracotta)] hover:text-[var(--color-brand-terracotta)]"
                  >
                    <span>Explore FAQs</span>
                    <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </div>
  );
}
