import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/sites/furnituno/catalog-browser";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import { DecorativeBackground } from "@/components/ui/decorative-background";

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
    <div className="bp-container relative isolate py-12 md:py-16">
      <DecorativeBackground variant="editorial-right" />
      

        <StaggerContainer
          immediate
          staggerStep={0.08}
          className="grid grid-cols-1 items-start gap-y-8 lg:grid-cols-12 lg:gap-x-16"
        >
          <StaggerItem className="space-y-4 lg:col-span-6">
            <h1 className="font-heading text-[clamp(2.5rem,4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#151311] dark:text-[#f4efe8] text-balance">
              Our Product Range
            </h1>
          </StaggerItem>

          <StaggerItem className="max-w-[54ch] text-pretty lg:col-span-6 lg:pt-8">
            <p className="font-body text-[16px] leading-[1.7] text-[#6f6962] dark:text-[#a89f95]">
             Explore our thoughtfully curated collection of bespoke furniture and home décor.
            </p>
          </StaggerItem>
        </StaggerContainer>
      


      


<div className="mt-12">
<CatalogBrowser
        initialCategory={sp.category ?? "all"}
        initialQuery={sp.q ?? ""}
        showCategoryGrid={!hasFilter}
        
      />
</div>
      
    </div>
  );
}
