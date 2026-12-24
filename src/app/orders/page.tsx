"use client";

import Link from "next/link";
import { PRODUCTS } from "@/lib/furnituno-data";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import { useStore } from "@/components/sites/furnituno/store-provider";
import { ProductCard } from "@/components/sites/furnituno/product-card";
import { DecorativeBackground } from "@/components/ui/decorative-background";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";

export default function OrdersPage() {
  const { orders } = useStore();
  const suggestions = PRODUCTS.slice(0, 4);

  return (
    <div className="relative isolate overflow-hidden">
      <DecorativeBackground variant="top-right" size="md" hideOnMobile seed={9361} />
      <div className="bp-container pt-12 pb-24 md:pt-16 md:pb-32 space-y-16">
      <div className="space-y-2">
        <BlurRevealHeading
          as="h1"
          tier="hero"
          className="font-heading text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8]"
        >
          Your inquiries
        </BlurRevealHeading>
        <BlurRevealParagraph
          tier="hero"
          className="text-[15px] text-[#6f6962] dark:text-[#a89f95]"
        >
          Quote requests submitted on this device. Our studio team will reach out with customization &amp; delivery details.
        </BlurRevealParagraph>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-[20px] bg-[#f4f2ef] dark:bg-[#1d1a17] py-16 px-6 text-center space-y-2">
          <p className="text-[15px] text-[#6f6962] dark:text-[#a89f95]">No inquiries yet.</p>
          <Link
            href="/collections"
            className="inline-block text-[14px] font-medium text-[#151311] dark:text-[#f4efe8] underline underline-offset-4 brand-link"
          >
            Browse collections
          </Link>
        </div>
      ) : (
        <StaggerContainer immediate className="space-y-4">
          {orders.map((ord) => (
            <StaggerItem
              key={ord.id}
              className="rounded-[20px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#1d1a17] p-4 sm:p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-heading text-[18px] text-[var(--color-brand-terracotta)]">{ord.id}</p>
                <span className="font-label text-[13px] text-[#6f6962] dark:text-[#a89f95]">{ord.createdAt}</span>
              </div>
              <p className="break-words text-[14px] text-[#6f6962] dark:text-[#a89f95]">
                {ord.customerName} · {ord.email}
                {ord.projectName ? ` · ${ord.projectName}` : ""} · {ord.city} ({ord.deliveryMethod})
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {ord.items.map((item) => (
                  <span
                    key={`${item.slug}-${item.finish}`}
                    className="rounded-2xl sm:rounded-full bg-[#f4f2ef] dark:bg-[#24201c] px-3 py-1 text-[12px] text-[#151311] dark:text-[#f4efe8]"
                  >
                    {item.quantity} × {item.name} ({item.finish})
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}

      <div className="border-t border-black/10 dark:border-white/10 pt-12 space-y-7">
        <BlurRevealHeading
          as="h2"
          tier="section"
          className="font-heading text-[28px] font-normal text-[#151311] dark:text-[#f4efe8]"
        >
          More to consider
        </BlurRevealHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
          {suggestions.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
