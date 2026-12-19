import Link from "next/link";
import { BRAND, CATEGORIES, getCategoryBySlug, getProductsByCategory } from "@/lib/furnituno-data";
import { ProductCard } from "./product-card";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import { Reveal } from "@/components/animations/reveal";
import { ArrowUpRightIcon } from "./icons";

export function CategoryPageView({ categorySlug }: { categorySlug: string }) {
  const category = getCategoryBySlug(categorySlug);
  const products = getProductsByCategory(categorySlug);
  const related = CATEGORIES.filter((c) => c.slug !== categorySlug).slice(0, 6);

  if (!category) return null;

  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 dark:border-white/10 pb-8">
        <div>
          <p className="eyebrow font-label text-[13px] text-[#6f6962] dark:text-[#a89f95] mb-2">
            <Link href="/collections" className="brand-link">
              Collections
            </Link>{" "}
            / {category.name}
          </p>
          <h1 className="font-heading text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8]">
            {category.name}
          </h1>
        </div>
        <p className="text-[15px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95] max-w-[440px]">
          {category.description}
        </p>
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
        <h2 className="font-heading text-[26px] font-normal text-[#151311] dark:text-[#f4efe8]">
          Explore other categories
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {related.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.route}
              className="h-10 rounded-full bg-[#f4f2ef] dark:bg-[#24201c] px-5 text-[14px] text-[#151311] dark:text-[#f4efe8] inline-flex items-center hover:bg-[#ece6de] dark:hover:bg-[#2d2823] brand-link"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Global Closing CTA */}
      <Reveal className="rounded-[24px] bg-[#f4f2ef] dark:bg-[#1d1a17] dark:border dark:border-white/[0.08] px-8 py-10 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-heading text-[28px] font-normal text-[#151311] dark:text-[#f4efe8]">
            {BRAND.closingHeading}
          </h2>
          <p className="text-[14px] text-[#6f6962] dark:text-[#a89f95]">
            {BRAND.phone} · {BRAND.email} · {BRAND.address}
          </p>
        </div>
        <Link
          href="/contacts"
          className="brand-button inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-medium shrink-0 self-start md:self-auto"
        >
          <span>Contact Us</span>
          <ArrowUpRightIcon className="w-3.5 h-3.5" />
        </Link>
      </Reveal>
    </div>
  );
}
