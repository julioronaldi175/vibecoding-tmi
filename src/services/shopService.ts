import { PRODUCTS } from '@/data/products'
import type {
  CheckoutFormData,
  OrderConfirmation,
  Product,
} from '@/types/shop'
import { generateOrderId } from '@/utils/format'

function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      resolve()
    }, ms)

    if (signal) {
      signal.addEventListener(
        'abort',
        () => {
          window.clearTimeout(timer)
          reject(new DOMException('Request aborted', 'AbortError'))
        },
        { once: true }
      )
    }
  })
}

export interface FetchProductsOptions {
  signal?: AbortSignal
  simulateError?: boolean
  delayMs?: number
}

export async function fetchProducts(
  options: FetchProductsOptions = {}
): Promise<Product[]> {
  const { signal, simulateError = false, delayMs = 450 } = options
  await wait(delayMs, signal)

  if (simulateError) {
    throw new Error('Failed to load product catalog')
  }

  return PRODUCTS
}

export interface SubmitOrderPayload {
  total: number
  itemCount: number
  customer: CheckoutFormData
  simulateError?: boolean
}

export async function submitOrder(
  payload: SubmitOrderPayload
): Promise<OrderConfirmation> {
  await wait(1000)

  if (payload.simulateError) {
    throw new Error('Payment authorization failed')
  }

  return {
    orderId: generateOrderId(),
    total: payload.total,
    itemCount: payload.itemCount,
    customerName: payload.customer.fullName,
    shippingMethod: payload.customer.shippingMethod,
    paymentMethod: payload.customer.paymentMethod,
    createdAt: new Date().toISOString(),
  }
}
