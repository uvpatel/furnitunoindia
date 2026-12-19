"use client";

import * as React from "react";

interface BlogShareActionsProps {
  title: string;
  tags: string[];
}

export function BlogShareActions({ title, tags }: BlogShareActionsProps) {
  const [copied, setCopied] = React.useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User dismissed or share unavailable; fall back to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="max-w-[680px] mx-auto border-t border-black/10 dark:border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      {tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5" aria-label="Article tags">
          {tags.map((tag) => (
            <span
              key={tag}
              className="font-label inline-flex items-center rounded-full bg-[#f4f2ef] dark:bg-[#24201c] px-3 py-1 text-[12px] text-[#6f6962] dark:text-[#a89f95]"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={handleShare}
        className="font-label inline-flex h-9 items-center self-start sm:self-auto rounded-full border border-black/12 dark:border-white/15 px-4 text-[12px] font-medium text-[#151311] dark:text-[#f4efe8] transition-colors hover:border-[var(--color-brand-terracotta)] hover:text-[var(--color-brand-terracotta)] cursor-pointer shrink-0"
      >
        {copied ? "Link copied" : "Share article"}
      </button>
    </div>
  );
}
