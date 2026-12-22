import { EmptyState } from '@/components/EmptyState'
import { ProductCard } from '@/components/ProductCard'
import { ProductCardSkeleton } from '@/components/ProductCardSkeleton'
import type { Product, ViewMode } from '@/types/shop'

interface ProductGridProps {
  products: Product[]
  isLoading: boolean
  error: string | null
  viewMode: ViewMode
  onQuickView: (product: Product) => void
  onOpenCart: () => void
  onRetry: () => void
  onResetFilters: () => void
}

export function ProductGrid({
  products,
  isLoading,
  error,
  viewMode,
  onQuickView,
  onOpenCart,
  onRetry,
  onResetFilters,
}: ProductGridProps) {
  if (error) {
    return <EmptyState mode="error" onAction={onRetry} />
  }

  const layoutClass =
    viewMode === 'list'
      ? 'flex flex-col gap-5'
      : 'grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7 xl:grid-cols-4'

  if (isLoading) {
    return (
      <div className={layoutClass} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: 8 }).map((_, idx) => (
          <ProductCardSkeleton key={idx} viewMode={viewMode} />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return <EmptyState mode="empty" onAction={onResetFilters} />
  }

  return (
    <div className={layoutClass}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          viewMode={viewMode}
          onQuickView={onQuickView}
          onOpenCart={onOpenCart}
        />
      ))}
    </div>
  )
}
