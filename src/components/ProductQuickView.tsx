import { useEffect, useState } from 'react'
import {
  Check,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { useCart } from '@/context/CartContext'
import { usePreferences } from '@/context/PreferencesContext'
import { useWishlist } from '@/context/WishlistContext'
import type { Product } from '@/types/shop'
import { formatCurrency, getDiscountPercent } from '@/utils/format'

const QTY_PRESETS = [1, 2, 5]

interface ProductQuickViewProps {
  product: Product | null
  onClose: () => void
  onOpenCart: () => void
}

export function ProductQuickView({
  product,
  onClose,
  onOpenCart,
}: ProductQuickViewProps) {
  const { locale, t } = usePreferences()
  const { addToCart, getItemQuantity } = useCart()
  const { isSaved, toggleSaved } = useWishlist()

  const [qty, setQty] = useState(1)
  const [imgError, setImgError] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    setQty(1)
    setImgError(false)
    setJustAdded(false)
  }, [product?.id])

  if (!product) return null

  const productName = product.name[locale]
  const inCart = getItemQuantity(product.id)
  const remainingStock = Math.max(0, product.stock - inCart)
  const saved = isSaved(product.id)
  const discountPct = getDiscountPercent(product.price, product.originalPrice)
  const canAdd = remainingStock > 0

  const handleAdd = () => {
    if (!canAdd) return
    const count = Math.min(qty, remainingStock)
    const res = addToCart(product, count)
    setJustAdded(true)
    if (res.clampedToStock) {
      toast.info(t.stockCapToast(product.stock))
    } else {
      toast.success(t.addedQtyToast(productName, count), {
        action: {
          label: t.cartLabel,
          onClick: () => {
            onClose()
            onOpenCart()
          },
        },
      })
    }
    window.setTimeout(() => setJustAdded(false), 1200)
  }

  const handleToggleWishlist = () => {
    const added = toggleSaved(product.id)
    toast.info(
      added ? t.wishlistAddedToast(productName) : t.wishlistRemovedToast(productName)
    )
  }

  return (
    <Dialog open={Boolean(product)} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        closeLabel={t.modalClose}
        className="max-h-[90vh] max-w-3xl gap-0 overflow-y-auto p-0 md:grid md:grid-cols-2"
      >
        {/* Image Column */}
        <div className="relative aspect-square w-full overflow-hidden rounded-t-3xl bg-[var(--bg-image)] md:aspect-auto md:min-h-[440px] md:rounded-l-3xl md:rounded-tr-none">
          {imgError ? (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <ImageOff className="size-10" />
            </div>
          ) : (
            <img
              src={product.image}
              alt={productName}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          )}
          {product.badge && (
            <Badge className="absolute top-4 left-4 shadow-sm">
              {t.badges[product.badge]}
            </Badge>
          )}
        </div>

        {/* Details Column */}
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span>{t.categories[product.category]}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
              <Star
                className="size-3.5 fill-amber-400 text-amber-400"
                aria-hidden="true"
              />
              <span className="tabular-nums font-semibold text-foreground">
                {product.rating.toFixed(1)}
              </span>
              <span>({t.reviews(product.reviewCount)})</span>
            </span>
          </div>

          <DialogTitle className="mt-2 pr-8 text-2xl">{productName}</DialogTitle>

          <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
            <span className="tabular-nums text-2xl font-bold text-foreground">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="tabular-nums text-sm text-muted-foreground line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
            {discountPct && <Badge variant="softBrand">-{discountPct}%</Badge>}
          </div>

          <DialogDescription className="mt-4">
            {product.description[locale]}
          </DialogDescription>

          {/* Specs Table */}
          <div className="mt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t.modalSpecs}
            </h3>
            <dl className="mt-2 divide-y divide-border/70 rounded-2xl border border-border/70 bg-card/55">
              {product.specs.map((spec) => (
                <div
                  key={spec.label.en}
                  className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-xs"
                >
                  <dt className="text-muted-foreground">{spec.label[locale]}</dt>
                  <dd className="text-right font-medium text-foreground">
                    {spec.value[locale]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Stock & Quick Multiples */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-2 font-medium text-[var(--text-secondary)]">
              <span
                className={`size-2 rounded-full ${
                  product.stock <= 0
                    ? 'bg-muted-foreground'
                    : product.stock <= 5
                      ? 'bg-[var(--warning)]'
                      : 'bg-[var(--success)]'
                }`}
                aria-hidden="true"
              />
              {product.stock <= 0
                ? t.outOfStock
                : product.stock <= 5
                  ? t.lowStockCount(product.stock)
                  : t.inStockCount(product.stock)}
            </span>

            {canAdd && (
              <div className="flex items-center gap-1.5">
                {QTY_PRESETS.filter((p) => p <= remainingStock).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setQty(preset)}
                    className={`tabular-nums rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition ${
                      qty === preset
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card/70 text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    ×{preset}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="mt-5 flex items-center gap-2.5 pt-1">
            <div className="flex h-11 items-center rounded-xl border border-[var(--border-strong)] bg-secondary/60 p-1">
              <button
                type="button"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                disabled={qty <= 1 || !canAdd}
                aria-label="Decrease quantity"
                className="flex size-9 items-center justify-center rounded-lg text-foreground transition hover:bg-card disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="size-3.5" />
              </button>
              <input
                type="number"
                min={1}
                max={remainingStock || 1}
                value={qty}
                onChange={(e) => {
                  const parsed = Number.parseInt(e.target.value, 10)
                  if (Number.isNaN(parsed)) return
                  setQty(Math.max(1, Math.min(remainingStock || 1, parsed)))
                }}
                aria-label={t.modalQty}
                className="tabular-nums h-9 w-10 bg-transparent text-center text-sm font-semibold text-foreground outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  setQty((prev) => Math.min(remainingStock || 1, prev + 1))
                }
                disabled={!canAdd || qty >= remainingStock}
                aria-label="Increase quantity"
                className="flex size-9 items-center justify-center rounded-lg text-foreground transition hover:bg-card disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="size-3.5" />
              </button>
            </div>

            <Button
              variant="brand"
              size="lg"
              onClick={handleAdd}
              disabled={!canAdd}
              className={`h-11 flex-1 ${justAdded ? '!bg-[var(--success)]' : ''}`}
            >
              {justAdded ? (
                <>
                  <Check className="size-4" aria-hidden="true" />
                  {t.added}
                </>
              ) : (
                <>
                  <ShoppingBag className="size-4" aria-hidden="true" />
                  {canAdd ? t.addToCart : t.outOfStock}
                </>
              )}
            </Button>

            <Button
              variant={saved ? 'outline' : 'outline'}
              size="icon"
              onClick={handleToggleWishlist}
              aria-label={saved ? t.removeWishlist : t.addWishlist}
              aria-pressed={saved}
              className={`size-11 rounded-xl ${
                saved ? 'border-brand bg-brand-soft text-brand' : ''
              }`}
            >
              <Heart className={`size-4 ${saved ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
