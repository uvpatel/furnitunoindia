import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogListing } from "@/components/blog/BlogListing";
import {
  getAllArticles,
  getAllCategorySlugs,
  getCategoriesWithCounts,
  getCategoryFromSlug,
  SITE_URL,
} from "@/lib/blog/blog-utils";

export async function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryFromSlug(slug);
  if (!category) {
    return { title: "Category Not Found — Furnituno Blog" };
  }

  const canonicalUrl = `${SITE_URL}/category/${slug}`;
  return {
    title: `${category} — Design Stories & Guides | Furnituno India`,
    description: `Browse ${category} articles, bespoke furniture insights, and interior design guides from Furnituno India.`,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${category} — Furnituno Blog`,
      description: `Browse ${category} articles and design guides from Furnituno India.`,
      url: canonicalUrl,
      type: "website",
      siteName: "Furnituno India",
    },
  };
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryFromSlug(slug);
  if (!category) notFound();

  const articles = getAllArticles();
  const categories = getCategoriesWithCounts();

  return (
    <BlogListing
      articles={articles}
      categories={categories}
      initialCategory={category}
    />
  );
}
