import { useEffect, useState } from 'react'
import {
  Check,
  Eye,
  Heart,
  ImageOff,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useCart } from '@/context/CartContext'
import { usePreferences } from '@/context/PreferencesContext'
import { useWishlist } from '@/context/WishlistContext'
import type { Product, ProductBadge, ViewMode } from '@/types/shop'
import { formatCurrency, getDiscountPercent } from '@/utils/format'

interface ProductCardProps {
  product: Product
  viewMode: ViewMode
  onQuickView: (product: Product) => void
  onOpenCart: () => void
}

const BADGE_VARIANTS: Record<
  ProductBadge,
  'default' | 'success' | 'brand' | 'warning'
> = {
  bestseller: 'default',
  new: 'success',
  sale: 'brand',
  lowStock: 'warning',
}

export function ProductCard({
  product,
  viewMode,
  onQuickView,
  onOpenCart,
}: ProductCardProps) {
  const { locale, t } = usePreferences()
  const { addToCart, updateQuantity, getItemQuantity } = useCart()
  const { isSaved, toggleSaved } = useWishlist()

  const [justAdded, setJustAdded] = useState(false)
  const [imgError, setImgError] = useState(false)

  const qtyInCart = getItemQuantity(product.id)
  const saved = isSaved(product.id)
  const discountPct = getDiscountPercent(product.price, product.originalPrice)
  const productName = product.name[locale]
  const outOfStock = product.stock <= 0

  useEffect(() => {
    if (!justAdded) return
    const timer = window.setTimeout(() => setJustAdded(false), 1100)
    return () => window.clearTimeout(timer)
  }, [justAdded])

  const handleAdd = () => {
    if (outOfStock) return
    const res = addToCart(product, 1)
    setJustAdded(true)
    if (res.clampedToStock) {
      toast.info(t.stockCapToast(product.stock))
    } else {
      toast.success(t.addedToast(productName), {
        action: {
          label: t.cartLabel,
          onClick: onOpenCart,
        },
      })
    }
  }

  const handleStep = (direction: -1 | 1, shiftKey: boolean) => {
    const step = shiftKey ? 5 : 1
    const res = updateQuantity(product.id, direction * step)
    if (res.clampedToStock) {
      toast.info(t.stockCapToast(product.stock))
    }
  }

  const handleToggleWishlist = () => {
    const added = toggleSaved(product.id)
    toast.info(
      added ? t.wishlistAddedToast(productName) : t.wishlistRemovedToast(productName)
    )
  }

  const actionButton = outOfStock ? (
    <Button variant="secondary" disabled className="w-full">
      {t.outOfStock}
    </Button>
  ) : qtyInCart > 0 ? (
    <div
      className="flex h-10 w-full items-center justify-between rounded-xl border border-[var(--border-strong)] bg-secondary/70 p-1"
      title={t.qtyMultipleHint}
    >
      <button
        type="button"
        onClick={(e) => handleStep(-1, e.shiftKey)}
        aria-label={`Decrease quantity of ${productName}`}
        className="flex size-8 items-center justify-center rounded-lg bg-card text-foreground shadow-2xs transition hover:bg-border/60"
      >
        <Minus className="size-3.5" />
      </button>
      <span className="tabular-nums text-sm font-semibold text-foreground">
        {justAdded ? (
          <span className="inline-flex items-center gap-1 text-[var(--success)]">
            <Check className="size-3.5" />
            {qtyInCart}
          </span>
        ) : (
          qtyInCart
        )}
      </span>
      <button
        type="button"
        onClick={(e) => handleStep(1, e.shiftKey)}
        disabled={qtyInCart >= product.stock}
        aria-label={`Increase quantity of ${productName}`}
        className="flex size-8 items-center justify-center rounded-lg bg-card text-foreground shadow-2xs transition hover:bg-border/60 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  ) : (
    <Button
      onClick={handleAdd}
      className={`w-full ${
        justAdded ? '!bg-[var(--success)] text-white' : 'hover:bg-brand'
      }`}
    >
      {justAdded ? (
        <>
          <Check className="size-4" aria-hidden="true" />
          {t.added}
        </>
      ) : (
        <>
          <ShoppingBag className="size-4" aria-hidden="true" />
          {t.addToCart}
        </>
      )}
    </Button>
  )

  if (viewMode === 'list') {
    return (
      <article className="group flex flex-col gap-5 rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition duration-200 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card-hover)] sm:flex-row sm:items-center sm:gap-6 sm:p-6">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="relative aspect-square w-full shrink-0 overflow-hidden rounded-2xl bg-[var(--bg-image)] sm:size-36"
          aria-label={`${t.quickView}: ${productName}`}
        >
          {imgError ? (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <ImageOff className="size-7" />
            </div>
          ) : (
            <img
              src={product.image}
              alt={productName}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          )}
          {product.badge && (
            <Badge
              variant={BADGE_VARIANTS[product.badge]}
              className="absolute top-2.5 left-2.5 shadow-sm"
            >
              {t.badges[product.badge]}
            </Badge>
          )}
        </button>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t.categories[product.category]}
            </span>
            <div className="flex items-center gap-1 text-xs text-[var(--text-secondary)]">
              <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span className="tabular-nums font-semibold text-foreground">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-muted-foreground">({product.reviewCount})</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left text-lg font-semibold text-foreground transition hover:text-[var(--brand-ink)]"
          >
            {productName}
          </button>
          <p className="line-clamp-2 text-sm text-[var(--text-secondary)]">
            {product.description[locale]}
          </p>

          <div className="mt-1 flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-baseline gap-2">
              <span className="tabular-nums text-xl font-bold text-foreground">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && (
                <span className="tabular-nums text-sm text-muted-foreground line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
              {discountPct && <Badge variant="softBrand">-{discountPct}%</Badge>}
            </div>

            <div className="flex w-full items-center gap-2 sm:w-auto">
              <Button
                variant="outline"
                size="icon"
                onClick={handleToggleWishlist}
                aria-label={saved ? t.removeWishlist : t.addWishlist}
                className={`size-10 rounded-xl ${
                  saved ? 'border-brand bg-brand-soft text-brand' : ''
                }`}
              >
                <Heart className={`size-4 ${saved ? 'fill-current' : ''}`} />
              </Button>
              <div className="flex-1 sm:w-44">{actionButton}</div>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)] transition duration-250 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card-hover)]">
      {/* Image Frame */}
      <div className="relative aspect-square w-full overflow-hidden bg-[var(--bg-image)]">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="block h-full w-full"
          aria-label={`${t.quickView}: ${productName}`}
        >
          {imgError ? (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <ImageOff className="size-8" />
            </div>
          ) : (
            <img
              src={product.image}
              alt={productName}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          )}
        </button>

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
          {product.badge && (
            <Badge variant={BADGE_VARIANTS[product.badge]} className="shadow-sm">
              {t.badges[product.badge]}
            </Badge>
          )}
          {discountPct && product.badge !== 'sale' && (
            <Badge variant="softBrand">-{discountPct}%</Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={saved ? t.removeWishlist : t.addWishlist}
          aria-pressed={saved}
          className={`absolute top-3.5 right-3.5 flex size-8.5 items-center justify-center rounded-full border backdrop-blur-md transition ${
            saved
              ? 'border-brand bg-brand text-white shadow-sm'
              : 'border-white/70 bg-white/80 text-[#333] hover:bg-white dark:border-white/15 dark:bg-black/45 dark:text-white'
          }`}
        >
          <Heart className={`size-4 ${saved ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Hover Pill */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="absolute bottom-3.5 left-1/2 flex -translate-x-1/2 translate-y-2 items-center gap-1.5 rounded-full border border-white/70 bg-white/88 px-3.5 py-1.5 text-xs font-semibold text-[#171614] opacity-0 shadow-sm backdrop-blur-md transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
        >
          <Eye className="size-3.5" aria-hidden="true" />
          {t.quickView}
        </button>
      </div>

      {/* Spacious Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-muted-foreground">
            {t.categories[product.category]}
          </span>
          <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
            <Star
              className="size-3.5 fill-amber-400 text-amber-400"
              aria-hidden="true"
            />
            <span className="tabular-nums font-semibold text-foreground">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-muted-foreground">({product.reviewCount})</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="mt-2 line-clamp-1 text-left text-base font-semibold text-foreground transition hover:text-[var(--brand-ink)]"
        >
          {productName}
        </button>

        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">
          {product.shortDesc[locale]}
        </p>

        <div className="mt-4 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="tabular-nums text-lg font-bold text-foreground">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="tabular-nums text-xs text-muted-foreground line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>
          {product.stock > 0 && product.stock <= 5 && (
            <span className="text-[11px] font-medium text-[var(--warning)]">
              {t.lowStockCount(product.stock)}
            </span>
          )}
        </div>

        <div className="mt-4">{actionButton}</div>
      </div>
    </article>
  )
}
