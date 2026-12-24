"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { BRAND } from "@/lib/furnituno-data";
import type { BagItem } from "@/types/furnituno";
import { CheckIcon, ArrowRightIcon } from "@/components/icons";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import { OptimizedImage } from "@/components/ui/optimized-image";
import {
  DURATION,
  EASE_OUT,
  SPRING_TACTILE,
} from "@/components/animations/motion-tokens";

export interface CheckoutConfirmationData {
  inquiryReference: string;
  customerEmail: string;
  customerName: string;
  customerEmailSent?: boolean;
  projectLocation: string;
  projectName?: string;
  coordinationPreference: string;
  itemCount: number;
  totalPieces: number;
  items: BagItem[];
}

export function CheckoutSuccess({
  confirmation,
}: {
  confirmation: CheckoutConfirmationData;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      key="checkout-success"
      role="status"
      aria-live="polite"
      initial={
        reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99, y: 12 }
      }
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: DURATION.ui, ease: EASE_OUT }}
      className="rounded-[24px] border border-[#E3DDD2] dark:border-white/10 bg-[#F8F5EF] dark:bg-[#1d1a17] p-6 sm:p-10 space-y-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <motion.div
          initial={reduceMotion ? false : { scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={SPRING_TACTILE}
          className="flex size-12 items-center justify-center rounded-full bg-[#A96749] text-white shadow-[0_6px_18px_rgba(169,103,73,0.28)]"
        >
          <CheckIcon className="size-5" />
        </motion.div>

        <span className="font-label text-[11px] font-medium uppercase tracking-[0.14em] text-[#3e7b57] dark:text-[#5ca479] rounded-full bg-white dark:bg-[#24201c] px-3.5 py-1.5 border border-[#E3DDD2] dark:border-white/10">
          {confirmation.customerEmailSent === false
            ? "Inquiry Received"
            : "Inquiry Sent"}
        </span>
      </div>

      <div className="space-y-3 max-w-2xl">
        <BlurRevealHeading
          as="h2"
          tier="section"
          className="font-heading text-[28px] sm:text-[36px] font-normal leading-[1.12] tracking-[-0.02em] text-[#292624] dark:text-[#f4efe8]"
        >
          Your inquiry has been successfully submitted.
        </BlurRevealHeading>
        <BlurRevealParagraph
          tier="section"
          className="text-[15px] leading-[1.65] text-[#81766C] dark:text-[#a89f95]"
        >
          {confirmation.customerEmailSent === false ? (
            <>
              Our studio has received your inquiry and will reach out to you at{" "}
              <strong className="font-medium text-[#292624] dark:text-[#f4efe8]">
                {confirmation.customerEmail}
              </strong>{" "}
              with a personalized quotation.
            </>
          ) : (
            <>
              We&apos;ve sent a confirmation email to{" "}
              <strong className="font-medium text-[#292624] dark:text-[#f4efe8]">
                {confirmation.customerEmail}
              </strong>
              . Our team will review your selection and contact you with a
              personalized quotation.
            </>
          )}
        </BlurRevealParagraph>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 rounded-[16px] bg-white dark:bg-[#24201c] border border-[#E3DDD2] dark:border-white/10 p-5">
        <div className="space-y-1">
          <p className="font-label text-[11px] uppercase tracking-[0.1em] text-[#81766C] dark:text-[#a89f95]">
            Inquiry Reference
          </p>
          <p className="font-heading text-[16px] font-medium text-[#A96749]">
            {confirmation.inquiryReference}
          </p>
        </div>

        <div className="space-y-1">
          <p className="font-label text-[11px] uppercase tracking-[0.1em] text-[#81766C] dark:text-[#a89f95]">
            Confirmation Email
          </p>
          <p className="text-[14px] font-medium text-[#292624] dark:text-[#f4efe8] truncate">
            {confirmation.customerEmail}
          </p>
        </div>

        <div className="space-y-1">
          <p className="font-label text-[11px] uppercase tracking-[0.1em] text-[#81766C] dark:text-[#a89f95]">
            Selected Furniture
          </p>
          <p className="text-[14px] font-medium text-[#292624] dark:text-[#f4efe8]">
            {confirmation.totalPieces}{" "}
            {confirmation.totalPieces === 1 ? "piece" : "pieces"} (
            {confirmation.itemCount}{" "}
            {confirmation.itemCount === 1 ? "design" : "designs"})
          </p>
        </div>

        <div className="space-y-1">
          <p className="font-label text-[11px] uppercase tracking-[0.1em] text-[#81766C] dark:text-[#a89f95]">
            Status
          </p>
          <p className="text-[14px] font-medium text-[#3e7b57] dark:text-[#5ca479]">
            {confirmation.customerEmailSent === false
              ? "Studio Notified"
              : "Confirmation Sent"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-[16px] bg-white dark:bg-[#24201c] border border-[#E3DDD2] dark:border-white/10 p-5 space-y-4">
          <BlurRevealHeading
            as="h3"
            tier="card"
            className="font-heading text-[17px] font-normal text-[#292624] dark:text-[#f4efe8]"
          >
            Inquired Pieces
          </BlurRevealHeading>
          <ul className="divide-y divide-[#E3DDD2] dark:divide-white/10">
            {confirmation.items.map((item) => (
              <li
                key={`${item.slug}-${item.finish}`}
                className="py-2.5 first:pt-0 last:pb-0 flex items-center gap-3"
              >
                <div className="relative w-11 h-11 rounded-lg bg-[#F8F5EF] dark:bg-[#e8e2da] border border-[#E3DDD2] dark:border-white/10 overflow-hidden shrink-0">
                  {item.image ? (
                    <OptimizedImage
                      src={item.image}
                      alt={item.name}
                      fill
                      preset="micro"
                      sizes="44px"
                      className="object-contain p-1"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center text-[11px] font-medium text-[#A96749]">
                      {item.category.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-medium text-[#292624] dark:text-[#f4efe8] truncate">
                    {item.quantity} × {item.name}
                  </p>
                  <p className="text-[12px] text-[#81766C] dark:text-[#a89f95] truncate">
                    {item.category} · {item.finish}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 rounded-[16px] bg-white dark:bg-[#24201c] border border-[#E3DDD2] dark:border-white/10 p-5 space-y-4">
          <BlurRevealHeading
            as="h3"
            tier="card"
            className="font-heading text-[17px] font-normal text-[#292624] dark:text-[#f4efe8]"
          >
            Next Steps
          </BlurRevealHeading>
          <BlurRevealParagraph
            tier="card"
            className="text-[13.5px] leading-[1.6] text-[#81766C] dark:text-[#a89f95]"
          >
            Our team will review your requirements for{" "}
            <span className="text-[#292624] dark:text-[#f4efe8] font-medium">
              {confirmation.projectLocation}
            </span>{" "}
            ({confirmation.coordinationPreference}) and contact you to discuss
            pricing, materials, availability, and delivery timelines.
          </BlurRevealParagraph>

          <div className="border-t border-[#E3DDD2] dark:border-white/10 pt-3 text-[12.5px] text-[#81766C] dark:text-[#a89f95] space-y-1">
            <p className="font-medium text-[#292624] dark:text-[#f4efe8]">Studio Support</p>
            <p>
              <a
                href={BRAND.phoneHref}
                className="underline underline-offset-2 hover:text-[#A96749] transition-colors"
              >
                {BRAND.phone}
              </a>{" "}
              ·{" "}
              <a
                href={BRAND.emailHref}
                className="underline underline-offset-2 hover:text-[#A96749] transition-colors"
              >
                {BRAND.email}
              </a>
            </p>
            <p>{BRAND.address}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Link
          href="/"
          className="brand-button h-11 rounded-full px-6 text-[14px] font-medium inline-flex items-center justify-center gap-2"
        >
          <span>Return to website</span>
          <ArrowRightIcon className="size-4" />
        </Link>
        <Link
          href="/collections"
          className="brand-button-secondary h-11 rounded-full bg-white dark:bg-[#24201c] px-6 text-[14px] font-medium inline-flex items-center justify-center"
        >
          Explore collections
        </Link>
        <Link
          href="/orders"
          className="text-[13.5px] font-medium text-[#81766C] dark:text-[#a89f95] hover:text-[#292624] dark:hover:text-[#f4efe8] px-2 py-2 transition-colors"
        >
          View my inquiries
        </Link>
      </div>
    </motion.section>
  );
}
