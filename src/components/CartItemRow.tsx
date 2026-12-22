import { useEffect, useState } from 'react'
import { ImageOff, Minus, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { usePreferences } from '@/context/PreferencesContext'
import type { QuantityUpdateResult } from '@/context/CartContext'
import type { CartItem } from '@/types/shop'
import { formatCurrency } from '@/utils/format'

interface CartItemRowProps {
  item: CartItem
  onUpdateQty: (productId: number, delta: number) => QuantityUpdateResult
  onSetQty: (productId: number, quantity: number) => QuantityUpdateResult
  onRequestRemove: (item: CartItem) => void
}

export function CartItemRow({
  item,
  onUpdateQty,
  onSetQty,
  onRequestRemove,
}: CartItemRowProps) {
  const { locale, t } = usePreferences()
  const [imgError, setImgError] = useState(false)
  const [draftQty, setDraftQty] = useState(String(item.quantity))
  const productName = item.product.name[locale]
  const lineTotal = item.product.price * item.quantity

  useEffect(() => {
    setDraftQty(String(item.quantity))
  }, [item.quantity])

  const commitDraft = (raw: string) => {
    const trimmed = raw.trim()
    if (!trimmed) {
      setDraftQty(String(item.quantity))
      return
    }
    const parsed = Number.parseInt(trimmed, 10)
    if (Number.isNaN(parsed)) {
      setDraftQty(String(item.quantity))
      return
    }
    if (parsed <= 0) {
      setDraftQty(String(item.quantity))
      onRequestRemove(item)
      return
    }
    const res = onSetQty(item.product.id, parsed)
    setDraftQty(String(res.appliedQuantity))
    if (res.clampedToStock) {
      toast.info(t.stockCapToast(item.product.stock))
    }
  }

  const handleStep = (direction: -1 | 1, shiftKey: boolean) => {
    const step = shiftKey ? 5 : 1
    const delta = direction * step
    if (item.quantity + delta <= 0) {
      onRequestRemove(item)
      return
    }
    const res = onUpdateQty(item.product.id, delta)
    if (res.clampedToStock) {
      toast.info(t.stockCapToast(item.product.stock))
    }
  }

  return (
    <li className="flex gap-4 py-4">
      <div className="size-20 shrink-0 overflow-hidden rounded-2xl border border-border/70 bg-[var(--bg-image)]">
        {imgError ? (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <ImageOff className="size-5" />
          </div>
        ) : (
          <img
            src={item.product.image}
            alt={productName}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">
              {productName}
            </p>
            <p className="tabular-nums mt-0.5 text-xs text-muted-foreground">
              {formatCurrency(item.product.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestRemove(item)}
            aria-label={`${t.remove} ${productName}`}
            className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-brand-soft hover:text-brand"
          >
            <Trash2 className="size-4" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div
            className="inline-flex items-center rounded-xl border border-border/80 bg-secondary/60 p-0.5"
            title={t.qtyMultipleHint}
          >
            <button
              type="button"
              onClick={(e) => handleStep(-1, e.shiftKey)}
              aria-label={`Decrease quantity of ${productName}`}
              className="flex size-7 items-center justify-center rounded-lg text-foreground transition hover:bg-card"
            >
              <Minus className="size-3" />
            </button>
            <input
              type="number"
              min={1}
              max={item.product.stock}
              inputMode="numeric"
              value={draftQty}
              onChange={(e) => setDraftQty(e.target.value)}
              onBlur={() => commitDraft(draftQty)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.currentTarget.blur()
                }
              }}
              aria-label={`Quantity of ${productName}`}
              className="tabular-nums h-7 w-11 bg-transparent text-center text-xs font-semibold text-foreground outline-none focus-visible:rounded-md focus-visible:bg-card focus-visible:ring-1 focus-visible:ring-ring"
            />
            <button
              type="button"
              onClick={(e) => handleStep(1, e.shiftKey)}
              disabled={item.quantity >= item.product.stock}
              aria-label={`Increase quantity of ${productName}`}
              className="flex size-7 items-center justify-center rounded-lg text-foreground transition hover:bg-card disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="size-3" />
            </button>
          </div>

          <span className="tabular-nums text-sm font-bold text-foreground">
            {formatCurrency(lineTotal)}
          </span>
        </div>
      </div>
    </li>
  )
}
