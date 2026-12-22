import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchProducts } from '@/services/shopService'
import type { Product } from '@/types/shop'

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const load = useCallback(async (simulateError = false) => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setIsLoading(true)
    setError(null)

    try {
      const data = await fetchProducts({
        signal: controller.signal,
        simulateError,
        delayMs: 420,
      })
      if (!controller.signal.aborted) {
        setProducts(data)
        setIsLoading(false)
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return
      setError(err instanceof Error ? err.message : 'Unknown error')
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void load(false)
    return () => {
      abortRef.current?.abort()
    }
  }, [load])

  return { products, isLoading, error, reload: load }
}
