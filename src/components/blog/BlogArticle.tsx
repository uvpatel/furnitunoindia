import Link from "next/link";
import { ImageReveal } from "@/components/animations/image-reveal";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import type { BlogArticle as BlogArticleType } from "@/lib/blog/blog-types";
import { getSlugForCategory } from "@/lib/blog/blog-utils";
import { BlogContent } from "./BlogContent";
import { BlogNavigation } from "./BlogNavigation";
import { BlogNewsletter } from "./BlogNewsletter";
import { BlogShareActions } from "./BlogShareActions";
import { RelatedArticles } from "./RelatedArticles";
import { PagePatternLayer } from "@/components/ui/page-pattern-layer";

interface BlogArticleProps {
  article: BlogArticleType;
  previous: BlogArticleType | null;
  next: BlogArticleType | null;
  related: BlogArticleType[];
}

export function BlogArticle({
  article,
  previous,
  next,
  related,
}: BlogArticleProps) {
  return (
    <div className="relative isolate overflow-hidden">
      <PagePatternLayer page="blog" />
      <article className="bp-container pt-12 pb-24 md:pt-16 md:pb-32 space-y-16">
      <div className="max-w-[820px] mx-auto space-y-5">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[13px] text-[#6f6962] dark:text-[#a89f95]"
        >
          <Link href="/" className="brand-link">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog-page" className="brand-link">
            Blog Page
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/category/${getSlugForCategory(article.category)}`}
            className="text-[#151311]/75 dark:text-[#f4efe8]/75 brand-link"
          >
            {article.category}
          </Link>
        </nav>

        <p className="eyebrow font-label text-[13px] text-[#6f6962] dark:text-[#a89f95]">
          {article.category} · <time dateTime={article.publishedAt}>{article.date}</time> ·{" "}
          {article.readingTime} · By {article.author}
        </p>

        <BlurRevealHeading
          as="h1"
          tier="hero"
          className="font-heading text-balance text-[clamp(1.875rem,4.2vw,3rem)] font-normal leading-[1.1] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8]"
        >
          {article.title}
        </BlurRevealHeading>

        <BlurRevealParagraph
          tier="hero"
          className="text-[16px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95]"
        >
          {article.description}
        </BlurRevealParagraph>
      </div>

      <ImageReveal
        src={article.featuredImage}
        alt={article.featuredImageAlt}
        immediate
        sizes="(max-width: 1024px) calc(100vw - 40px), 1000px"
        containerClassName="aspect-[4/3] sm:aspect-[16/10] max-h-[72dvh] w-full max-w-[1000px] mx-auto rounded-[22px]"
        className="object-cover"
      />

      <BlogContent
        blocks={article.content}
        editorialStatus={article.editorialStatus}
        migrationNote={article.migrationNote}
      />

      <BlogShareActions title={article.title} tags={article.tags} />

      <BlogNavigation previous={previous} next={next} />

      <BlogNewsletter />

      <RelatedArticles articles={related} />
      </article>
    </div>
  );
}
