import {
  PageHeaderSkeleton,
  ProductCardSkeleton,
  Skeleton,
} from "@/components/animations/skeleton";

export default function ShopLoading() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-10">
      <PageHeaderSkeleton />
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 7 }).map((_, idx) => (
          <Skeleton key={idx} className="h-9 w-24 rounded-full" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
        {Array.from({ length: 8 }).map((_, idx) => (
          <ProductCardSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}
