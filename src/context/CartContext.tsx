import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'
import { PROMO_CODES } from '@/data/products'
import type { CartItem, Product, PromoCodeRule } from '@/types/shop'
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '@/utils/i18n'

const CART_STORAGE_KEY = 'atelier-cart-v1'
const PROMO_STORAGE_KEY = 'atelier-promo-v1'

export interface CartState {
  items: CartItem[]
  promoCode: string | null
  lastAddedAt: number
}

export type CartAction =
  | { type: 'ADD'; product: Product; quantity: number }
  | { type: 'SET_QTY'; productId: number; quantity: number }
  | { type: 'UPDATE_QTY'; productId: number; delta: number }
  | { type: 'REMOVE'; productId: number }
  | { type: 'RESTORE'; item: CartItem }
  | { type: 'CLEAR' }
  | { type: 'SET_PROMO'; code: string | null }

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find((i) => i.product.id === action.product.id)
      const clampedAdd = Math.max(1, action.quantity)
      if (existing) {
        const nextQty = Math.min(
          action.product.stock,
          existing.quantity + clampedAdd
        )
        return {
          ...state,
          lastAddedAt: Date.now(),
          items: state.items.map((item) =>
            item.product.id === action.product.id
              ? { ...item, quantity: nextQty }
              : item
          ),
        }
      }
      return {
        ...state,
        lastAddedAt: Date.now(),
        items: [
          ...state.items,
          {
            product: action.product,
            quantity: Math.min(action.product.stock, clampedAdd),
          },
        ],
      }
    }

    case 'SET_QTY': {
      if (action.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.product.id !== action.productId),
        }
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.product.id === action.productId
            ? { ...item, quantity: Math.min(item.product.stock, action.quantity) }
            : item
        ),
      }
    }

    case 'UPDATE_QTY': {
      const target = state.items.find((i) => i.product.id === action.productId)
      if (!target) return state
      const nextQty = target.quantity + action.delta
      if (nextQty <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.product.id !== action.productId),
        }
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.product.id === action.productId
            ? { ...item, quantity: Math.min(item.product.stock, nextQty) }
            : item
        ),
      }
    }

    case 'REMOVE':
      return {
        ...state,
        items: state.items.filter((i) => i.product.id !== action.productId),
      }

    case 'RESTORE': {
      const exists = state.items.some(
        (i) => i.product.id === action.item.product.id
      )
      if (exists) return state
      return {
        ...state,
        items: [...state.items, action.item],
      }
    }

    case 'CLEAR':
      return { ...state, items: [], promoCode: null }

    case 'SET_PROMO':
      return { ...state, promoCode: action.code }

    default:
      return state
  }
}

function loadInitialCart(): CartState {
  try {
    const rawItems = window.localStorage.getItem(CART_STORAGE_KEY)
    const rawPromo = window.localStorage.getItem(PROMO_STORAGE_KEY)
    const parsed = rawItems ? JSON.parse(rawItems) : []
    const validItems: CartItem[] = Array.isArray(parsed)
      ? parsed.filter(
          (entry): entry is CartItem =>
            Boolean(entry) &&
            typeof entry.quantity === 'number' &&
            entry.quantity > 0 &&
            entry.product &&
            typeof entry.product.id === 'number' &&
            typeof entry.product.price === 'number'
        )
      : []

    return {
      items: validItems,
      promoCode: rawPromo && PROMO_CODES.some((p) => p.code === rawPromo) ? rawPromo : null,
      lastAddedAt: 0,
    }
  } catch {
    return { items: [], promoCode: null, lastAddedAt: 0 }
  }
}

export interface PromoApplyResult {
  ok: boolean
  reason?: 'invalid' | 'minimum'
  rule?: PromoCodeRule
}

export interface QuantityUpdateResult {
  appliedQuantity: number
  clampedToStock: boolean
}

interface CartContextValue {
  items: CartItem[]
  uniqueItems: number
  totalItems: number
  subtotal: number
  discount: number
  shipping: number
  total: number
  freeShippingRemaining: number
  freeShippingProgress: number
  activePromo: PromoCodeRule | null
  lastAddedAt: number
  getItemQuantity: (productId: number) => number
  addToCart: (product: Product, quantity?: number) => QuantityUpdateResult
  setQuantity: (productId: number, quantity: number) => QuantityUpdateResult
  updateQuantity: (productId: number, delta: number) => QuantityUpdateResult
  removeItem: (productId: number) => CartItem | undefined
  restoreItem: (item: CartItem) => void
  clearCart: () => void
  applyPromoCode: (rawCode: string) => PromoApplyResult
  removePromoCode: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialCart)

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items))
      if (state.promoCode) {
        window.localStorage.setItem(PROMO_STORAGE_KEY, state.promoCode)
      } else {
        window.localStorage.removeItem(PROMO_STORAGE_KEY)
      }
    } catch {
      // Ignore quota / privacy errors
    }
  }, [state.items, state.promoCode])

  const derived = useMemo(() => {
    const uniqueItems = state.items.length
    const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = state.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )

    const matchedPromo = state.promoCode
      ? PROMO_CODES.find((p) => p.code === state.promoCode) ?? null
      : null

    const activePromo =
      matchedPromo && subtotal >= matchedPromo.minSubtotal ? matchedPromo : null

    const discount = activePromo
      ? Math.round((subtotal * activePromo.percentOff) / 100)
      : 0

    const discountedSubtotal = Math.max(0, subtotal - discount)
    const shipping =
      totalItems === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_FEE

    const total = discountedSubtotal + shipping
    const freeShippingRemaining = Math.max(
      0,
      FREE_SHIPPING_THRESHOLD - discountedSubtotal
    )
    const freeShippingProgress = Math.min(
      100,
      Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
    )

    return {
      uniqueItems,
      totalItems,
      subtotal,
      discount,
      shipping,
      total,
      freeShippingRemaining,
      freeShippingProgress,
      activePromo,
    }
  }, [state.items, state.promoCode])

  const getItemQuantity = useCallback(
    (productId: number) =>
      state.items.find((item) => item.product.id === productId)?.quantity ?? 0,
    [state.items]
  )

  const addToCart = useCallback(
    (product: Product, quantity = 1): QuantityUpdateResult => {
      if (product.stock <= 0) {
        return { appliedQuantity: 0, clampedToStock: true }
      }
      const requestedAdd = Math.max(1, Math.floor(quantity))
      const existingQty =
        state.items.find((item) => item.product.id === product.id)?.quantity ?? 0
      const desiredTotal = existingQty + requestedAdd
      const appliedQuantity = Math.min(product.stock, desiredTotal)
      dispatch({ type: 'ADD', product, quantity: requestedAdd })
      return {
        appliedQuantity,
        clampedToStock: desiredTotal > product.stock,
      }
    },
    [state.items]
  )

  const setQuantity = useCallback(
    (productId: number, quantity: number): QuantityUpdateResult => {
      const target = state.items.find((item) => item.product.id === productId)
      if (!target) {
        return { appliedQuantity: 0, clampedToStock: false }
      }
      const normalized = Math.floor(quantity)
      if (!Number.isFinite(normalized) || normalized <= 0) {
        dispatch({ type: 'SET_QTY', productId, quantity: 0 })
        return { appliedQuantity: 0, clampedToStock: false }
      }
      const appliedQuantity = Math.min(target.product.stock, normalized)
      dispatch({ type: 'SET_QTY', productId, quantity: appliedQuantity })
      return {
        appliedQuantity,
        clampedToStock: normalized > target.product.stock,
      }
    },
    [state.items]
  )

  const updateQuantity = useCallback(
    (productId: number, delta: number): QuantityUpdateResult => {
      const target = state.items.find((item) => item.product.id === productId)
      if (!target) {
        return { appliedQuantity: 0, clampedToStock: false }
      }
      const nextRaw = target.quantity + Math.trunc(delta)
      if (nextRaw <= 0) {
        dispatch({ type: 'UPDATE_QTY', productId, delta })
        return { appliedQuantity: 0, clampedToStock: false }
      }
      const appliedQuantity = Math.min(target.product.stock, nextRaw)
      dispatch({ type: 'UPDATE_QTY', productId, delta })
      return {
        appliedQuantity,
        clampedToStock: nextRaw > target.product.stock,
      }
    },
    [state.items]
  )

  const removeItem = useCallback(
    (productId: number): CartItem | undefined => {
      const removed = state.items.find((item) => item.product.id === productId)
      if (removed) {
        dispatch({ type: 'REMOVE', productId })
      }
      return removed
    },
    [state.items]
  )

  const restoreItem = useCallback((item: CartItem) => {
    dispatch({ type: 'RESTORE', item })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  const applyPromoCode = useCallback(
    (rawCode: string): PromoApplyResult => {
      const normalized = rawCode.trim().toUpperCase()
      const rule = PROMO_CODES.find((p) => p.code === normalized)
      if (!rule) return { ok: false, reason: 'invalid' }
      if (derived.subtotal < rule.minSubtotal) {
        return { ok: false, reason: 'minimum', rule }
      }
      dispatch({ type: 'SET_PROMO', code: rule.code })
      return { ok: true, rule }
    },
    [derived.subtotal]
  )

  const removePromoCode = useCallback(() => {
    dispatch({ type: 'SET_PROMO', code: null })
  }, [])

  const value = useMemo<CartContextValue>(
    () => ({
      items: state.items,
      lastAddedAt: state.lastAddedAt,
      ...derived,
      getItemQuantity,
      addToCart,
      setQuantity,
      updateQuantity,
      removeItem,
      restoreItem,
      clearCart,
      applyPromoCode,
      removePromoCode,
    }),
    [
      state.items,
      state.lastAddedAt,
      derived,
      getItemQuantity,
      addToCart,
      setQuantity,
      updateQuantity,
      removeItem,
      restoreItem,
      clearCart,
      applyPromoCode,
      removePromoCode,
    ]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider')
  }
  return ctx
}
