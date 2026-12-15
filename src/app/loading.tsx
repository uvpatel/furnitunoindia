import {
  ProductCardSkeleton,
  Skeleton,
} from "@/components/animations/skeleton";

export default function HomeLoading() {
  return (
    <div className="space-y-16">
      <div className="bp-hero-shell pt-1">
        <Skeleton className="h-[520px] lg:h-[756px] w-full rounded-[24px]" />
      </div>
      <div className="bp-container space-y-8 pb-16">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-2.5">
            <Skeleton className="h-9 w-72 sm:w-96 rounded-[12px]" />
            <Skeleton className="h-4 w-80 max-w-full rounded-full" />
          </div>
          <Skeleton className="h-11 w-36 rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
          {Array.from({ length: 8 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
