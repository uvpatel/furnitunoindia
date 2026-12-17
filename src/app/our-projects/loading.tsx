import { PageHeaderSkeleton } from "@/components/animations/skeleton";

export default function ProjectsLoading() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-12">
      <PageHeaderSkeleton />

      {/* Spotlight Stage Skeleton (non-grid flex split) */}
      <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
        <div className="brand-skeleton h-[360px] sm:h-[460px] lg:h-[540px] w-full lg:w-[62%] rounded-[26px]" />
        <div className="brand-skeleton h-[360px] lg:h-[540px] flex-1 rounded-[26px]" />
      </div>

      {/* Horizontal Exhibition Ribbon Skeleton */}
      <div className="flex items-end gap-5 overflow-hidden">
        <div className="brand-skeleton h-[260px] w-[240px] shrink-0 rounded-[20px]" />
        <div className="brand-skeleton h-[220px] w-[290px] shrink-0 rounded-[20px]" />
        <div className="brand-skeleton h-[290px] w-[230px] shrink-0 rounded-[20px]" />
        <div className="brand-skeleton h-[240px] w-[270px] shrink-0 rounded-[20px]" />
      </div>
    </div>
  );
}
