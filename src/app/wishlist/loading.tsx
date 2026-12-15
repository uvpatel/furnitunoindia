import {
  ProductCardSkeleton,
  Skeleton,
} from "@/components/animations/skeleton";

export default function WishlistLoading() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <div className="space-y-2.5">
        <Skeleton className="h-12 w-56 rounded-[12px]" />
        <Skeleton className="h-4 w-80 max-w-full rounded-full" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
        {Array.from({ length: 4 }).map((_, idx) => (
          <ProductCardSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}
