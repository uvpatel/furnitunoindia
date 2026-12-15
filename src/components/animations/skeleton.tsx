import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("brand-skeleton rounded-[12px]", className)}
    />
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8">
      <div className="space-y-3">
        <Skeleton className="h-3.5 w-24 rounded-full" />
        <Skeleton className="h-11 w-72 sm:w-96 rounded-[14px]" />
      </div>
      <div className="space-y-2 w-full max-w-[380px]">
        <Skeleton className="h-4 w-full rounded-full" />
        <Skeleton className="h-4 w-4/5 rounded-full" />
      </div>
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col">
      <Skeleton className="aspect-square w-full rounded-[16px]" />
      <div className="mt-3 space-y-2">
        <Skeleton className="h-4 w-3/4 rounded-full" />
        <Skeleton className="h-3.5 w-1/3 rounded-full" />
      </div>
    </div>
  );
}

export function CollectionCardSkeleton() {
  return (
    <div className="flex flex-col">
      <Skeleton className="aspect-[4/3] w-full rounded-[20px]" />
      <div className="mt-3.5 space-y-2">
        <div className="flex items-center justify-between gap-4">
          <Skeleton className="h-6 w-36 rounded-full" />
          <Skeleton className="h-3.5 w-20 rounded-full" />
        </div>
        <Skeleton className="h-4 w-full rounded-full" />
        <Skeleton className="h-4 w-2/3 rounded-full" />
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="bp-container py-8 md:py-12 space-y-16">
      <Skeleton className="h-4 w-44 rounded-full" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-7 space-y-3.5">
          <Skeleton className="aspect-[4/4.3] w-full rounded-[20px]" />
          <div className="grid grid-cols-4 gap-3 max-w-[340px]">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="aspect-square rounded-[12px]" />
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <Skeleton className="h-3.5 w-24 rounded-full" />
            <Skeleton className="h-10 w-4/5 rounded-[12px]" />
            <Skeleton className="h-4 w-full rounded-full" />
            <Skeleton className="h-4 w-5/6 rounded-full" />
          </div>
          <div className="flex gap-2.5">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="h-8 w-8 rounded-full" />
            ))}
          </div>
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              <Skeleton className="h-12 w-[120px] rounded-full" />
              <Skeleton className="h-12 flex-1 rounded-full" />
            </div>
            <Skeleton className="h-12 w-full rounded-full" />
          </div>
          <div className="space-y-3 border-t border-black/10 pt-5">
            <Skeleton className="h-4 w-5/6 rounded-full" />
            <Skeleton className="h-4 w-4/5 rounded-full" />
            <Skeleton className="h-4 w-3/4 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function BlogCardSkeleton() {
  return (
    <div className="flex flex-col">
      <Skeleton className="aspect-[4/3] w-full rounded-[16px]" />
      <Skeleton className="mt-4 h-3.5 w-32 rounded-full" />
      <Skeleton className="mt-2 h-6 w-11/12 rounded-full" />
      <Skeleton className="mt-2 h-4 w-full rounded-full" />
      <Skeleton className="mt-1.5 h-4 w-2/3 rounded-full" />
    </div>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div className="flex flex-col">
      <Skeleton className="aspect-[4/3] w-full rounded-[20px]" />
      <div className="mt-4 flex items-center justify-between gap-2">
        <Skeleton className="h-5 w-44 rounded-full" />
        <Skeleton className="h-3.5 w-20 rounded-full" />
      </div>
      <Skeleton className="mt-2 h-4 w-3/4 rounded-full" />
    </div>
  );
}

export function OrderRowSkeleton() {
  return (
    <div className="rounded-[20px] border border-black/10 bg-white p-6 space-y-3">
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-32 rounded-full" />
        <Skeleton className="h-3.5 w-24 rounded-full" />
      </div>
      <Skeleton className="h-4 w-2/3 rounded-full" />
      <div className="flex gap-2 pt-1">
        <Skeleton className="h-6 w-36 rounded-full" />
        <Skeleton className="h-6 w-28 rounded-full" />
      </div>
    </div>
  );
}

export function SearchResultSkeleton() {
  return (
    <div className="flex items-center justify-between gap-3 p-2">
      <div className="flex items-center gap-3 flex-1">
        <Skeleton className="h-11 w-11 rounded-lg shrink-0" />
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-3.5 w-32 rounded-full" />
          <Skeleton className="h-3 w-20 rounded-full" />
        </div>
      </div>
      <Skeleton className="h-3 w-12 rounded-full" />
    </div>
  );
}
