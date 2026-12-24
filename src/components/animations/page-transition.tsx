import { ViewTransition, type ReactNode } from "react";

/**
 * Native Next.js / React ViewTransition boundary used by app/template.tsx.
 * Activates smooth editorial page-to-page transitions across all App Router routes
 * without blocking initial SSR paint or adding client-side motion overhead.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
