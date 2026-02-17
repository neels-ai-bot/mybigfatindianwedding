import { Skeleton } from "@/components/ui/skeleton";

export default function VendorsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      {/* Heading skeleton */}
      <div className="mb-8">
        <Skeleton className="h-9 w-80" />
        <Skeleton className="mt-3 h-5 w-[28rem] max-w-full" />
      </div>

      {/* Search bar skeleton */}
      <Skeleton className="mb-8 h-10 w-full max-w-xl rounded-md" />

      {/* Vendor grid skeleton */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex flex-col overflow-hidden rounded-lg border">
            {/* Image placeholder */}
            <Skeleton className="aspect-[16/10] w-full" />

            {/* Card content */}
            <div className="flex flex-col gap-3 p-4">
              <div>
                <Skeleton className="h-5 w-48" />
                <Skeleton className="mt-1.5 h-4 w-32" />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <div className="flex gap-1.5">
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-28" />
              </div>
              <div className="flex gap-2 pt-1">
                <Skeleton className="h-8 flex-1 rounded-md" />
                <Skeleton className="h-8 flex-1 rounded-md" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination skeleton */}
      <div className="mt-10 flex items-center justify-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="size-9 rounded-md" />
        ))}
      </div>
    </div>
  );
}
