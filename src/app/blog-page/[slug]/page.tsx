import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { BlogArticle } from "@/components/blog/BlogArticle";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  getAdjacentArticles,
  getAllArticleStaticSlugs,
  getArticleBySlug,
  getCanonicalArticleSlug,
  getRelatedArticles,
  SITE_URL,
} from "@/lib/blog/blog-utils";

export async function generateStaticParams() {
  return getAllArticleStaticSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return {
      title: "Article Not Found — Furnituno Blog",
    };
  }

  const canonicalUrl = `${SITE_URL}/blog-page/${article.slug}`;
  const ogImage = article.featuredImage.startsWith("http")
    ? article.featuredImage
    : `${SITE_URL}${article.featuredImage}`;

  return {
    title: article.seoTitle,
    description: article.seoDescription,
    keywords: article.tags,
    authors: [{ name: article.author }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: article.seoTitle,
      description: article.seoDescription,
      url: canonicalUrl,
      type: "article",
      siteName: "Furnituno India",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.category,
      tags: article.tags,
      images: [
        {
          url: ogImage,
          width: article.featuredImageWidth,
          height: article.featuredImageHeight,
          alt: article.featuredImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.seoDescription,
      images: [ogImage],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const canonicalRedirect = getCanonicalArticleSlug(slug);
  if (canonicalRedirect) {
    permanentRedirect(`/blog-page/${canonicalRedirect}`);
  }

  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const { previous, next } = getAdjacentArticles(article.slug);
  const related = getRelatedArticles(article, 3);
  const articleJsonLd = buildArticleJsonLd(article);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(article);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <BlogArticle
        article={article}
        previous={previous}
        next={next}
        related={related}
      />
    </>
  );
}
