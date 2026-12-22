import { describe, expect, it } from 'vitest'
import { cartReducer, type CartState } from '@/context/CartContext'
import { PRODUCTS } from '@/data/products'
import { formatCurrency, getDiscountPercent } from '@/utils/format'

const emptyCart: CartState = { items: [], promoCode: null, lastAddedAt: 0 }

describe('format utilities', () => {
  it('formats NT$ currency with thousands separators', () => {
    expect(formatCurrency(2999)).toBe('NT$ 2,999')
    expect(formatCurrency(0)).toBe('NT$ 0')
    expect(formatCurrency(12345)).toBe('NT$ 12,345')
  })

  it('computes discount percentage accurately', () => {
    expect(getDiscountPercent(2999, 3690)).toBe(19)
    expect(getDiscountPercent(1000, 1000)).toBeNull()
    expect(getDiscountPercent(1000, undefined)).toBeNull()
  })
})

describe('cartReducer', () => {
  const earbuds = PRODUCTS[0] // stock 18
  const watch = PRODUCTS[1] // stock 4

  it('adds a new product and increments quantity on duplicate add', () => {
    let state = cartReducer(emptyCart, { type: 'ADD', product: earbuds, quantity: 1 })
    expect(state.items).toHaveLength(1)
    expect(state.items[0].quantity).toBe(1)

    state = cartReducer(state, { type: 'ADD', product: earbuds, quantity: 2 })
    expect(state.items).toHaveLength(1)
    expect(state.items[0].quantity).toBe(3)
  })

  it('sets quantity directly by multiples and clamps to stock', () => {
    let state = cartReducer(emptyCart, { type: 'ADD', product: earbuds, quantity: 1 })
    state = cartReducer(state, { type: 'SET_QTY', productId: earbuds.id, quantity: 5 })
    expect(state.items[0].quantity).toBe(5)

    state = cartReducer(state, { type: 'SET_QTY', productId: earbuds.id, quantity: 99 })
    expect(state.items[0].quantity).toBe(earbuds.stock)

    state = cartReducer(state, { type: 'SET_QTY', productId: earbuds.id, quantity: 0 })
    expect(state.items).toHaveLength(0)
  })

  it('clamps quantity to available stock on add and update', () => {
    let state = cartReducer(emptyCart, { type: 'ADD', product: watch, quantity: 10 })
    expect(state.items[0].quantity).toBe(watch.stock)

    state = cartReducer(state, { type: 'UPDATE_QTY', productId: watch.id, delta: 5 })
    expect(state.items[0].quantity).toBe(watch.stock)
  })

  it('removes item when quantity drops to 0 or below', () => {
    let state = cartReducer(emptyCart, { type: 'ADD', product: earbuds, quantity: 1 })
    state = cartReducer(state, { type: 'UPDATE_QTY', productId: earbuds.id, delta: -1 })
    expect(state.items).toHaveLength(0)
  })

  it('restores a removed item and clears cart along with promo code', () => {
    let state = cartReducer(emptyCart, { type: 'ADD', product: earbuds, quantity: 2 })
    state = cartReducer(state, { type: 'SET_PROMO', code: 'SAVE10' })

    const removed = state.items[0]
    state = cartReducer(state, { type: 'REMOVE', productId: earbuds.id })
    expect(state.items).toHaveLength(0)

    state = cartReducer(state, { type: 'RESTORE', item: removed })
    expect(state.items).toHaveLength(1)
    expect(state.items[0].quantity).toBe(2)

    state = cartReducer(state, { type: 'CLEAR' })
    expect(state.items).toHaveLength(0)
    expect(state.promoCode).toBeNull()
  })
})
