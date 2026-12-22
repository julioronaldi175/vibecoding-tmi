import { useMemo, useState } from 'react'
import { CartDrawer } from '@/components/CartDrawer'
import { CheckoutDialog } from '@/components/CheckoutDialog'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { FilterBar } from '@/components/FilterBar'
import { Header } from '@/components/Header'
import { HeroBanner } from '@/components/HeroBanner'
import { ProductGrid } from '@/components/ProductGrid'
import { ProductQuickView } from '@/components/ProductQuickView'
import { TrustStrip } from '@/components/TrustStrip'
import { Toaster } from '@/components/ui/sonner'
import { CartProvider } from '@/context/CartContext'
import { PreferencesProvider, usePreferences } from '@/context/PreferencesContext'
import { WishlistProvider, useWishlist } from '@/context/WishlistContext'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useProducts } from '@/hooks/useProducts'
import type { CategoryId, Product, SortOption, ViewMode } from '@/types/shop'

function Storefront() {
  const { locale, t } = usePreferences()
  const { isSaved } = useWishlist()
  const { products, isLoading, error, reload } = useProducts()

  const [searchQuery, setSearchQuery] = useState('')
  const debouncedSearch = useDebouncedValue(searchQuery, 250)
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all')
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [savedOnly, setSavedOnly] = useState(false)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)

  const categoryCounts = useMemo<Record<CategoryId, number>>(() => {
    const counts: Record<CategoryId, number> = {
      all: products.length,
      audio: 0,
      wearables: 0,
      peripherals: 0,
      power: 0,
      storage: 0,
    }
    for (const product of products) {
      counts[product.category] += 1
    }
    return counts
  }, [products])

  const filteredProducts = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()

    const list = products.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false
      }
      if (inStockOnly && product.stock <= 0) return false
      if (savedOnly && !isSaved(product.id)) return false
      if (!query) return true

      const searchable = [
        product.name['zh-TW'],
        product.name.en,
        product.shortDesc['zh-TW'],
        product.shortDesc.en,
        t.categories[product.category],
      ]
        .join(' ')
        .toLowerCase()

      return searchable.includes(query)
    })

    const sorted = [...list]
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
        break
      case 'featured':
      default:
        sorted.sort((a, b) => a.featuredRank - b.featuredRank)
        break
    }

    return sorted
  }, [
    products,
    debouncedSearch,
    selectedCategory,
    inStockOnly,
    savedOnly,
    sortBy,
    isSaved,
    t.categories,
  ])

  const handleResetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('all')
    setInStockOnly(false)
    setSavedOnly(false)
    setSortBy('featured')
  }

  const handleExplore = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleOpenCheckout = () => {
    setIsCartOpen(false)
    setIsCheckoutOpen(true)
  }

  void locale

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        matchCount={filteredProducts.length}
        savedOnly={savedOnly}
        onToggleSavedOnly={() => setSavedOnly((prev) => !prev)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-10 px-4 py-8 sm:space-y-12 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <HeroBanner onExplore={handleExplore} heroImage="/images/hero-desk.jpg" />

        <TrustStrip />

        <div className="space-y-8">
          <FilterBar
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            categoryCounts={categoryCounts}
            sortBy={sortBy}
            onSortChange={setSortBy}
            inStockOnly={inStockOnly}
            onToggleInStock={() => setInStockOnly((prev) => !prev)}
            savedOnly={savedOnly}
            onToggleSavedOnly={() => setSavedOnly((prev) => !prev)}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            onResetAll={handleResetFilters}
            shownCount={filteredProducts.length}
            totalCount={products.length}
          />

          <ProductGrid
            products={filteredProducts}
            isLoading={isLoading}
            error={error}
            viewMode={viewMode}
            onQuickView={setQuickViewProduct}
            onOpenCart={() => setIsCartOpen(true)}
            onRetry={() => void reload(false)}
            onResetFilters={handleResetFilters}
          />
        </div>
      </main>

      <footer className="mt-16 border-t border-border bg-card/70">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="space-y-1">
            <p className="font-medium text-[var(--text-secondary)]">{t.footerNote}</p>
            <p>{t.footerDemoHint}</p>
          </div>
          <button
            type="button"
            onClick={() => void reload(true)}
            className="rounded-full border border-border px-3.5 py-1.5 font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-foreground"
          >
            {t.simulateError}
          </button>
        </div>
      </footer>

      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenCheckout={handleOpenCheckout}
      />

      <CheckoutDialog
        open={isCheckoutOpen}
        onOpenChange={setIsCheckoutOpen}
        onOrderComplete={() => setIsCartOpen(false)}
      />

      <Toaster />
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <PreferencesProvider>
        <WishlistProvider>
          <CartProvider>
            <Storefront />
          </CartProvider>
        </WishlistProvider>
      </PreferencesProvider>
    </ErrorBoundary>
  )
}
