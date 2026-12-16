import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRightIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/icons";

import { BRAND, HERO_ASSETS } from "@/lib/furnituno-data";
import { ContactInquiryForm } from "@/components/sites/furnituno/contact-form";

import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";

export const metadata: Metadata = {
  title: "Contact Furnituno — Bespoke Furniture & Interior Solutions",
  description:
    "Connect with Furnituno India for bespoke, imported, or turnkey furniture solutions for homes, hotels, and corporate spaces.",
};

export default function ContactsPage() {
  return (
    <main className="overflow-hidden bg-white">
      {/* =====================================================
          HERO / INTRODUCTION
      ===================================================== */}
      <section className="bp-container pt-12 pb-8 md:pt-16 md:pb-10">
        <StaggerContainer
          immediate
          staggerStep={0.08}
          className="grid grid-cols-1 items-start gap-y-8 lg:grid-cols-12 lg:gap-x-16"
        >
          <StaggerItem className="space-y-4 lg:col-span-6">
            

            <h1 className="font-heading text-[clamp(2.5rem,4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#151311] text-balance">
              Let&apos;s create something{" "}
              <span className="text-[var(--color-brand-terracotta)]">
                beautiful.
              </span>
            </h1>
          </StaggerItem>

          <StaggerItem className="max-w-[54ch] text-pretty lg:col-span-6 lg:pt-8">
            <p className="font-body text-[16px] leading-[1.7] text-[#6f6962]">
              From thoughtfully designed furniture to complete interior
              solutions, our team is here to bring your vision to life. Tell us
              about your space.
            </p>
          </StaggerItem>
        </StaggerContainer>
      </section>

      {/* =====================================================
          LARGE SHOWROOM IMAGE
      ===================================================== */}
      <section className="bp-container">
        <Reveal y={20}>
          <div className="group relative h-[390px] overflow-hidden rounded-[22px] bg-[#f4f2ef] sm:h-[460px] lg:h-[540px]">
            <Image
              src={HERO_ASSETS.showroom}
              alt="Explore the Furnituno India furniture showroom"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.025]"
            />

            {/* Image overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#151311]/80 via-[#151311]/30 to-transparent md:from-[#151311]/70 md:via-[#151311]/15" />

            {/* Image content */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end gap-6 p-6 sm:p-10 md:flex-row md:items-end md:justify-between md:p-12">
              <div className="max-w-[560px] space-y-2.5">
                <p className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.16em] text-white/80">
                  The Furnituno Experience
                </p>

                <h2 className="font-heading text-[32px] md:text-[40px] font-normal leading-[1.12] tracking-[-0.02em] text-white">
                  Designed for living. Made to belong.
                </h2>

                <p className="max-w-[46ch] font-body text-[15px] leading-[1.65] text-white/80">
                  Discover furniture and design solutions that make every space
                  feel uniquely yours.
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-1 md:items-end">
                <span className="font-heading text-[16px] font-medium text-white">
                  {BRAND.fullName}
                </span>

                <span className="max-w-[270px] font-body text-[13px] leading-[1.6] text-white/75 md:text-right">
                  {BRAND.address}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* =====================================================
          CONTACT INFORMATION INTRO
      ===================================================== */}
      <section className="bp-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-8 border-b border-black/10 pb-10 md:grid-cols-12 md:gap-12 md:pb-12">
          <Reveal className="space-y-3 md:col-span-6">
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

          <Reveal y={16} delay={100} className="flex items-end md:col-span-6">
            <p className="max-w-[54ch] font-body text-[15px] leading-[1.65] text-[#6f6962]">
              Whether you are furnishing a home, designing a hospitality space,
              or exploring bespoke furniture, we would love to hear from you
              and help you find the right solution.
            </p>
          </Reveal>
        </div>

        {/* =====================================================
            INQUIRY + CONTACT DETAILS
        ===================================================== */}
        <div className="grid grid-cols-1 items-start gap-12 pt-10 lg:grid-cols-12 lg:gap-16 lg:pt-12">
          {/* LEFT: FORM */}
          <section aria-labelledby="inquiry-heading" className="lg:col-span-7">
            <Reveal y={18}>
              <div className="mb-8 flex items-start justify-between gap-5 border-b border-black/10 pb-6">
                <div className="space-y-2.5">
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
            </Reveal>
          </section>

          {/* RIGHT: CONTACT INFORMATION */}
          <aside className="space-y-8 lg:col-span-5 lg:pl-4">
            {/* Contact details */}
            <Reveal y={18}>
              <div className="space-y-2">
                <div className="mb-4 space-y-2">
                  <p className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]">
                    Direct Contact
                  </p>

                  <h3 className="font-heading text-[28px] font-normal leading-[1.18] tracking-[-0.02em] text-[#151311]">
                    We&apos;re here to help.
                  </h3>
                </div>

                {/* EMAIL */}
                <a
                  href={BRAND.emailHref}
                  className="group flex items-center justify-between gap-4 border-b border-black/10 py-5 no-underline"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f4f2ef] text-[var(--color-brand-terracotta)] transition-colors duration-300 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
                      <MailIcon className="size-[18px]" />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <p className="font-label text-[12px] font-medium uppercase tracking-[0.1em] text-[#6f6962]">
                        Email Us
                      </p>

                      <p className="truncate font-body text-[15px] font-medium leading-[1.5] text-[#151311] transition-colors group-hover:text-[var(--color-brand-terracotta)]">
                        {BRAND.email}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRightIcon className="size-4 shrink-0 text-[#6f6962] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-brand-terracotta)]" />
                </a>

                {/* PHONE */}
                <a
                  href={BRAND.phoneHref}
                  className="group flex items-center justify-between gap-4 border-b border-black/10 py-5 no-underline"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f4f2ef] text-[var(--color-brand-terracotta)] transition-colors duration-300 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
                      <PhoneIcon className="size-[18px]" />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <p className="font-label text-[12px] font-medium uppercase tracking-[0.1em] text-[#6f6962]">
                        Call Us
                      </p>

                      <p className="font-body text-[15px] font-medium leading-[1.5] text-[#151311] transition-colors group-hover:text-[var(--color-brand-terracotta)]">
                        {BRAND.phone}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRightIcon className="size-4 shrink-0 text-[#6f6962] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-brand-terracotta)]" />
                </a>

                {/* LOCATION */}
                <div className="flex items-center gap-4 border-b border-black/10 py-5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f4f2ef] text-[var(--color-brand-terracotta)]">
                    <MapPinIcon className="size-[18px]" />
                  </div>

                  <div className="space-y-1">
                    <p className="font-label text-[12px] font-medium uppercase tracking-[0.1em] text-[#6f6962]">
                      Visit Our Studio
                    </p>

                    <p className="font-body text-[15px] font-medium leading-[1.55] text-[#151311]">
                      {BRAND.address}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* FAQ CARD */}
            <Reveal y={18} delay={100}>
              <div className="relative overflow-hidden rounded-[20px] bg-[#f4f2ef] p-7 sm:p-9">
                <div className="absolute -right-12 -top-12 size-44 rounded-full border border-[#d5ccc2]/50" />
                <div className="absolute -right-6 -top-6 size-32 rounded-full border border-[#d5ccc2]/50" />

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
                    className="group inline-flex items-center gap-2.5 border-b border-[#151311] pb-1 pt-2 font-body text-[14px] font-medium text-[#151311] no-underline transition-colors hover:border-[var(--color-brand-terracotta)] hover:text-[var(--color-brand-terracotta)]"
                  >
                    Explore FAQs
                    <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>


    </main>
  );
}
