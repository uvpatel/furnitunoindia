import Link from "next/link";
import { StaggerItem } from "@/components/animations/stagger-item";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { IMAGE_SIZES } from "@/lib/assets/images";
import type { BlogArticle } from "@/lib/blog/blog-types";

interface BlogCardProps {
  article: BlogArticle;
}

export function BlogCard({ article }: BlogCardProps) {
  return (
    <StaggerItem>
      <Link href={`/blog-page/${article.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-[16px] bg-[#f4f2ef] dark:bg-[#24201c] aspect-[4/3]">
          <OptimizedImage
            src={article.featuredImage}
            alt={article.featuredImageAlt}
            fill
            preset="editorial"
            sizes={IMAGE_SIZES.cardGrid3}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <p className="font-label mt-4 text-[13px] text-[#6f6962] dark:text-[#a89f95]">
          {article.date} — {article.category}
        </p>
        <BlurRevealHeading
          as="h3"
          tier="card"
          className="mt-1.5 font-heading text-[21px] font-normal leading-[1.25] text-[#151311] dark:text-[#f4efe8] brand-link-group"
        >
          {article.title}
        </BlurRevealHeading>
        <BlurRevealParagraph
          tier="card"
          className="mt-2 text-[14px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95]"
        >
          {article.excerpt}
        </BlurRevealParagraph>
      </Link>
    </StaggerItem>
  );
}
