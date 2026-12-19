import { StaggerContainer } from "@/components/animations/stagger-container";
import type { BlogArticle } from "@/lib/blog/blog-types";
import { BlogCard } from "./BlogCard";

interface BlogGridProps {
  articles: BlogArticle[];
  onResetFilters?: () => void;
}

export function BlogGrid({ articles, onResetFilters }: BlogGridProps) {
  if (articles.length === 0) {
    return (
      <div className="rounded-[20px] border border-black/10 dark:border-white/10 bg-[#f4f2ef] dark:bg-[#1d1a17] px-6 py-12 text-center space-y-3">
        <p className="font-heading text-[20px] text-[#151311] dark:text-[#f4efe8]">
          No articles match that filter.
        </p>
        <p className="text-[14px] text-[#6f6962] dark:text-[#a89f95]">
          Try clearing your search term or selecting a different topic.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="brand-button-secondary mt-2 inline-flex h-10 items-center rounded-full px-5 text-[13px] font-medium cursor-pointer"
          >
            View all articles
          </button>
        )}
      </div>
    );
  }

  return (
    <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
      {articles.map((article) => (
        <BlogCard key={article.id} article={article} />
      ))}
    </StaggerContainer>
  );
}
