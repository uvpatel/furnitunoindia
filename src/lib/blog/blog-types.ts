export type BlogCategory =
  | "Ideas & Advice"
  | "Inspiration"
  | "Houses"
  | "Interiors"
  | "Decoration"
  | "Blog";

export type EditorialStatus = "complete" | "archival-partial";

export type BlogContentBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "heading";
      level: 2 | 3 | 4;
      text: string;
    }
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
      width: number;
      height: number;
    }
  | {
      type: "quote";
      text: string;
      attribution?: string;
    }
  | {
      type: "bullet-list";
      items: string[];
    }
  | {
      type: "numbered-list";
      items: string[];
    }
  | {
      type: "highlight";
      label?: string;
      text: string;
    };

export interface BlogImageAsset {
  articleId: string;
  articleSlug: string;
  role: "featured" | "inline";
  localPath: string;
  sourceUrl: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface BlogArticle {
  id: string;
  slug: string;
  legacySlug?: string;
  sourceUrl: string;
  title: string;
  excerpt: string;
  description: string;
  category: BlogCategory;
  publishedAt: string;
  updatedAt: string;
  date: string;
  author: string;
  featuredImage: string;
  featuredImageAlt: string;
  featuredImageWidth: number;
  featuredImageHeight: number;
  image: string;
  content: BlogContentBlock[];
  paragraphs: { heading?: string; body: string }[];
  tags: string[];
  readingTime: string;
  readTime: string;
  relatedArticles: string[];
  seoTitle: string;
  seoDescription: string;
  editorialStatus: EditorialStatus;
  migrationNote?: string;
}
