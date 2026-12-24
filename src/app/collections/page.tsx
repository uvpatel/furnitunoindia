import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/sites/furnituno/catalog-browser";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import { PagePatternLayer } from "@/components/ui/page-pattern-layer";

export const metadata: Metadata = {
  title: "Collections — Our Product Range | Furnituno India",
  description:
    "Explore our thoughtfully curated collection of bespoke furniture and home décor.",
};

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const hasFilter = Boolean(sp.category || sp.q);

  return (
    <div className="relative isolate overflow-hidden">
      <PagePatternLayer page="collections" />
      <div className="bp-container pt-12 pb-24 md:pt-16 md:pb-32">
      

        <div className="grid grid-cols-1 items-start gap-y-8 lg:grid-cols-12 lg:gap-x-16">
          <div className="space-y-4 lg:col-span-6">
            <BlurRevealHeading
              as="h1"
              tier="hero"
              className="font-heading text-[clamp(2.5rem,4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#151311] dark:text-[#f4efe8] text-balance"
            >
              Our Product Range
            </BlurRevealHeading>
          </div>

          <div className="max-w-[54ch] text-pretty lg:col-span-6 lg:pt-8">
            <BlurRevealParagraph
              tier="hero"
              className="font-body text-[16px] leading-[1.7] text-[#6f6962] dark:text-[#a89f95]"
            >
              Explore our thoughtfully curated collection of bespoke furniture and home décor.
            </BlurRevealParagraph>
          </div>
        </div>
      


      


<div className="mt-12">
<CatalogBrowser
        initialCategory={sp.category ?? "all"}
        initialQuery={sp.q ?? ""}
        showCategoryGrid={!hasFilter}
        
      />
</div>
      
    </div>
    </div>
  );
}
