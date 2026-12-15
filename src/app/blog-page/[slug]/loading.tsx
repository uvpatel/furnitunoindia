import { Skeleton } from "@/components/animations/skeleton";

export default function BlogArticleLoading() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <div className="max-w-[820px] mx-auto space-y-5">
        <Skeleton className="h-4 w-24 rounded-full" />
        <Skeleton className="h-3.5 w-48 rounded-full" />
        <Skeleton className="h-12 w-full rounded-[12px]" />
        <Skeleton className="h-12 w-3/4 rounded-[12px]" />
        <Skeleton className="h-5 w-5/6 rounded-full" />
      </div>
      <Skeleton className="max-w-[1000px] mx-auto h-[300px] sm:h-[460px] w-full rounded-[22px]" />
      <div className="max-w-[680px] mx-auto space-y-4">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Skeleton key={idx} className="h-4 w-full rounded-full" />
        ))}
      </div>
    </div>
  );
}
