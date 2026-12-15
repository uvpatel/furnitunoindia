import {
  OrderRowSkeleton,
  Skeleton,
} from "@/components/animations/skeleton";

export default function OrdersLoading() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-12">
      <div className="space-y-2.5">
        <Skeleton className="h-12 w-60 rounded-[12px]" />
        <Skeleton className="h-4 w-96 max-w-full rounded-full" />
      </div>
      <div className="space-y-4">
        {Array.from({ length: 2 }).map((_, idx) => (
          <OrderRowSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}
