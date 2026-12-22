import { useEffect, useRef } from 'react'
import { Heart, Moon, Search, ShoppingBag, Sun, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCart } from '@/context/CartContext'
import { usePreferences } from '@/context/PreferencesContext'
import { useWishlist } from '@/context/WishlistContext'

interface HeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  matchCount: number
  savedOnly: boolean
  onToggleSavedOnly: () => void
  onOpenCart: () => void
}

export function Header({
  searchQuery,
  onSearchChange,
  matchCount,
  savedOnly,
  onToggleSavedOnly,
  onOpenCart,
}: HeaderProps) {
  const { totalItems, lastAddedAt } = useCart()
  const { count: wishlistCount } = useWishlist()
  const { theme, toggleTheme, toggleLocale, t } = usePreferences()
  const desktopSearchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        event.preventDefault()
        desktopSearchRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])

  const isSearching = searchQuery.trim().length > 0

  return (
    <header className="glass-header sticky top-0 z-40 border-b border-border/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-3 sm:gap-5">
          {/* Brand Logo */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-3 rounded-xl py-1 transition hover:opacity-85"
          >
            <span className="flex size-9.5 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3 4 9v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z" />
                <path d="m9 14 3-3 3 3" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-base font-bold tracking-tight text-foreground">
                {t.brandName}
              </span>
              <span className="mt-1 text-[11px] font-medium tracking-wide text-muted-foreground">
                {t.brandTagline}
              </span>
            </span>
          </a>

          {/* Desktop Search Box */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              ref={desktopSearchRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="h-10 rounded-full bg-secondary/65 pr-24 pl-10"
            />
            {isSearching ? (
              <div className="absolute top-1/2 right-2.5 flex -translate-y-1/2 items-center gap-1.5">
                <span className="tabular-nums rounded-full bg-card px-2 py-0.5 text-[10px] font-semibold text-muted-foreground shadow-2xs">
                  {t.searchMatchCount(matchCount)}
                </span>
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label={t.searchClear}
                  className="flex size-6 items-center justify-center rounded-full text-muted-foreground transition hover:bg-border/70 hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            ) : (
              <kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                {t.searchHint}
              </kbd>
            )}
          </div>

          {/* Right Action Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLocale}
              className="h-9 rounded-full px-3 text-xs"
            >
              {t.langToggle}
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark' ? t.themeToggleLight : t.themeToggleDark
              }
              title={theme === 'dark' ? t.themeToggleLight : t.themeToggleDark}
            >
              {theme === 'dark' ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={onToggleSavedOnly}
              aria-pressed={savedOnly}
              aria-label={t.wishlistLabel}
              title={t.wishlistLabel}
              className={`relative ${
                savedOnly
                  ? 'border-brand bg-brand-soft text-brand hover:bg-brand-soft'
                  : ''
              }`}
            >
              <Heart className={`size-4 ${savedOnly ? 'fill-current' : ''}`} />
              {wishlistCount > 0 && (
                <span className="tabular-nums absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                  {wishlistCount}
                </span>
              )}
            </Button>

            <Button
              variant="brand"
              size="pill"
              onClick={onOpenCart}
              aria-label={t.cartAriaLabel(totalItems)}
              className="h-9 px-3.5 sm:px-4"
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t.cartLabel}</span>
              <span
                key={lastAddedAt}
                className={`tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-brand ${
                  lastAddedAt > 0 ? 'animate-badge-bump' : ''
                }`}
              >
                {totalItems}
              </span>
            </Button>
          </div>
        </div>

        {/* Mobile Search Row */}
        <div className="relative pb-3.5 md:hidden">
          <Search
            className="pointer-events-none absolute top-[calc(50%-7px)] left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            className="h-10 rounded-full bg-secondary/65 pr-24 pl-10"
          />
          {isSearching && (
            <div className="absolute top-[calc(50%-7px)] right-2.5 flex -translate-y-1/2 items-center gap-1">
              <span className="tabular-nums rounded-full bg-card px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                {t.searchMatchCount(matchCount)}
              </span>
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label={t.searchClear}
                className="flex size-6 items-center justify-center rounded-full text-muted-foreground hover:bg-border/70 hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
