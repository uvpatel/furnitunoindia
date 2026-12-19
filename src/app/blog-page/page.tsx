import type { Metadata } from "next";
import { BlogListing } from "@/components/blog/BlogListing";
import {
  getAllArticles,
  getCategoriesWithCounts,
  SITE_URL,
} from "@/lib/blog/blog-utils";

export const metadata: Metadata = {
  title: "Blog Page — Design Stories & Guides | Furnituno India",
  description:
    "Editorial stories, living room furniture trends, sofa sizing advice, and interior inspiration from Furnituno India.",
  alternates: {
    canonical: `${SITE_URL}/blog-page`,
  },
  openGraph: {
    title: "Blog Page — Design Stories & Guides | Furnituno India",
    description:
      "Editorial stories, living room furniture trends, sofa sizing advice, and interior inspiration from Furnituno India.",
    url: `${SITE_URL}/blog-page`,
    type: "website",
    siteName: "Furnituno India",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog Page — Design Stories & Guides | Furnituno India",
    description:
      "Editorial stories, living room furniture trends, sofa sizing advice, and interior inspiration from Furnituno India.",
  },
};

export default function BlogPage() {
  const articles = getAllArticles();
  const categories = getCategoriesWithCounts();

  return <BlogListing articles={articles} categories={categories} />;
}
