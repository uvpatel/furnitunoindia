import Link from "next/link";
import { CATEGORIES, getCategoryBySlug, getProductsByCategory } from "@/lib/furnituno-data";
import { ProductCard } from "./product-card";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import { PagePatternLayer } from "@/components/ui/page-pattern-layer";

export function CategoryPageView({ categorySlug }: { categorySlug: string }) {
  const category = getCategoryBySlug(categorySlug);
  const products = getProductsByCategory(categorySlug);
  const related = CATEGORIES.filter((c) => c.slug !== categorySlug).slice(0, 6);

  if (!category) return null;

  return (
    <div className="relative isolate overflow-hidden">
      <PagePatternLayer page="subpage" />
      <div className="bp-container pt-12 pb-24 md:pt-16 md:pb-32 space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 dark:border-white/10 pb-8">
        <div>
          <p className="eyebrow font-label text-[13px] text-[#6f6962] dark:text-[#a89f95] mb-2">
            <Link href="/collections" className="brand-link">
              Collections
            </Link>{" "}
            / {category.name}
          </p>
          <BlurRevealHeading
            as="h1"
            tier="hero"
            className="font-heading text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8]"
          >
            {category.name}
          </BlurRevealHeading>
        </div>
        <BlurRevealParagraph
          tier="hero"
          className="text-[15px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95] max-w-[440px]"
        >
          {category.description}
        </BlurRevealParagraph>
      </div>

      <StaggerContainer immediate className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
        {products.map((product) => (
          <StaggerItem key={product.slug}>
            <ProductCard product={product} />
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Related Categories */}
      <div className="border-t border-black/10 dark:border-white/10 pt-12 space-y-6">
        <BlurRevealHeading
          as="h2"
          tier="section"
          className="font-heading text-[26px] font-normal text-[#151311] dark:text-[#f4efe8]"
        >
          Explore other categories
        </BlurRevealHeading>
        <div className="flex flex-wrap gap-2.5">
          {related.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.route}
              className="min-h-[44px] sm:h-10 rounded-full bg-[#f4f2ef] dark:bg-[#24201c] px-5 text-[14px] text-[#151311] dark:text-[#f4efe8] inline-flex items-center hover:bg-[#ece6de] dark:hover:bg-[#2d2823] brand-link"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
