import { Skeleton } from "@/components/animations/skeleton";

export default function ProjectDetailLoading() {
  return (
    <div className="bp-container py-10 md:py-14 space-y-12">
      <Skeleton className="h-4 w-36 rounded-full" />

      <div className="space-y-4">
        <Skeleton className="h-6 w-32 rounded-full" />
        <Skeleton className="h-12 w-3/4 max-w-[560px] rounded-[14px]" />
        <Skeleton className="h-5 w-full max-w-[640px] rounded-full" />
      </div>

      <div
        aria-hidden="true"
        className="aspect-[16/9] w-full rounded-[22px] bg-[#f4f2ef] dark:bg-[#24201c]"
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <Skeleton className="h-8 w-64 rounded-full" />
          <Skeleton className="h-4 w-full rounded-full" />
          <Skeleton className="h-4 w-11/12 rounded-full" />
          <Skeleton className="h-4 w-4/5 rounded-full" />
        </div>
        <Skeleton className="h-64 rounded-[20px] lg:col-span-5" />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div
          aria-hidden="true"
          className="aspect-[3/2] w-full rounded-[20px] bg-[#f4f2ef] dark:bg-[#24201c]"
        />
        <div
          aria-hidden="true"
          className="aspect-[3/2] w-full rounded-[20px] bg-[#f4f2ef] dark:bg-[#24201c]"
        />
      </div>
    </div>
  );
}
