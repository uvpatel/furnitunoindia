import Link from "next/link";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { IMAGE_SIZES } from "@/lib/assets/images";
import type { BlogArticle } from "@/lib/blog/blog-types";

interface RelatedArticlesProps {
  articles: BlogArticle[];
}

export function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <section
      aria-label="Keep reading"
      className="border-t border-black/10 dark:border-white/10 pt-12 space-y-7"
    >
      <BlurRevealHeading
        as="h2"
        tier="section"
        className="font-heading text-[28px] font-normal text-[#151311] dark:text-[#f4efe8]"
      >
        Keep reading
      </BlurRevealHeading>
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((art) => (
          <StaggerItem key={art.id}>
            <Link href={`/blog-page/${art.slug}`} className="group block">
              <div className="relative overflow-hidden rounded-[16px] bg-[#f4f2ef] dark:bg-[#24201c] aspect-[4/3]">
                <OptimizedImage
                  src={art.featuredImage}
                  alt={art.featuredImageAlt}
                  fill
                  preset="editorial"
                  sizes={IMAGE_SIZES.cardGrid3}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <p className="font-label mt-3 text-[13px] text-[#6f6962] dark:text-[#a89f95]">
                {art.date} — {art.category}
              </p>
              <BlurRevealHeading
                as="h3"
                tier="card"
                className="mt-1 font-heading text-[19px] font-normal text-[#151311] dark:text-[#f4efe8] brand-link-group"
              >
                {art.title}
              </BlurRevealHeading>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
