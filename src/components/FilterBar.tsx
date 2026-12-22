import { LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react'
import { usePreferences } from '@/context/PreferencesContext'
import type { CategoryId, SortOption, ViewMode } from '@/types/shop'

const CATEGORY_ORDER: CategoryId[] = [
  'all',
  'audio',
  'peripherals',
  'power',
  'storage',
  'wearables',
]

const SORT_OPTIONS: SortOption[] = [
  'featured',
  'price-asc',
  'price-desc',
  'rating',
]

interface FilterBarProps {
  selectedCategory: CategoryId
  onSelectCategory: (category: CategoryId) => void
  categoryCounts: Record<CategoryId, number>
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
  inStockOnly: boolean
  onToggleInStock: () => void
  savedOnly: boolean
  onToggleSavedOnly: () => void
  viewMode: ViewMode
  onViewModeChange: (mode: ViewMode) => void
  searchQuery: string
  onClearSearch: () => void
  onResetAll: () => void
  shownCount: number
  totalCount: number
}

export function FilterBar({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  sortBy,
  onSortChange,
  inStockOnly,
  onToggleInStock,
  savedOnly,
  onToggleSavedOnly,
  viewMode,
  onViewModeChange,
  searchQuery,
  onClearSearch,
  onResetAll,
  shownCount,
  totalCount,
}: FilterBarProps) {
  const { t } = usePreferences()

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    inStockOnly ||
    savedOnly ||
    searchQuery.trim().length > 0

  return (
    <section
      id="catalog"
      className="scroll-mt-24 space-y-4"
      aria-label={t.catalogTitle}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {t.catalogTitle}
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {t.resultCount(shownCount, totalCount)}
          </p>
        </div>

        {/* Right Controls: Sort + In Stock + View Switch */}
        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)]">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={onToggleInStock}
              className="h-3.5 w-3.5 rounded accent-[var(--accent)]"
            />
            <span>{t.inStockOnly}</span>
          </label>

          <div className="relative inline-flex items-center">
            <SlidersHorizontal
              className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label={t.sortLabel}
              className="h-9 cursor-pointer appearance-none rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] pr-8 pl-8 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {t.sorts[option]}
                </option>
              ))}
            </select>
            <span
              className="pointer-events-none absolute right-3 text-[10px] text-[var(--text-muted)]"
              aria-hidden="true"
            >
              ▾
            </span>
          </div>

          <div
            className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-pressed={viewMode === 'grid'}
              aria-label={t.viewGrid}
              title={t.viewGrid}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                viewMode === 'grid'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-surface)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              aria-pressed={viewMode === 'list'}
              aria-label={t.viewList}
              title={t.viewList}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                viewMode === 'list'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-surface)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {CATEGORY_ORDER.map((category) => {
          const active = selectedCategory === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              aria-pressed={active}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition ${
                active
                  ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-surface)] shadow-sm'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>{t.categories[category]}</span>
              <span
                className={`tabular-nums rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none ${
                  active
                    ? 'bg-white/20 text-[var(--bg-surface)]'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                }`}
              >
                {categoryCounts[category] ?? 0}
              </span>
            </button>
          )
        })}
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          {searchQuery.trim() && (
            <button
              type="button"
              onClick={onClearSearch}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
            >
              <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
              <X className="h-3 w-3 text-[var(--text-muted)]" />
            </button>
          )}
          {selectedCategory !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
            >
              <span>{t.categories[selectedCategory]}</span>
              <X className="h-3 w-3 text-[var(--text-muted)]" />
            </button>
          )}
          {inStockOnly && (
            <button
              type="button"
              onClick={onToggleInStock}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
            >
              <span>{t.inStockOnly}</span>
              <X className="h-3 w-3 text-[var(--text-muted)]" />
            </button>
          )}
          {savedOnly && (
            <button
              type="button"
              onClick={onToggleSavedOnly}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent-ink)] transition hover:opacity-85"
            >
              <span>{t.savedOnly}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          <button
            type="button"
            onClick={onResetAll}
            className="text-xs font-semibold text-[var(--accent-ink)] underline-offset-4 transition hover:underline"
          >
            {t.clearFilters}
          </button>
        </div>
      )}
    </section>
  )
}
