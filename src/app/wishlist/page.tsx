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

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.slug));
  const suggestions = PRODUCTS.filter((p) => !wishlist.includes(p.slug)).slice(0, 4);

  return (
    <div className="relative isolate overflow-hidden">
      <DecorativeBackground variant="top-right" size="md" hideOnMobile seed={6073} />
      <div className="bp-container pt-12 pb-24 md:pt-16 md:pb-32 space-y-16">
      <div className="space-y-2">
        <BlurRevealHeading
          as="h1"
          tier="hero"
          className="font-heading text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8]"
        >
          Your wishlist
        </BlurRevealHeading>
        <BlurRevealParagraph
          tier="hero"
          className="text-[15px] text-[#6f6962] dark:text-[#a89f95]"
        >
          Pieces you’ve saved for your space. They stay here on this device.
        </BlurRevealParagraph>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-[20px] bg-[#f4f2ef] dark:bg-[#1d1a17] py-16 px-6 text-center space-y-2">
          <p className="text-[15px] text-[#6f6962] dark:text-[#a89f95]">
            Nothing saved yet — tap the heart on any piece to keep it here.
          </p>
          <Link
            href="/collections"
            className="inline-block text-[14px] font-medium text-[#151311] dark:text-[#f4efe8] underline underline-offset-4 brand-link"
          >
            Browse collections
          </Link>
        </div>
      ) : (
        <StaggerContainer immediate className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
          {savedProducts.map((p) => (
            <StaggerItem key={p.slug}>
              <ProductCard product={p} />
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
