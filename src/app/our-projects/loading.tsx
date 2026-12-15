import {
  PageHeaderSkeleton,
  ProjectCardSkeleton,
} from "@/components/animations/skeleton";

export default function ProjectsLoading() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <PageHeaderSkeleton />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {Array.from({ length: 6 }).map((_, idx) => (
          <ProjectCardSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}
