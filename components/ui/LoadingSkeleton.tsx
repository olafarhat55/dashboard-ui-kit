// Skeleton loading placeholders — CSS shimmer animation defined in globals.css

/** Single skeleton line with configurable size */
export function SkeletonLine({ className = "" }: { className?: string }) {
  return <div className={`skeleton rounded ${className}`} />;
}

/** Skeleton that mimics a StatCard */
export function SkeletonStatCard() {
  return (
    <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5 flex items-start gap-4">
      <div className="skeleton w-12 h-12 rounded-xl flex-shrink-0" />
      <div className="flex-1 space-y-2 pt-1">
        <SkeletonLine className="h-3.5 w-1/3" />
        <SkeletonLine className="h-7 w-1/2" />
        <SkeletonLine className="h-3 w-2/3" />
      </div>
    </div>
  );
}

/** Skeleton that mimics a chart card */
export function SkeletonChart() {
  return (
    <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5">
      <div className="space-y-2 mb-5">
        <SkeletonLine className="h-4 w-1/4" />
        <SkeletonLine className="h-3 w-1/6" />
      </div>
      <div className="skeleton rounded-lg h-64 w-full" />
    </div>
  );
}

/** Full-page dashboard skeleton */
export default function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonStatCard key={i} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SkeletonChart />
        <SkeletonChart />
      </div>
    </div>
  );
}
