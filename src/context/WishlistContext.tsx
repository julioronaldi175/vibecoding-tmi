import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'

interface WishlistContextValue {
  ids: number[]
  count: number
  isSaved: (productId: number) => boolean
  toggleSaved: (productId: number) => boolean
}

const WishlistContext = createContext<WishlistContextValue | null>(null)

const EMPTY_IDS: number[] = []

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useLocalStorage<number[]>('atelier-wishlist-v1', EMPTY_IDS)

  const isSaved = useCallback((productId: number) => ids.includes(productId), [ids])

  const toggleSaved = useCallback(
    (productId: number): boolean => {
      const exists = ids.includes(productId)
      setIds((prev) =>
        prev.includes(productId)
          ? prev.filter((id) => id !== productId)
          : [...prev, productId]
      )
      return !exists
    },
    [ids, setIds]
  )

  const value = useMemo<WishlistContextValue>(
    () => ({
      ids,
      count: ids.length,
      isSaved,
      toggleSaved,
    }),
    [ids, isSaved, toggleSaved]
  )

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext)
  if (!ctx) {
    throw new Error('useWishlist must be used within WishlistProvider')
  }
  return ctx
}
