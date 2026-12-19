import type { MetadataRoute } from "next";
import {
  getAllArticles,
  getAllCategorySlugs,
  SITE_URL,
} from "@/lib/blog/blog-utils";
import { CATEGORIES, PRODUCTS, PROJECTS } from "@/lib/furnituno-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/about-us",
    "/collections",
    "/our-projects",
    "/blog-page",
    "/contacts",
    "/faq",
    "/shipping-returns",
    "/privacy",
    "/terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" || path === "/blog-page" ? "weekly" : "monthly",
    priority: path === "" ? 1.0 : path === "/blog-page" ? 0.9 : 0.7,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/${cat.slug}`,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  const blogEntries: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: `${SITE_URL}/blog-page/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "monthly",
    priority: article.editorialStatus === "complete" ? 0.85 : 0.65,
  }));

  const blogCategoryEntries: MetadataRoute.Sitemap = getAllCategorySlugs().map(
    (slug) => ({
      url: `${SITE_URL}/category/${slug}`,
      changeFrequency: "weekly",
      priority: 0.7,
    })
  );

  const projectEntries: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${SITE_URL}/our-projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const productEntries: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${SITE_URL}/products/${product.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...staticEntries,
    ...categoryEntries,
    ...blogEntries,
    ...blogCategoryEntries,
    ...projectEntries,
    ...productEntries,
  ];
}
