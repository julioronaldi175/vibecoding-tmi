import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Locale } from '@/types/shop'
import { uiCopy } from '@/utils/i18n'

type Theme = 'light' | 'dark'

interface PreferencesContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
  theme: Theme
  toggleTheme: () => void
  t: (typeof uiCopy)['zh-TW']
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null)

function readStoredLocale(): Locale {
  try {
    const raw = window.localStorage.getItem('atelier-locale')
    return raw === 'en' ? 'en' : 'zh-TW'
  } catch {
    return 'zh-TW'
  }
}

function readStoredTheme(): Theme {
  try {
    const raw = window.localStorage.getItem('atelier-theme')
    if (raw === 'dark' || raw === 'light') return raw
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark'
  } catch {
    // Fallback to light
  }
  return 'light'
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale)
  const [theme, setTheme] = useState<Theme>(readStoredTheme)

  useEffect(() => {
    document.documentElement.lang = locale
    try {
      window.localStorage.setItem('atelier-locale', locale)
    } catch {
      // Ignore storage errors
    }
  }, [locale])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      window.localStorage.setItem('atelier-theme', theme)
    } catch {
      // Ignore storage errors
    }
  }, [theme])

  const setLocale = useCallback((next: Locale) => setLocaleState(next), [])
  const toggleLocale = useCallback(
    () => setLocaleState((prev) => (prev === 'zh-TW' ? 'en' : 'zh-TW')),
    []
  )
  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light')),
    []
  )

  const value = useMemo<PreferencesContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      theme,
      toggleTheme,
      t: uiCopy[locale],
    }),
    [locale, setLocale, toggleLocale, theme, toggleTheme]
  )

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  )
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext)
  if (!ctx) {
    throw new Error('usePreferences must be used within PreferencesProvider')
  }
  return ctx
}
