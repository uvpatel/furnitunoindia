import {
  PageHeaderSkeleton,
  Skeleton,
} from "@/components/animations/skeleton";

export default function AboutUsLoading() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <PageHeaderSkeleton />
      <Skeleton className="h-[320px] sm:h-[460px] lg:h-[540px] w-full rounded-[22px]" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-6">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="space-y-2">
            <Skeleton className="h-10 w-28 rounded-[10px]" />
            <Skeleton className="h-4 w-36 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
