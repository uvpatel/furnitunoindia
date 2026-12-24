import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { IMAGE_SIZES } from "@/lib/assets/images";
import type { BlogArticle } from "@/lib/blog/blog-types";

interface BlogHeroProps {
  featured?: BlogArticle;
}

export function BlogHero({ featured }: BlogHeroProps) {
  return (
    <>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 dark:border-white/10 pb-8">
        <div>
          <div className="space-y-4 lg:col-span-6">
            <BlurRevealHeading
              as="h1"
              tier="hero"
              className="font-heading text-[clamp(2.5rem,4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#151311] dark:text-[#f4efe8] text-balance"
            >
              Blog Page
            </BlurRevealHeading>
          </div>
        </div>
        <div className="max-w-[54ch] text-pretty lg:col-span-6 lg:pt-8">
          <BlurRevealParagraph
            tier="hero"
            className="font-body text-[16px] leading-[1.7] text-[#6f6962] dark:text-[#a89f95]"
          >
            Notes on interiors, bespoke craftsmanship, upholstery choices, and timeless design from Furnituno.
          </BlurRevealParagraph>
        </div>
      </div>

      {featured && (
        <Reveal>
          <Link
            href={`/blog-page/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-black/10 dark:border-white/10 pb-14"
          >
            <div className="relative lg:col-span-6 overflow-hidden rounded-[20px] bg-[#f4f2ef] dark:bg-[#24201c] aspect-[4/3]">
              <OptimizedImage
                src={featured.featuredImage}
                alt={featured.featuredImageAlt}
                fill
                isLcp
                preset="editorial"
                sizes={IMAGE_SIZES.halfSplit}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="lg:col-span-6 space-y-4">
              <p className="font-label text-[13px] text-[#6f6962] dark:text-[#a89f95]">
                {featured.category} · {featured.date}
              </p>
              <BlurRevealHeading
                as="h2"
                tier="section"
                className="font-heading text-[30px] md:text-[38px] font-normal leading-[1.15] text-[#151311] dark:text-[#f4efe8] brand-link-group"
              >
                {featured.title}
              </BlurRevealHeading>
              <BlurRevealParagraph
                tier="section"
                className="text-[15px] leading-[1.65] text-[#6f6962] dark:text-[#a89f95]"
              >
                {featured.excerpt}
              </BlurRevealParagraph>
              <span className="inline-flex items-center gap-2 text-[14px] font-medium text-[#151311] dark:text-[#f4efe8] pt-2 brand-link-group">
                <span>Read the article</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        </Reveal>
      )}
    </>
  );
}
