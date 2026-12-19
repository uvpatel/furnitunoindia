import Link from "next/link";
import type { BlogArticle } from "@/lib/blog/blog-types";

interface BlogNavigationProps {
  previous: BlogArticle | null;
  next: BlogArticle | null;
}

export function BlogNavigation({ previous, next }: BlogNavigationProps) {
  return (
    <nav
      aria-label="Article navigation"
      className="max-w-[680px] mx-auto border-t border-black/10 dark:border-white/10 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      <div className="text-left">
        {previous && (
          <Link
            href={`/blog-page/${previous.slug}`}
            className="inline-block text-[14px] font-medium text-[#151311] dark:text-[#f4efe8] brand-link"
          >
            ‹ {previous.title}
          </Link>
        )}
      </div>
      <div className="sm:text-right">
        {next && (
          <Link
            href={`/blog-page/${next.slug}`}
            className="inline-block text-[14px] font-medium text-[#151311] dark:text-[#f4efe8] brand-link"
          >
            {next.title} ›
          </Link>
        )}
      </div>
    </nav>
  );
}
