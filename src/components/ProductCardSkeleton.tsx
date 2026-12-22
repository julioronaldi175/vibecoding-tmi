import type { ViewMode } from '@/types/shop'

export function ProductCardSkeleton({ viewMode = 'grid' }: { viewMode?: ViewMode }) {
  if (viewMode === 'list') {
    return (
      <div className="flex gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:gap-6">
        <div className="skeleton-shimmer h-28 w-28 shrink-0 rounded-xl sm:h-36 sm:w-36" />
        <div className="flex flex-1 flex-col justify-between py-1">
          <div className="space-y-2.5">
            <div className="skeleton-shimmer h-3 w-20 rounded" />
            <div className="skeleton-shimmer h-5 w-48 rounded" />
            <div className="skeleton-shimmer h-3.5 w-3/4 rounded" />
          </div>
          <div className="flex items-center justify-between pt-3">
            <div className="skeleton-shimmer h-6 w-24 rounded" />
            <div className="skeleton-shimmer h-9 w-32 rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="skeleton-shimmer aspect-square w-full" />
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <div className="skeleton-shimmer h-3 w-16 rounded" />
          <div className="skeleton-shimmer h-3 w-12 rounded" />
        </div>
        <div className="skeleton-shimmer h-5 w-3/4 rounded" />
        <div className="skeleton-shimmer h-3.5 w-full rounded" />
        <div className="flex items-center justify-between pt-1">
          <div className="skeleton-shimmer h-6 w-24 rounded" />
        </div>
        <div className="skeleton-shimmer h-10 w-full rounded-xl" />
      </div>
    </div>
  )
}
