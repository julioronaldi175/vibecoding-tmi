import { AlertTriangle, RotateCcw, SearchX } from 'lucide-react'
import { usePreferences } from '@/context/PreferencesContext'

interface EmptyStateProps {
  mode: 'empty' | 'error'
  onAction: () => void
}

export function EmptyState({ mode, onAction }: EmptyStateProps) {
  const { t } = usePreferences()
  const isError = mode === 'error'
  const Icon = isError ? AlertTriangle : SearchX

  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-16 text-center">
      <div
        className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${
          isError
            ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
            : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
        }`}
      >
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
        {isError ? t.errorTitle : t.emptyTitle}
      </h3>
      <p className="mt-1.5 max-w-sm text-sm text-[var(--text-secondary)]">
        {isError ? t.errorDesc : t.emptyDesc}
      </p>
      <button
        type="button"
        onClick={onAction}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-surface)] transition hover:opacity-90"
      >
        {isError && <RotateCcw className="h-4 w-4" aria-hidden="true" />}
        {isError ? t.retry : t.clearFilters}
      </button>
    </div>
  )
}
