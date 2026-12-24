import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/sites/furnituno/catalog-browser";
import { PagePatternLayer } from "@/components/ui/page-pattern-layer";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";

export const metadata: Metadata = {
  title: "All Furniture — Furnituno India",
  description:
    "Browse bespoke Indian and internationally sourced furniture across 17 categories.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const sp = await searchParams;

  return (
    <div className="relative isolate overflow-hidden">
      <PagePatternLayer page="subpage" />
      <div className="bp-container pt-12 pb-24 md:pt-16 md:pb-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4">
        <div>
          <p className="eyebrow font-label text-[13px] text-[#6f6962] dark:text-[#a89f95] mb-2">Our Product Range</p>
          <BlurRevealHeading
            as="h1"
            tier="hero"
            className="font-heading text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8]"
          >
            Furniture for every room
          </BlurRevealHeading>
        </div>
        <BlurRevealParagraph
          tier="hero"
          className="text-[15px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95] max-w-[420px]"
        >
          Made-to-order Indian craftsmanship and curated international furniture for homes, hotels, and commercial spaces.
        </BlurRevealParagraph>
      </div>

      <CatalogBrowser
        initialCategory={sp.category ?? "all"}
        initialQuery={sp.q ?? ""}
        showCategoryGrid={false}
      />
      </div>
    </div>
  );
}
