export type Locale = 'zh-TW' | 'en'

export type CategoryId =
  | 'all'
  | 'audio'
  | 'wearables'
  | 'peripherals'
  | 'power'
  | 'storage'

export type ProductBadge = 'bestseller' | 'new' | 'sale' | 'lowStock'

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating'

export type ViewMode = 'grid' | 'list'

export interface LocalizedText {
  'zh-TW': string
  en: string
}

export interface ProductSpec {
  label: LocalizedText
  value: LocalizedText
}

export interface Product {
  id: number
  slug: string
  name: LocalizedText
  shortDesc: LocalizedText
  description: LocalizedText
  category: Exclude<CategoryId, 'all'>
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  stock: number
  image: string
  badge?: ProductBadge
  specs: ProductSpec[]
  featuredRank: number
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface PromoCodeRule {
  code: string
  percentOff: number
  minSubtotal: number
  label: LocalizedText
}

export type CheckoutStatus = 'idle' | 'submitting' | 'success' | 'error'

export type ShippingMethod = 'home' | 'store'

export type PaymentMethod = 'card' | 'linepay' | 'cod'

export interface CheckoutFormData {
  fullName: string
  phone: string
  email: string
  shippingMethod: ShippingMethod
  address: string
  paymentMethod: PaymentMethod
}

export interface OrderConfirmation {
  orderId: string
  total: number
  itemCount: number
  customerName: string
  shippingMethod: ShippingMethod
  paymentMethod: PaymentMethod
  createdAt: string
}

export type ToastTone = 'success' | 'error' | 'info'

export interface ToastAction {
  label: string
  onClick: () => void
}

export interface ToastMessage {
  id: string
  message: string
  tone: ToastTone
  action?: ToastAction
}
