import { ArrowDownRight, Sparkles } from 'lucide-react'
import { usePreferences } from '@/context/PreferencesContext'

interface HeroBannerProps {
  onExplore: () => void
  heroImage: string
}

export function HeroBanner({ onExplore, heroImage }: HeroBannerProps) {
  const { t } = usePreferences()

  return (
    <section
      id="top"
      className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]"
    >
      <div className="grid items-center lg:grid-cols-12">
        <div className="relative z-10 flex flex-col items-start p-6 sm:p-10 lg:col-span-6 lg:p-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            {t.heroEyebrow}
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl sm:leading-[1.15]">
            {t.heroTitle}
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {t.heroSubtitle}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-3 text-sm font-semibold text-[var(--bg-surface)] transition hover:opacity-90 active:scale-[0.98]"
            >
              {t.heroCta}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)]">
              {t.heroSecondary}
            </span>
          </div>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-image)] lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[320px]">
          <img
            src={heroImage}
            alt="Minimalist desk setup with wireless headphones, compact mechanical keyboard, smartwatch, and ceramic cup"
            className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.03]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--bg-surface)]/40 via-transparent to-transparent lg:from-[var(--bg-surface)]/60"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  )
}
