import { useEffect, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  Smartphone,
  Store,
  Truck,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { useCart } from '@/context/CartContext'
import { usePreferences } from '@/context/PreferencesContext'
import { submitOrder } from '@/services/shopService'
import type {
  CheckoutFormData,
  CheckoutStatus,
  OrderConfirmation,
  PaymentMethod,
  ShippingMethod,
} from '@/types/shop'
import { formatCurrency } from '@/utils/format'

interface CheckoutDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onOrderComplete: () => void
}

type FormErrors = Partial<Record<keyof CheckoutFormData, string>>

const INITIAL_FORM: CheckoutFormData = {
  fullName: '',
  phone: '',
  email: '',
  shippingMethod: 'home',
  address: '',
  paymentMethod: 'card',
}

export function CheckoutDialog({
  open,
  onOpenChange,
  onOrderComplete,
}: CheckoutDialogProps) {
  const { locale, t } = usePreferences()
  const { items, uniqueItems, totalItems, subtotal, discount, shipping, total, clearCart } =
    useCart()

  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<CheckoutStatus>('idle')
  const [orderInfo, setOrderInfo] = useState<OrderConfirmation | null>(null)
  const [simulateFail, setSimulateFail] = useState(false)

  useEffect(() => {
    if (!open && status === 'success') {
      setStatus('idle')
      setOrderInfo(null)
      setForm(INITIAL_FORM)
      setErrors({})
      setSimulateFail(false)
    }
    if (!open && status === 'error') {
      setStatus('idle')
    }
  }, [open, status])

  const updateField = <K extends keyof CheckoutFormData>(
    key: K,
    value: CheckoutFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  const validate = (): boolean => {
    const next: FormErrors = {}
    if (!form.fullName.trim()) {
      next.fullName = t.validationNameRequired
    }
    if (!form.phone.trim()) {
      next.phone = t.validationPhoneRequired
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(form.email.trim())) {
      next.email = t.validationEmailInvalid
    }
    if (!form.address.trim()) {
      next.address = t.validationAddressRequired
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'submitting' || items.length === 0) return
    if (!validate()) return

    setStatus('submitting')
    try {
      const confirmation = await submitOrder({
        total,
        itemCount: totalItems,
        customer: form,
        simulateError: simulateFail,
      })
      setOrderInfo(confirmation)
      setStatus('success')
      clearCart()
      toast.success(t.orderSuccessTitle, {
        description: `${t.orderNumber}: ${confirmation.orderId}`,
      })
    } catch {
      setStatus('error')
      toast.error(t.checkoutError)
    }
  }

  const shippingLabel = (method: ShippingMethod) =>
    method === 'home' ? t.shippingHome : t.shippingStore

  const paymentLabel = (method: PaymentMethod) => {
    if (method === 'card') return t.paymentCard
    if (method === 'linepay') return t.paymentLinePay
    return t.paymentCod
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (status === 'submitting') return
        onOpenChange(next)
      }}
    >
      <DialogContent
        closeLabel={t.modalClose}
        className="max-h-[90vh] max-w-2xl overflow-y-auto p-6 sm:p-8"
      >
        {status === 'success' && orderInfo ? (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-[var(--success-soft)] text-[var(--success)]">
              <CheckCircle2 className="size-9" aria-hidden="true" />
            </div>
            <DialogHeader className="items-center text-center">
              <DialogTitle className="text-2xl">{t.orderSuccessTitle}</DialogTitle>
              <DialogDescription className="max-w-sm">
                {t.orderSuccessDesc}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-6 w-full max-w-md space-y-2.5 rounded-2xl border border-border/70 bg-card/65 p-5 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">{t.orderNumber}</span>
                <span className="font-mono font-semibold text-foreground">
                  {orderInfo.orderId}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">{t.orderRecipient}</span>
                <span className="font-medium text-foreground">
                  {orderInfo.customerName}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">{t.orderShipping}</span>
                <span className="font-medium text-foreground">
                  {shippingLabel(orderInfo.shippingMethod)}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">{t.orderPayment}</span>
                <span className="font-medium text-foreground">
                  {paymentLabel(orderInfo.paymentMethod)}
                </span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">
                  {t.orderItemsCount(orderInfo.itemCount)}
                </span>
                <span className="tabular-nums text-base font-bold text-foreground">
                  {formatCurrency(orderInfo.total)}
                </span>
              </div>
            </div>

            <Button
              size="lg"
              className="mt-7 w-full max-w-md rounded-xl"
              onClick={() => {
                onOpenChange(false)
                onOrderComplete()
              }}
            >
              {t.continueShopping}
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader className="pr-8">
              <DialogTitle>{t.checkoutDialogTitle}</DialogTitle>
              <DialogDescription>{t.checkoutDialogDesc}</DialogDescription>
            </DialogHeader>

            <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-6">
              {/* Order Summary Card */}
              <div className="rounded-2xl border border-border/70 bg-card/60 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 pb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.checkoutSummaryTitle}
                  </span>
                  <span className="tabular-nums text-xs font-medium text-muted-foreground">
                    {t.cartSummaryCount(uniqueItems, totalItems)}
                  </span>
                </div>
                <ul className="max-h-36 space-y-2.5 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <li
                      key={item.product.id}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <img
                          src={item.product.image}
                          alt={item.product.name[locale]}
                          className="size-10 shrink-0 rounded-lg border border-border/60 object-cover"
                        />
                        <span className="truncate font-medium text-foreground">
                          {item.product.name[locale]}
                        </span>
                        <span className="tabular-nums shrink-0 text-xs text-muted-foreground">
                          × {item.quantity}
                        </span>
                      </div>
                      <span className="tabular-nums shrink-0 font-semibold text-foreground">
                        {formatCurrency(item.product.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <Separator className="my-3" />
                <dl className="space-y-1 text-xs sm:text-sm">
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
                  <div className="flex justify-between pt-1.5 text-base font-bold text-foreground">
                    <dt>{t.total}</dt>
                    <dd className="tabular-nums">{formatCurrency(total)}</dd>
                  </div>
                </dl>
              </div>

              {/* Recipient Details */}
              <div className="space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.checkoutSectionRecipient}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="checkout-name">{t.fieldFullName}</Label>
                    <Input
                      id="checkout-name"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder={t.fieldFullNamePlaceholder}
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-[var(--brand-ink)]">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="checkout-phone">{t.fieldPhone}</Label>
                    <Input
                      id="checkout-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder={t.fieldPhonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && (
                      <p className="text-xs text-[var(--brand-ink)]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="checkout-email">{t.fieldEmail}</Label>
                  <Input
                    id="checkout-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder={t.fieldEmailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <p className="text-xs text-[var(--brand-ink)]">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Shipping Method */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.checkoutSectionShipping}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      id: 'home' as const,
                      title: t.shippingHome,
                      desc: t.shippingHomeDesc,
                      icon: Truck,
                    },
                    {
                      id: 'store' as const,
                      title: t.shippingStore,
                      desc: t.shippingStoreDesc,
                      icon: Store,
                    },
                  ].map(({ id, title, desc, icon: Icon }) => {
                    const active = form.shippingMethod === id
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => updateField('shippingMethod', id)}
                        aria-pressed={active}
                        className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                          active
                            ? 'border-brand bg-brand-soft/60 shadow-2xs'
                            : 'border-border/80 bg-card/60 hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <Icon
                          className={`mt-0.5 size-4 shrink-0 ${
                            active ? 'text-brand' : 'text-muted-foreground'
                          }`}
                          aria-hidden="true"
                        />
                        <span>
                          <span className="block text-sm font-semibold text-foreground">
                            {title}
                          </span>
                          <span className="mt-0.5 block text-xs text-muted-foreground">
                            {desc}
                          </span>
                        </span>
                      </button>
                    )
                  })}
                </div>

                <div className="space-y-1.5 pt-1">
                  <Label htmlFor="checkout-address">{t.fieldAddress}</Label>
                  <Input
                    id="checkout-address"
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder={t.fieldAddressPlaceholder}
                    aria-invalid={Boolean(errors.address)}
                  />
                  {errors.address && (
                    <p className="text-xs text-[var(--brand-ink)]">{errors.address}</p>
                  )}
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.checkoutSectionPayment}
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {[
                    { id: 'card' as const, label: t.paymentCard, icon: CreditCard },
                    { id: 'linepay' as const, label: t.paymentLinePay, icon: Smartphone },
                    { id: 'cod' as const, label: t.paymentCod, icon: Banknote },
                  ].map(({ id, label, icon: Icon }) => {
                    const active = form.paymentMethod === id
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => updateField('paymentMethod', id)}
                        aria-pressed={active}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                          active
                            ? 'border-brand bg-brand-soft/60 text-[var(--brand-ink)]'
                            : 'border-border/80 bg-card/60 text-muted-foreground hover:border-[var(--border-strong)] hover:text-foreground'
                        }`}
                      >
                        <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>{label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Error Banner */}
              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-brand/30 bg-brand-soft px-4 py-3 text-xs text-[var(--brand-ink)]"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>{t.checkoutError}</span>
                </div>
              )}

              {/* Submit Footer */}
              <div className="space-y-3 pt-1">
                <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={status === 'submitting'}
                    onClick={() => onOpenChange(false)}
                  >
                    {t.cancel}
                  </Button>
                  <Button
                    type="submit"
                    variant="brand"
                    size="lg"
                    disabled={status === 'submitting'}
                    className="sm:min-w-52"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        {t.checkingOut}
                      </>
                    ) : status === 'error' ? (
                      t.retry
                    ) : (
                      t.confirmOrderBtn(formatCurrency(total))
                    )}
                  </Button>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={simulateFail}
                    onChange={(e) => setSimulateFail(e.target.checked)}
                    className="size-3 rounded accent-[var(--brand)]"
                  />
                  <span>{t.simulateCheckoutFail}</span>
                </label>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
