"use client";

import React from "react";
import Link from "next/link";
import { BRAND } from "@/lib/furnituno-data";
import type { BagItem } from "@/types/furnituno";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";

interface OrderSummaryProps {
  bag: BagItem[];
  bagError?: string;
}

function formatPriceINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function OrderSummary({ bag, bagError }: OrderSummaryProps) {
  const totalPieces = bag.reduce((sum, item) => sum + item.quantity, 0);
  const pricedTotal = bag.reduce((sum, item) => {
    if (typeof item.unitPrice === "number" && item.unitPrice > 0) {
      return sum + item.unitPrice * item.quantity;
    }
    return sum;
  }, 0);
  const hasBespokeItems = bag.some(
    (item) => typeof item.unitPrice !== "number" || item.unitPrice <= 0
  );

  return (
    <aside
      id="selected-furniture"
      aria-label="Selected furniture summary"
      className="lg:col-span-4 lg:sticky lg:top-24 rounded-[20px] bg-[#F8F5EF] dark:bg-[#1d1a17] p-6 space-y-5 border border-[#E3DDD2] dark:border-white/10"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-0.5">
          <BlurRevealHeading
            as="h2"
            tier="section"
            className="font-heading text-[19px] font-normal text-[#292624] dark:text-[#f4efe8]"
          >
            Selected furniture
          </BlurRevealHeading>
          {bag.length > 0 && (
            <p className="text-[12.5px] text-[#81766C] dark:text-[#a89f95]">
              {bag.length} {bag.length === 1 ? "design" : "designs"} ·{" "}
              {totalPieces} {totalPieces === 1 ? "piece" : "pieces"}
            </p>
          )}
        </div>
        {bag.length > 0 && (
          <Link
            href="/cart"
            className="text-[12.5px] font-medium text-[#292624] dark:text-[#f4efe8] underline underline-offset-4 hover:text-[#A96749] transition-colors shrink-0"
          >
            Edit bag
          </Link>
        )}
      </div>

      {bag.length === 0 ? (
        <div
          className={`rounded-[14px] bg-white dark:bg-[#24201c] p-6 text-center space-y-3 border ${
            bagError ? "border-[#c2584b]" : "border-[#E3DDD2] dark:border-white/10"
          }`}
        >
          <p className="text-[13.5px] text-[#81766C] dark:text-[#a89f95]">
            {bagError || "No furniture pieces in your bag yet."}
          </p>
          <Link
            href="/collections"
            className="brand-button-secondary inline-flex h-9 items-center justify-center rounded-full px-4 text-[13px] font-medium"
          >
            Explore collections
          </Link>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-[#E3DDD2] dark:divide-white/10">
            {bag.map((item) => {
              const hasPrice =
                typeof item.unitPrice === "number" && item.unitPrice > 0;
              const subtotal = hasPrice
                ? (item.unitPrice as number) * item.quantity
                : null;

              return (
                <li
                  key={`${item.slug}-${item.finish}`}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative w-14 h-14 rounded-[12px] bg-white dark:bg-[#e8e2da] border border-[#E3DDD2] dark:border-white/10 overflow-hidden shrink-0"
                  >
                    {item.image ? (
                      <OptimizedImage
                        src={item.image}
                        alt={item.name}
                        fill
                        loading="eager"
                        preset="micro"
                        sizes="56px"
                        className="object-contain p-1.5"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center font-heading text-[12px] text-[#A96749]">
                        {item.category.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </Link>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.slug}`}
                        className="text-[14px] font-medium text-[#292624] dark:text-[#f4efe8] leading-snug hover:text-[#A96749] transition-colors line-clamp-2"
                      >
                        {item.name}
                      </Link>
                      <span className="rounded-full bg-[#EFE9DF] dark:bg-[#24201c] px-2 py-0.5 text-[11.5px] font-medium text-[#292624] dark:text-[#f4efe8] shrink-0">
                        Qty {item.quantity}
                      </span>
                    </div>

                    <p className="text-[12.5px] text-[#81766C] dark:text-[#a89f95] truncate">
                      {item.category} · {item.finish}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-0.5 text-[12px]">
                      <span className="text-[#81766C] dark:text-[#a89f95]">
                        Custom materials &amp; dimensions
                      </span>
                      <span className="font-medium text-[#A96749] shrink-0">
                        {subtotal !== null
                          ? formatPriceINR(subtotal)
                          : "Bespoke quote"}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-[#E3DDD2] dark:border-white/10 pt-4 space-y-2.5 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-[#81766C] dark:text-[#a89f95]">Total pieces</span>
              <span className="font-medium text-[#292624] dark:text-[#f4efe8]">{totalPieces}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#81766C] dark:text-[#a89f95]">Estimated quote</span>
              <span className="font-medium text-[#A96749]">
                {pricedTotal > 0
                  ? hasBespokeItems
                    ? `${formatPriceINR(pricedTotal)} + Bespoke`
                    : formatPriceINR(pricedTotal)
                  : "Bespoke Studio Quote"}
              </span>
            </div>
          </div>
        </>
      )}

      <div className="border-t border-[#E3DDD2] dark:border-white/10 pt-4 space-y-1.5 text-[12.5px] text-[#81766C] dark:text-[#a89f95]">
        <p>
          Questions? Call{" "}
          <a
            href={BRAND.phoneHref}
            className="text-[#292624] dark:text-[#f4efe8] underline underline-offset-2 hover:text-[#A96749] transition-colors"
          >
            {BRAND.phone}
          </a>{" "}
          or email{" "}
          <a
            href={BRAND.emailHref}
            className="text-[#292624] dark:text-[#f4efe8] underline underline-offset-2 hover:text-[#A96749] transition-colors"
          >
            {BRAND.email}
          </a>
          .
        </p>
      </div>
    </aside>
  );
}
