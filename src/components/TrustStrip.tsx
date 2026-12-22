import { RotateCcw, ShieldCheck, Truck, Zap } from 'lucide-react'
import { usePreferences } from '@/context/PreferencesContext'

export function TrustStrip() {
  const { t } = usePreferences()

  const items = [
    { icon: Truck, title: t.trustShippingTitle, desc: t.trustShippingDesc },
    { icon: ShieldCheck, title: t.trustWarrantyTitle, desc: t.trustWarrantyDesc },
    { icon: Zap, title: t.trustDeliveryTitle, desc: t.trustDeliveryDesc },
    { icon: RotateCcw, title: t.trustReturnsTitle, desc: t.trustReturnsDesc },
  ]

  return (
    <section
      aria-label="Store guarantees"
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
    >
      {items.map(({ icon: Icon, title, desc }) => (
        <div
          key={title}
          className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition hover:border-[var(--border-strong)]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--text-primary)]">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {title}
            </p>
            <p className="mt-0.5 text-xs leading-snug text-[var(--text-secondary)]">
              {desc}
            </p>
          </div>
        </div>
      ))}
    </section>
  )
}
