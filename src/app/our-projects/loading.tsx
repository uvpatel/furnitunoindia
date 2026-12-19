import { PageHeaderSkeleton, Skeleton } from "@/components/animations/skeleton";

export default function ProjectsLoading() {
  return (
    <div className="bp-container pt-10 pb-20 md:pt-14 md:pb-28 space-y-12">
      <PageHeaderSkeleton />

      {/* Category Filter Pills Skeleton */}
      <div className="flex items-center gap-2 overflow-hidden">
        <Skeleton className="h-10 w-32 shrink-0 rounded-full" />
        <Skeleton className="h-10 w-28 shrink-0 rounded-full" />
        <Skeleton className="h-10 w-28 shrink-0 rounded-full" />
        <Skeleton className="h-10 w-28 shrink-0 rounded-full" />
        <Skeleton className="h-10 w-36 shrink-0 rounded-full" />
      </div>

      {/* Alternating Left-Right Zig-Zag Spreads Skeleton */}
      <div className="space-y-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-14">
          <div
            aria-hidden="true"
            className="aspect-[3/2] w-full lg:w-[56%] shrink-0 rounded-[24px] bg-[#ece6de] dark:bg-[#24201c]"
          />
          <div className="flex-1 space-y-4">
            <Skeleton className="h-8 w-44 rounded-full" />
            <Skeleton className="h-10 w-72 rounded-[12px]" />
            <Skeleton className="h-4 w-full rounded-full" />
            <Skeleton className="h-4 w-4/5 rounded-full" />
            <div className="flex gap-2 pt-2">
              <Skeleton className="h-8 w-28 rounded-full" />
              <Skeleton className="h-8 w-28 rounded-full" />
              <Skeleton className="h-8 w-28 rounded-full" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row-reverse lg:items-center lg:gap-14">
          <div
            aria-hidden="true"
            className="aspect-[4/5] w-full lg:w-[44%] shrink-0 rounded-[24px] bg-[#ece6de] dark:bg-[#24201c]"
          />
          <div className="flex-1 space-y-4">
            <Skeleton className="h-8 w-44 rounded-full" />
            <Skeleton className="h-10 w-72 rounded-[12px]" />
            <Skeleton className="h-4 w-full rounded-full" />
            <Skeleton className="h-4 w-4/5 rounded-full" />
            <div className="flex gap-2 pt-2">
              <Skeleton className="h-8 w-28 rounded-full" />
              <Skeleton className="h-8 w-28 rounded-full" />
              <Skeleton className="h-8 w-28 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
