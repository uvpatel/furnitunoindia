import {
  BlogCardSkeleton,
  PageHeaderSkeleton,
  Skeleton,
} from "@/components/animations/skeleton";

export default function BlogLoading() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <PageHeaderSkeleton />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-black/10 dark:border-white/10 pb-14">
        <Skeleton className="lg:col-span-6 aspect-[4/3] w-full rounded-[20px]" />
        <div className="lg:col-span-6 space-y-4">
          <Skeleton className="h-3.5 w-36 rounded-full" />
          <Skeleton className="h-10 w-5/6 rounded-[12px]" />
          <Skeleton className="h-4 w-full rounded-full" />
          <Skeleton className="h-4 w-4/5 rounded-full" />
          <Skeleton className="h-4 w-32 rounded-full" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
        {Array.from({ length: 6 }).map((_, idx) => (
          <BlogCardSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}
