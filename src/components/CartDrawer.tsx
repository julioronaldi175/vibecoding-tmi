import { useState, type FormEvent } from 'react'
import { ShoppingBag, Tag, Truck } from 'lucide-react'
import { toast } from 'sonner'
import { CartItemRow } from '@/components/CartItemRow'
import { ConfirmRemoveDialog } from '@/components/ConfirmRemoveDialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { useCart } from '@/context/CartContext'
import { usePreferences } from '@/context/PreferencesContext'
import type { CartItem } from '@/types/shop'
import { formatCurrency } from '@/utils/format'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  onOpenCheckout: () => void
}

export function CartDrawer({ isOpen, onClose, onOpenCheckout }: CartDrawerProps) {
  const { locale, t } = usePreferences()
  const {
    items,
    uniqueItems,
    totalItems,
    subtotal,
    discount,
    shipping,
    total,
    freeShippingRemaining,
    freeShippingProgress,
    activePromo,
    updateQuantity,
    setQuantity,
    removeItem,
    restoreItem,
    clearCart,
    applyPromoCode,
    removePromoCode,
  } = useCart()

  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState<string | null>(null)
  const [confirmState, setConfirmState] = useState<
    | { open: false }
    | { open: true; mode: 'item'; item: CartItem }
    | { open: true; mode: 'clear' }
  >({ open: false })

  const handleConfirmRemove = () => {
    if (!confirmState.open) return

    if (confirmState.mode === 'clear') {
      clearCart()
      toast.info(t.clearedCartToast)
      setConfirmState({ open: false })
      return
    }

    const removed = removeItem(confirmState.item.product.id)
    setConfirmState({ open: false })
    if (!removed) return

    toast.info(t.removedToast(removed.product.name[locale]), {
      action: {
        label: t.undo,
        onClick: () => restoreItem(removed),
      },
    })
  }

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!promoInput.trim()) return
    const res = applyPromoCode(promoInput)
    if (res.ok && res.rule) {
      setPromoError(null)
      setPromoInput('')
      toast.success(t.promoApplied(res.rule.code))
    } else if (res.reason === 'minimum' && res.rule) {
      setPromoError(t.promoMinHint(formatCurrency(res.rule.minSubtotal)))
    } else {
      setPromoError(t.promoInvalid)
    }
  }

  return (
    <>
      <Sheet open={isOpen} onOpenChange={(next) => !next && onClose()}>
        <SheetContent closeLabel={t.modalClose} className="p-0">
          <SheetHeader className="pr-14">
            <div className="flex items-center gap-2.5">
              <SheetTitle>{t.cartTitle}</SheetTitle>
              <Badge variant="secondary" className="tabular-nums">
                {totalItems}
              </Badge>
            </div>
            <SheetDescription>
              {totalItems > 0
                ? t.cartSummaryCount(uniqueItems, totalItems)
                : t.cartEmptyDesc}
            </SheetDescription>
          </SheetHeader>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 py-12 text-center">
              <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
                <ShoppingBag className="size-8" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {t.cartEmptyTitle}
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-muted-foreground">
                {t.cartEmptyDesc}
              </p>
              <Button size="pill" className="mt-6" onClick={onClose}>
                {t.browseProducts}
              </Button>
            </div>
          ) : (
            <>
              {/* Free Shipping Progress Bar */}
              <div className="border-b border-border/60 bg-secondary/45 px-6 py-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <Truck
                    className={`size-4 shrink-0 ${
                      freeShippingRemaining === 0
                        ? 'text-[var(--success)]'
                        : 'text-muted-foreground'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {freeShippingRemaining === 0
                      ? t.freeShippingUnlocked
                      : t.freeShippingRemaining(formatCurrency(freeShippingRemaining))}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      freeShippingRemaining === 0
                        ? 'bg-[var(--success)]'
                        : 'bg-brand'
                    }`}
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto px-6">
                <ul className="divide-y divide-border/70">
                  {items.map((item) => (
                    <CartItemRow
                      key={item.product.id}
                      item={item}
                      onUpdateQty={updateQuantity}
                      onSetQty={setQuantity}
                      onRequestRemove={(target) =>
                        setConfirmState({ open: true, mode: 'item', item: target })
                      }
                    />
                  ))}
                </ul>
                <p className="pb-4 text-[11px] text-muted-foreground">
                  {t.qtyMultipleHint}
                </p>
              </div>

              {/* Summary Footer */}
              <div className="space-y-4 border-t border-border/70 bg-card/55 px-6 py-5 backdrop-blur-md">
                {activePromo ? (
                  <div className="flex items-center justify-between rounded-xl border border-[var(--success)]/30 bg-[var(--success-soft)] px-3.5 py-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--success)]">
                      <Tag className="size-3.5" aria-hidden="true" />
                      {activePromo.code} · {activePromo.label[locale]}
                    </span>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      className="font-semibold text-muted-foreground hover:text-foreground"
                    >
                      {t.promoRemove}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePromoSubmit} className="space-y-1.5">
                    <div className="flex gap-2">
                      <Input
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value)
                          if (promoError) setPromoError(null)
                        }}
                        placeholder={t.promoPlaceholder}
                        aria-label={t.promoPlaceholder}
                        className="h-9 flex-1 text-xs"
                      />
                      <Button type="submit" variant="outline" size="sm" className="h-9">
                        {t.promoApply}
                      </Button>
                    </div>
                    {promoError && (
                      <p className="text-xs text-[var(--brand-ink)]">{promoError}</p>
                    )}
                  </form>
                )}

                <dl className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <dt>{t.subtotal}</dt>
                    <dd className="tabular-nums">{formatCurrency(subtotal)}</dd>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[var(--success)]">
                      <dt>{t.discount}</dt>
                      <dd className="tabular-nums">-{formatCurrency(discount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-muted-foreground">
                    <dt>{t.shipping}</dt>
                    <dd className="tabular-nums">
                      {shipping === 0 ? (
                        <span className="font-semibold text-[var(--success)]">
                          {t.free}
                        </span>
                      ) : (
                        formatCurrency(shipping)
                      )}
                    </dd>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between text-base font-bold text-foreground">
                    <dt>{t.total}</dt>
                    <dd className="tabular-nums">{formatCurrency(total)}</dd>
                  </div>
                </dl>

                <div className="space-y-2.5">
                  <Button
                    variant="brand"
                    size="lg"
                    className="w-full"
                    onClick={onOpenCheckout}
                  >
                    {t.checkout}
                  </Button>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setConfirmState({ open: true, mode: 'clear' })}
                      className="text-xs font-medium text-muted-foreground transition hover:text-[var(--brand-ink)]"
                    >
                      {t.clearCart}
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <ConfirmRemoveDialog
        open={confirmState.open}
        mode={confirmState.open ? confirmState.mode : 'item'}
        item={confirmState.open && confirmState.mode === 'item' ? confirmState.item : null}
        totalItems={totalItems}
        onOpenChange={(open) => {
          if (!open) setConfirmState({ open: false })
        }}
        onConfirm={handleConfirmRemove}
      />
    </>
  )
}
