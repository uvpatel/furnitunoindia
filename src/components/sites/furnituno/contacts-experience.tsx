"use client";

import React, { useRef, useState } from "react";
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
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  YouTubeIcon,
  type IconProps,
} from "@/components/icons";
import { BRAND, HERO_ASSETS } from "@/lib/furnituno-data";
import { ContactInquiryForm } from "@/components/sites/furnituno/contact-form";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { IMAGE_SIZES } from "@/lib/assets/images";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import {
  DURATION,
  EASE_EDITORIAL,
  EASE_OUT,
} from "@/components/animations/motion-tokens";

const SOCIAL_ICONS: Record<string, React.ComponentType<IconProps>> = {
  Instagram: InstagramIcon,
  YouTube: YouTubeIcon,
  WhatsApp: WhatsAppIcon,
};

const STUDIO_STEPS = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "Within 24 hours, a studio specialist reviews your brief, room dimensions, and aesthetic direction.",
  },
  {
    number: "02",
    title: "Material Curation",
    description:
      "We pair bespoke Indian craft with curated international upholstery, timber, and stone samples.",
  },
  {
    number: "03",
    title: "Proposal & Craft",
    description:
      "You receive a clear scope, pricing, and delivery schedule from our Anand atelier to your site.",
  },
] as const;

function DarkCopyButton({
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
      className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 font-label text-[10.5px] font-medium uppercase tracking-[0.1em] transition-colors duration-200 cursor-pointer ${
        copied
          ? "border-[#939E80]/60 bg-[#939E80]/20 text-[#dce4ce]"
          : "border-white/15 bg-white/[0.06] text-white/75 hover:border-white/35 hover:bg-white/[0.12] hover:text-white"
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
  const studioCardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: studioCardRef,
    offset: ["start end", "end start"],
  });

  const mediaParallaxY = useTransform(scrollYProgress, [0, 1], [-14, 14]);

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
      <div className="bp-container pt-10 pb-16 md:pt-14 md:pb-24 space-y-12 md:space-y-16">
        {/* =======================================================
            BAND 1: ARCHITECTURAL EDITORIAL OPENER
        ======================================================= */}
        <header className="space-y-8">
          

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.16 : 0.65,
                ease: EASE_EDITORIAL,
              }}
              className="lg:col-span-8"
            >
              <h1 className="font-heading text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em] text-[#151311] text-balance">
                Good spaces begin with{" "}
                <span className="text-[var(--color-brand-terracotta)]">
                  good conversations.
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.16 : 0.65,
                delay: reduceMotion ? 0 : 0.1,
                ease: EASE_EDITORIAL,
              }}
              className="lg:col-span-4 space-y-5 lg:pb-1"
            >
              <p className="font-body text-[15.5px] leading-[1.68] text-[#6f6962]">
                Whether you are furnishing a residence, curating a hospitality
                project, or commissioning bespoke pieces, our team is ready to
                collaborate.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToInquiry}
                  className="brand-button group inline-flex h-10 items-center gap-2 rounded-full px-5 text-[13.5px] font-medium cursor-pointer"
                >
                  <span>Start an inquiry</span>
                  <ArrowRightIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <span className="font-label text-[11.5px] uppercase tracking-[0.12em] text-[#6f6962]">
                  Replies within 24h
                </span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
            transition={{
              duration: reduceMotion ? 0.15 : 0.72,
              delay: reduceMotion ? 0 : 0.14,
              ease: EASE_EDITORIAL,
            }}
            style={{ transformOrigin: "left center" }}
            className="h-px w-full bg-black/10"
          />
        </header>

        {/* =======================================================
            BAND 2: REVERSED ARCHITECTURAL SPLIT
            LEFT: ESPRESSO STUDIO RAIL · RIGHT: STONE INQUIRY ATELIER
        ======================================================= */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: STICKY ESPRESSO STUDIO & DIRECT CHANNELS */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal y={16}>
              <div
                ref={studioCardRef}
                className="overflow-hidden rounded-[24px] bg-[#2e2824] p-6 sm:p-8 text-white shadow-[0_24px_64px_rgba(21,19,17,0.12)]"
              >
                {/* Atelier Visual */}
                <div className="group relative mb-7 aspect-[16/10] overflow-hidden rounded-[16px] bg-[#1f1a17]">
                  <motion.div
                    style={reduceMotion ? undefined : { y: mediaParallaxY }}
                    className="h-[112%] w-full -mt-[6%]"
                  >
                    <OptimizedImage
                      src={HERO_ASSETS.showroom}
                      alt="Furnituno India showroom and bespoke furniture studio in Anand"
                      fill
                      preset="editorial"
                      sizes={IMAGE_SIZES.halfSplit}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </motion.div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f1a17]/80 via-[#1f1a17]/20 to-transparent" />

                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-label text-[10.5px] uppercase tracking-[0.16em] text-[#939E80]">
                        Maruti Legacy · Est. 1981
                      </p>
                      <p className="font-heading text-[18px] font-normal tracking-[-0.015em] text-white">
                        Furnituno Anand Atelier
                      </p>
                    </div>
                    <span className="rounded-full border border-white/20 bg-black/25 px-3 py-1 font-label text-[10.5px] uppercase tracking-[0.12em] text-white/90 backdrop-blur-sm">
                      Gujarat
                    </span>
                  </div>
                </div>

                {/* Direct Contact Header */}
                <div className="mb-4 flex items-end justify-between gap-4 border-b border-white/12 pb-5">
                  <div className="space-y-1.5">
                    <p className="font-label text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#939E80]">
                      Direct Channels
                    </p>
                    <h2 className="font-heading text-[26px] sm:text-[30px] font-normal leading-[1.15] tracking-[-0.02em] text-white">
                      Speak with our studio.
                    </h2>
                  </div>

                  <span className="font-heading text-[26px] font-normal text-white/25">
                    01
                  </span>
                </div>

                {/* Contact Rows */}
                <div className="divide-y divide-white/10">
                  {/* Email */}
                  <div className="flex items-center justify-between gap-3 py-4">
                    <a
                      href={BRAND.emailHref}
                      className="group flex min-w-0 flex-1 items-center gap-3.5 no-underline"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#939E80] transition-colors duration-250 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
                        <MailIcon className="size-[17px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-label text-[10.5px] uppercase tracking-[0.12em] text-white/60">
                          Email
                        </span>
                        <span className="mt-0.5 block truncate font-body text-[14.5px] font-medium text-white transition-colors group-hover:text-[#dce4ce]">
                          {BRAND.email}
                        </span>
                      </span>
                    </a>
                    <DarkCopyButton value={BRAND.email} label="email address" />
                  </div>

                  {/* Phone */}
                  <div className="flex items-center justify-between gap-3 py-4">
                    <a
                      href={BRAND.phoneHref}
                      className="group flex min-w-0 flex-1 items-center gap-3.5 no-underline"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#939E80] transition-colors duration-250 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
                        <PhoneIcon className="size-[17px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-label text-[10.5px] uppercase tracking-[0.12em] text-white/60">
                          Phone
                        </span>
                        <span className="mt-0.5 block font-body text-[14.5px] font-medium text-white transition-colors group-hover:text-[#dce4ce]">
                          {BRAND.phone}
                        </span>
                      </span>
                    </a>
                    <DarkCopyButton value={BRAND.phone} label="phone number" />
                  </div>

                  {/* Location */}
                  <a
                    href="https://maps.google.com/?q=Anand+Gujarat+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 py-4 no-underline"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#939E80] transition-colors duration-250 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
                        <MapPinIcon className="size-[17px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-label text-[10.5px] uppercase tracking-[0.12em] text-white/60">
                          Studio Address
                        </span>
                        <span className="mt-0.5 block font-body text-[14.5px] font-medium leading-[1.45] text-white transition-colors group-hover:text-[#dce4ce]">
                          {BRAND.address}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRightIcon className="size-4 shrink-0 text-white/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </a>
                </div>

                {/* Social Channels */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-5">
                  <span className="font-label text-[11px] uppercase tracking-[0.14em] text-white/60">
                    Connect
                  </span>

                  <div className="flex items-center gap-2.5">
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
                          className="group inline-flex h-9 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 text-[12.5px] font-medium text-white/85 no-underline transition-all duration-250 hover:-translate-y-0.5 hover:border-[#939E80] hover:bg-[var(--color-brand-terracotta)] hover:text-white"
                        >
                          <SocialIcon className="size-3.5" />
                          <span>{social.name}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
          </aside>

          {/* RIGHT: WARM STONE INQUIRY ATELIER */}
          <section
            id="inquiry-studio"
            aria-labelledby="inquiry-heading"
            className="scroll-mt-28 lg:col-span-7"
          >
            <Reveal y={16} delay={60}>
              <div className="rounded-[24px] border border-black/[0.07] bg-[#f4f2ef] p-6 sm:p-9 lg:p-10">
                <div className="mb-7 flex items-start justify-between gap-5 border-b border-black/10 pb-6">
                  <div className="space-y-2">
                    <p className="font-label text-[11.5px] font-medium uppercase tracking-[0.16em] text-[var(--color-brand-terracotta)]">
                      Your Project Starts Here
                    </p>

                    <h2
                      id="inquiry-heading"
                      className="font-heading text-[28px] md:text-[34px] font-normal leading-[1.12] tracking-[-0.025em] text-[#151311]"
                    >
                      Share your brief or schedule a visit.
                    </h2>

                    <p className="max-w-[52ch] font-body text-[15px] leading-[1.65] text-[#6f6962]">
                      Choose your consultation mode below and tell us a little
                      about your space.
                    </p>
                  </div>

                  <span className="hidden font-heading text-[32px] font-normal tracking-[-0.02em] text-[#151311]/20 sm:block">
                    02
                  </span>
                </div>

                <ContactInquiryForm />
              </div>
            </Reveal>
          </section>
        </div>

        {/* =======================================================
            BAND 3: STUDIO PROCESS & HELPFUL INFORMATION
        ======================================================= */}
        <section
          aria-label="Studio consultation process and FAQs"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left: 3-Step Studio Rhythm */}
          <Reveal
            y={16}
            className="lg:col-span-7 rounded-[24px] border border-black/[0.07] bg-[#f4f2ef]/70 p-6 sm:p-8 lg:p-9"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-black/10 pb-5">
              <div className="space-y-1.5">
                <p className="font-label text-[11.5px] font-medium uppercase tracking-[0.16em] text-[var(--color-brand-terracotta)]">
                  How We Work
                </p>
                <h2 className="font-heading text-[24px] sm:text-[28px] font-normal leading-[1.18] tracking-[-0.02em] text-[#151311]">
                  From conversation to craft.
                </h2>
              </div>

              <span className="font-heading text-[26px] font-normal text-[#151311]/20">
                03
              </span>
            </div>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {STUDIO_STEPS.map((step) => (
                <StaggerItem
                  key={step.number}
                  className="space-y-2.5 border-t border-black/10 pt-4 sm:border-t-0 sm:pt-0 sm:border-l sm:pl-5 first:border-t-0 first:pt-0 sm:first:border-l-0 sm:first:pl-0"
                >
                  <span className="inline-block font-label text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
                    Step {step.number}
                  </span>
                  <h3 className="font-heading text-[18px] font-medium leading-[1.25] tracking-[-0.015em] text-[#151311]">
                    {step.title}
                  </h3>
                  <p className="font-body text-[13.5px] leading-[1.6] text-[#6f6962]">
                    {step.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </Reveal>

          {/* Right: Helpful Information / FAQ Card */}
          <Reveal
            y={16}
            delay={80}
            className="lg:col-span-5 group relative overflow-hidden rounded-[24px] border border-black/[0.07] bg-[#ece6de]/70 p-6 sm:p-8 lg:p-9 flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(21,19,17,0.06)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full border border-black/10 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 -top-5 size-28 rounded-full border border-black/10 transition-transform duration-700 ease-out group-hover:scale-110"
            />

            <div className="relative space-y-3">
              <p className="font-label text-[11.5px] font-medium uppercase tracking-[0.16em] text-[var(--color-brand-terracotta)]">
                Helpful Information
              </p>

              <h2 className="font-heading text-[26px] sm:text-[30px] font-normal leading-[1.15] tracking-[-0.02em] text-[#151311]">
                Have a few questions?
              </h2>

              <p className="max-w-[40ch] font-body text-[14.5px] leading-[1.65] text-[#6f6962]">
                Explore answers on bespoke customization, international sourcing
                from Italy, Turkey, and Bali, and pan-India delivery.
              </p>
            </div>

            <div className="relative mt-6 flex flex-wrap items-center gap-6 pt-2">
              <Link
                href="/faq"
                className="group/link inline-flex items-center gap-2 border-b border-[#151311] pb-1 font-body text-[14px] font-medium text-[#151311] no-underline transition-colors hover:border-[var(--color-brand-terracotta)] hover:text-[var(--color-brand-terracotta)]"
              >
                <span>Explore FAQs</span>
                <ArrowUpRightIcon className="size-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </Link>

              <Link
                href="/our-projects"
                className="group/link inline-flex items-center gap-2 border-b border-black/25 pb-1 font-body text-[14px] font-medium text-[#6f6962] no-underline transition-colors hover:border-[var(--color-brand-terracotta)] hover:text-[var(--color-brand-terracotta)]"
              >
                <span>Selected Works</span>
                <ArrowUpRightIcon className="size-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
