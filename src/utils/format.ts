export function formatCurrency(amount: number): string {
  return `NT$ ${new Intl.NumberFormat('zh-TW', {
    maximumFractionDigits: 0,
  }).format(amount)}`
}

export function getDiscountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) return null
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

export function generateOrderId(): string {
  const datePart = new Date().toISOString().slice(2, 10).replaceAll('-', '')
  const randomPart = Math.floor(1000 + Math.random() * 9000)
  return `AT-${datePart}-${randomPart}`
}
