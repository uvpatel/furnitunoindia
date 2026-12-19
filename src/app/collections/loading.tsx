import {
  CollectionCardSkeleton,
  PageHeaderSkeleton,
  ProductCardSkeleton,
  Skeleton,
} from "@/components/animations/skeleton";

export default function CollectionsLoading() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-14">
      <PageHeaderSkeleton />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <CollectionCardSkeleton key={idx} />
        ))}
      </div>
      <div className="space-y-7 border-t border-black/10 dark:border-white/10 pt-10">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton key={idx} className="h-9 w-24 rounded-full" />
          ))}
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
