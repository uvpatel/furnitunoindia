import { BLOG_ARTICLES } from "./blog-data";
import type { BlogArticle, BlogCategory } from "./blog-types";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://furnitunoindia.com";

export const CATEGORY_SLUG_MAP: Record<string, BlogCategory> = {
  blog: "Blog",
  "ideas-advice": "Ideas & Advice",
  inspiration: "Inspiration",
  houses: "Houses",
  interiors: "Interiors",
  decoration: "Decoration",
};

export function getCategoryFromSlug(slug: string): BlogCategory | null {
  return CATEGORY_SLUG_MAP[slug.toLowerCase()] ?? null;
}

export function getSlugForCategory(category: BlogCategory): string {
  const entry = Object.entries(CATEGORY_SLUG_MAP).find(
    ([, cat]) => cat === category
  );
  return entry ? entry[0] : category.toLowerCase().replace(/\s+/g, "-");
}

export function getAllCategorySlugs(): string[] {
  return Object.keys(CATEGORY_SLUG_MAP);
}

export function getAllArticles(): BlogArticle[] {
  return BLOG_ARTICLES;
}

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find(
    (article) => article.slug === slug || article.legacySlug === slug
  );
}

export function getCanonicalArticleSlug(slug: string): string | null {
  const legacyMatch = BLOG_ARTICLES.find((a) => a.legacySlug === slug);
  return legacyMatch ? legacyMatch.slug : null;
}

export function getAllArticleStaticSlugs(): string[] {
  const slugs: string[] = [];
  for (const article of BLOG_ARTICLES) {
    slugs.push(article.slug);
    if (article.legacySlug && article.legacySlug !== article.slug) {
      slugs.push(article.legacySlug);
    }
  }
  return slugs;
}

export function getAdjacentArticles(slug: string): {
  previous: BlogArticle | null;
  next: BlogArticle | null;
} {
  const idx = BLOG_ARTICLES.findIndex(
    (a) => a.slug === slug || a.legacySlug === slug
  );
  if (idx === -1) return { previous: null, next: null };

  const previous = idx > 0 ? BLOG_ARTICLES[idx - 1] : null;
  const next = BLOG_ARTICLES[(idx + 1) % BLOG_ARTICLES.length];
  return { previous, next };
}

export function getRelatedArticles(
  article: BlogArticle,
  limit = 3
): BlogArticle[] {
  const resolved: BlogArticle[] = [];
  const seen = new Set<string>([article.slug]);

  for (const relSlug of article.relatedArticles) {
    const match = BLOG_ARTICLES.find((a) => a.slug === relSlug);
    if (match && !seen.has(match.slug)) {
      resolved.push(match);
      seen.add(match.slug);
    }
    if (resolved.length >= limit) return resolved;
  }

  for (const candidate of BLOG_ARTICLES) {
    if (!seen.has(candidate.slug)) {
      resolved.push(candidate);
      seen.add(candidate.slug);
    }
    if (resolved.length >= limit) break;
  }

  return resolved;
}

export function getCategoriesWithCounts(): {
  category: "All" | BlogCategory;
  count: number;
}[] {
  const counts = new Map<BlogCategory, number>();
  for (const article of BLOG_ARTICLES) {
    counts.set(article.category, (counts.get(article.category) ?? 0) + 1);
  }
  const list: { category: "All" | BlogCategory; count: number }[] = [
    { category: "All", count: BLOG_ARTICLES.length },
  ];
  for (const [category, count] of counts.entries()) {
    list.push({ category, count });
  }
  return list;
}

export function filterArticles(params: {
  category?: string;
  query?: string;
}): BlogArticle[] {
  const category = params.category?.trim();
  const q = params.query?.trim().toLowerCase();

  return BLOG_ARTICLES.filter((article) => {
    if (category && category !== "All" && article.category !== category) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      article.title,
      article.excerpt,
      article.category,
      article.author,
      ...article.tags,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function buildArticleJsonLd(article: BlogArticle) {
  const canonicalUrl = `${SITE_URL}/blog-page/${article.slug}`;
  const imageUrl = article.featuredImage.startsWith("http")
    ? article.featuredImage
    : `${SITE_URL}${article.featuredImage}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seoDescription,
    image: [imageUrl],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": article.author === "Furnituno" ? "Organization" : "Person",
      name: article.author === "Furnituno" ? "Furnituno India" : article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Furnituno India",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/furnituno-navbar-logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    keywords: article.tags.join(", "),
    articleSection: article.category,
  };
}

export function buildBreadcrumbJsonLd(article: BlogArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog Page",
        item: `${SITE_URL}/blog-page`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `${SITE_URL}/blog-page/${article.slug}`,
      },
    ],
  };
}
