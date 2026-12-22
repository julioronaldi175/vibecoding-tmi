import type { CategoryId, Locale, ProductBadge, SortOption } from '@/types/shop'

export const FREE_SHIPPING_THRESHOLD = 3000
export const STANDARD_SHIPPING_FEE = 120

export const uiCopy: Record<
  Locale,
  {
    brandName: string
    brandTagline: string
    searchPlaceholder: string
    searchClear: string
    searchHint: string
    searchMatchCount: (n: number) => string
    cartLabel: string
    cartAriaLabel: (n: number) => string
    cartSummaryCount: (unique: number, total: number) => string
    wishlistLabel: string
    wishlistActive: string
    themeToggleLight: string
    themeToggleDark: string
    langToggle: string
    heroEyebrow: string
    heroTitle: string
    heroSubtitle: string
    heroCta: string
    heroSecondary: string
    trustShippingTitle: string
    trustShippingDesc: string
    trustWarrantyTitle: string
    trustWarrantyDesc: string
    trustDeliveryTitle: string
    trustDeliveryDesc: string
    trustReturnsTitle: string
    trustReturnsDesc: string
    catalogTitle: string
    resultCount: (shown: number, total: number) => string
    sortLabel: string
    inStockOnly: string
    savedOnly: string
    clearFilters: string
    viewGrid: string
    viewList: string
    addToCart: string
    added: string
    outOfStock: string
    quickView: string
    inStockCount: (n: number) => string
    lowStockCount: (n: number) => string
    reviews: (n: number) => string
    emptyTitle: string
    emptyDesc: string
    errorTitle: string
    errorDesc: string
    retry: string
    simulateError: string
    cartTitle: string
    cartEmptyTitle: string
    cartEmptyDesc: string
    browseProducts: string
    freeShippingUnlocked: string
    freeShippingRemaining: (amount: string) => string
    remove: string
    confirmRemoveTitle: string
    confirmRemoveDesc: (name: string, qty: number) => string
    confirmRemoveAction: string
    confirmClearTitle: string
    confirmClearDesc: (total: number) => string
    confirmClearAction: string
    cancel: string
    removedToast: (name: string) => string
    clearedCartToast: string
    addedToast: (name: string) => string
    addedQtyToast: (name: string, qty: number) => string
    stockCapToast: (max: number) => string
    qtyMultipleHint: string
    undo: string
    promoPlaceholder: string
    promoApply: string
    promoInvalid: string
    promoMinHint: (amount: string) => string
    promoApplied: (code: string) => string
    promoRemove: string
    subtotal: string
    discount: string
    shipping: string
    free: string
    total: string
    clearCart: string
    checkout: string
    checkingOut: string
    checkoutError: string
    simulateCheckoutFail: string
    orderSuccessTitle: string
    orderSuccessDesc: string
    orderNumber: string
    orderRecipient: string
    orderShipping: string
    orderPayment: string
    orderItemsCount: (n: number) => string
    continueShopping: string
    checkoutDialogTitle: string
    checkoutDialogDesc: string
    checkoutSectionRecipient: string
    checkoutSectionShipping: string
    checkoutSectionPayment: string
    checkoutSummaryTitle: string
    fieldFullName: string
    fieldFullNamePlaceholder: string
    fieldPhone: string
    fieldPhonePlaceholder: string
    fieldEmail: string
    fieldEmailPlaceholder: string
    fieldAddress: string
    fieldAddressPlaceholder: string
    shippingHome: string
    shippingHomeDesc: string
    shippingStore: string
    shippingStoreDesc: string
    paymentCard: string
    paymentLinePay: string
    paymentCod: string
    validationNameRequired: string
    validationPhoneRequired: string
    validationEmailInvalid: string
    validationAddressRequired: string
    confirmOrderBtn: (amount: string) => string
    modalClose: string
    modalSpecs: string
    modalQty: string
    addWishlist: string
    removeWishlist: string
    wishlistAddedToast: (name: string) => string
    wishlistRemovedToast: (name: string) => string
    footerNote: string
    footerDemoHint: string
    categories: Record<CategoryId, string>
    badges: Record<ProductBadge, string>
    sorts: Record<SortOption, string>
  }
> = {
  'zh-TW': {
    brandName: '精品商店',
    brandTagline: 'Atelier Tech',
    searchPlaceholder: '搜尋耳機、鍵盤、充電器...',
    searchClear: '清除搜尋',
    searchHint: '/',
    searchMatchCount: (n) => `找到 ${n} 件`,
    cartLabel: '購物車',
    cartAriaLabel: (n) => `購物車（共 ${n} 件）`,
    cartSummaryCount: (unique, total) => `${unique} 項商品 · 共 ${total} 件`,
    wishlistLabel: '收藏清單',
    wishlistActive: '只看收藏',
    themeToggleLight: '切換淺色模式',
    themeToggleDark: '切換深色模式',
    langToggle: 'EN',
    heroEyebrow: '2026 精選系列',
    heroTitle: '為日常工作與生活打造的極簡科技選品',
    heroSubtitle: '嚴選質感音訊、無線周邊與高效率充電配件，讓桌面回歸俐落與專注。',
    heroCta: '探索商品',
    heroSecondary: '免運門檻 NT$ 3,000',
    trustShippingTitle: '滿額免運',
    trustShippingDesc: '單筆滿 NT$ 3,000 即享免運',
    trustWarrantyTitle: '原廠保固',
    trustWarrantyDesc: '全館商品享 12 個月安心保固',
    trustDeliveryTitle: '快速出貨',
    trustDeliveryDesc: '工作日 24 小時內完成配送',
    trustReturnsTitle: '鑑賞期退換',
    trustReturnsDesc: '享 7 天無憂退換貨服務',
    catalogTitle: '全部商品',
    resultCount: (shown, total) => `顯示 ${shown} / ${total} 件商品`,
    sortLabel: '排序',
    inStockOnly: '僅顯示現貨',
    savedOnly: '已收藏',
    clearFilters: '清除篩選',
    viewGrid: '格狀檢視',
    viewList: '清單檢視',
    addToCart: '加入購物車',
    added: '已加入',
    outOfStock: '暫時缺貨',
    quickView: '快速瀏覽',
    inStockCount: (n) => `現貨 ${n} 件`,
    lowStockCount: (n) => `僅剩 ${n} 件`,
    reviews: (n) => `${n} 則評價`,
    emptyTitle: '找不到符合條件的商品',
    emptyDesc: '試著調整搜尋關鍵字，或清除目前的篩選條件瀏覽完整系列。',
    errorTitle: '無法載入商品資料',
    errorDesc: '網路連線似乎不太穩定，請稍後再試一次。',
    retry: '重新載入',
    simulateError: '模擬載入錯誤',
    cartTitle: '購物車',
    cartEmptyTitle: '購物車還是空的',
    cartEmptyDesc: '探索精選科技配件，將喜歡的商品加入購物車吧。',
    browseProducts: '瀏覽商品',
    freeShippingUnlocked: '已達免運門檻，享有免費配送！',
    freeShippingRemaining: (amount) => `再消費 ${amount} 即可享免運優惠`,
    remove: '移除',
    confirmRemoveTitle: '確定要移除此商品？',
    confirmRemoveDesc: (name, qty) => `將從購物車移除「${name}」（數量：${qty}）。您之後仍可透過提示訊息復原。`,
    confirmRemoveAction: '確定移除',
    confirmClearTitle: '確定要清空購物車？',
    confirmClearDesc: (total) => `此操作會移除購物車內共 ${total} 件商品與已套用的優惠碼。`,
    confirmClearAction: '確定清空',
    cancel: '取消',
    removedToast: (name) => `已移除「${name}」`,
    clearedCartToast: '已清空購物車',
    addedToast: (name) => `已將「${name}」加入購物車`,
    addedQtyToast: (name, qty) => `已將「${name}」× ${qty} 加入購物車`,
    stockCapToast: (max) => `目前庫存僅剩 ${max} 件，已自動調整為上限`,
    qtyMultipleHint: '可直接輸入數量，或按住 Shift 點擊 ±5',
    undo: '復原',
    promoPlaceholder: '輸入優惠碼（試試 SAVE10）',
    promoApply: '套用',
    promoInvalid: '無效的優惠碼，請確認後再試',
    promoMinHint: (amount) => `此優惠碼需滿 ${amount} 才可使用`,
    promoApplied: (code) => `已套用 ${code}`,
    promoRemove: '移除',
    subtotal: '小計',
    discount: '優惠折抵',
    shipping: '運費',
    free: '免運',
    total: '總計',
    clearCart: '清空購物車',
    checkout: '前往結帳',
    checkingOut: '處理訂單中...',
    checkoutError: '結帳暫時失敗，請確認網路後再試一次。',
    simulateCheckoutFail: '模擬結帳失敗',
    orderSuccessTitle: '訂單成立！感謝您的購買',
    orderSuccessDesc: '我們已收到您的訂單，將盡快為您安排出貨。',
    orderNumber: '訂單編號',
    orderRecipient: '收件人',
    orderShipping: '配送方式',
    orderPayment: '付款方式',
    orderItemsCount: (n) => `共 ${n} 件商品`,
    continueShopping: '繼續逛逛',
    checkoutDialogTitle: '確認結帳資訊',
    checkoutDialogDesc: '此為模擬結帳流程，不會實際扣款或建立真實訂單。',
    checkoutSectionRecipient: '收件人資訊',
    checkoutSectionShipping: '配送方式',
    checkoutSectionPayment: '付款方式',
    checkoutSummaryTitle: '訂單摘要',
    fieldFullName: '收件人姓名',
    fieldFullNamePlaceholder: '例：王小明',
    fieldPhone: '聯絡電話',
    fieldPhonePlaceholder: '例：0912-345-678',
    fieldEmail: '電子信箱',
    fieldEmailPlaceholder: 'name@example.com',
    fieldAddress: '收件地址 / 取貨門市',
    fieldAddressPlaceholder: '例：台北市信義區松仁路 100 號',
    shippingHome: '宅配到府',
    shippingHomeDesc: '約 1–2 個工作天送達',
    shippingStore: '超商取貨',
    shippingStoreDesc: '約 2–3 個工作天到店',
    paymentCard: '信用卡（模擬）',
    paymentLinePay: 'LINE Pay（模擬）',
    paymentCod: '貨到付款',
    validationNameRequired: '請輸入收件人姓名',
    validationPhoneRequired: '請輸入聯絡電話',
    validationEmailInvalid: '請輸入有效的電子信箱',
    validationAddressRequired: '請輸入收件地址或門市名稱',
    confirmOrderBtn: (amount) => `確認下單 · ${amount}`,
    modalClose: '關閉視窗',
    modalSpecs: '產品規格',
    modalQty: '數量',
    addWishlist: '加入收藏',
    removeWishlist: '取消收藏',
    wishlistAddedToast: (name) => `已收藏「${name}」`,
    wishlistRemovedToast: (name) => `已取消收藏「${name}」`,
    footerNote: '© 2026 Atelier Tech 精品商店 — React 19 + TypeScript + Vite 示範專案',
    footerDemoHint: '優惠碼：SAVE10（9 折）/ WELCOME15（滿 NT$ 2,000 享 85 折）',
    categories: {
      all: '全部',
      audio: '音訊裝置',
      wearables: '智慧穿戴',
      peripherals: '電腦周邊',
      power: '電力配件',
      storage: '儲存擴充',
    },
    badges: {
      bestseller: '熱銷',
      new: '新品',
      sale: '特惠',
      lowStock: '即將售完',
    },
    sorts: {
      featured: '精選推薦',
      'price-asc': '價格：低到高',
      'price-desc': '價格：高到低',
      rating: '評價最高',
    },
  },
  en: {
    brandName: 'Atelier Tech',
    brandTagline: '精品商店',
    searchPlaceholder: 'Search earbuds, keyboards, chargers...',
    searchClear: 'Clear search',
    searchHint: '/',
    searchMatchCount: (n) => `${n} found`,
    cartLabel: 'Cart',
    cartAriaLabel: (n) => `Cart (${n} items)`,
    cartSummaryCount: (unique, total) => `${unique} products · ${total} items`,
    wishlistLabel: 'Wishlist',
    wishlistActive: 'Saved only',
    themeToggleLight: 'Switch to light mode',
    themeToggleDark: 'Switch to dark mode',
    langToggle: '繁中',
    heroEyebrow: '2026 Curated Drop',
    heroTitle: 'Minimalist tech essentials built for focused living',
    heroSubtitle:
      'Thoughtfully designed audio, wireless peripherals, and compact power accessories that keep your desk calm and uncluttered.',
    heroCta: 'Shop collection',
    heroSecondary: 'Free shipping over NT$ 3,000',
    trustShippingTitle: 'Free Shipping',
    trustShippingDesc: 'On orders over NT$ 3,000',
    trustWarrantyTitle: '1-Year Warranty',
    trustWarrantyDesc: 'Official coverage on all items',
    trustDeliveryTitle: 'Fast Dispatch',
    trustDeliveryDesc: 'Ships within 24 business hours',
    trustReturnsTitle: 'Easy Returns',
    trustReturnsDesc: '7-day hassle-free exchange',
    catalogTitle: 'All Products',
    resultCount: (shown, total) => `Showing ${shown} of ${total} items`,
    sortLabel: 'Sort',
    inStockOnly: 'In stock only',
    savedOnly: 'Saved',
    clearFilters: 'Clear filters',
    viewGrid: 'Grid view',
    viewList: 'List view',
    addToCart: 'Add to cart',
    added: 'Added',
    outOfStock: 'Sold out',
    quickView: 'Quick view',
    inStockCount: (n) => `${n} in stock`,
    lowStockCount: (n) => `Only ${n} left`,
    reviews: (n) => `${n} reviews`,
    emptyTitle: 'No products match your filters',
    emptyDesc: 'Try adjusting your search keywords or reset active filters to browse the full catalog.',
    errorTitle: 'Unable to load products',
    errorDesc: 'Something interrupted the connection. Please try loading the catalog again.',
    retry: 'Try again',
    simulateError: 'Simulate load error',
    cartTitle: 'Your Cart',
    cartEmptyTitle: 'Your cart is empty',
    cartEmptyDesc: 'Explore curated tech essentials and add your favorites to get started.',
    browseProducts: 'Browse products',
    freeShippingUnlocked: 'Free shipping unlocked for this order!',
    freeShippingRemaining: (amount) => `Add ${amount} more for free shipping`,
    remove: 'Remove',
    confirmRemoveTitle: 'Remove this item?',
    confirmRemoveDesc: (name, qty) =>
      `Remove "${name}" (qty: ${qty}) from your cart? You can undo right after removing.`,
    confirmRemoveAction: 'Remove item',
    confirmClearTitle: 'Clear your cart?',
    confirmClearDesc: (total) =>
      `This will remove all ${total} items and any applied promo code.`,
    confirmClearAction: 'Clear cart',
    cancel: 'Cancel',
    removedToast: (name) => `Removed "${name}"`,
    clearedCartToast: 'Cart cleared',
    addedToast: (name) => `Added "${name}" to cart`,
    addedQtyToast: (name, qty) => `Added "${name}" × ${qty} to cart`,
    stockCapToast: (max) => `Only ${max} left in stock — adjusted to maximum`,
    qtyMultipleHint: 'Type any quantity, or hold Shift to step ±5',
    undo: 'Undo',
    promoPlaceholder: 'Promo code (try SAVE10)',
    promoApply: 'Apply',
    promoInvalid: 'Invalid promo code. Please check and try again.',
    promoMinHint: (amount) => `Requires minimum spend of ${amount}`,
    promoApplied: (code) => `${code} applied`,
    promoRemove: 'Remove',
    subtotal: 'Subtotal',
    discount: 'Discount',
    shipping: 'Shipping',
    free: 'Free',
    total: 'Total',
    clearCart: 'Clear cart',
    checkout: 'Checkout',
    checkingOut: 'Processing order...',
    checkoutError: 'Checkout failed temporarily. Please try again.',
    simulateCheckoutFail: 'Simulate checkout failure',
    orderSuccessTitle: 'Order confirmed!',
    orderSuccessDesc: 'Thank you for your purchase. Your essentials will ship shortly.',
    orderNumber: 'Order ID',
    orderRecipient: 'Recipient',
    orderShipping: 'Shipping',
    orderPayment: 'Payment',
    orderItemsCount: (n) => `${n} total items`,
    continueShopping: 'Continue shopping',
    checkoutDialogTitle: 'Checkout Simulation',
    checkoutDialogDesc: 'This is a simulated checkout — no real payment will be charged.',
    checkoutSectionRecipient: 'Recipient details',
    checkoutSectionShipping: 'Delivery method',
    checkoutSectionPayment: 'Payment method',
    checkoutSummaryTitle: 'Order summary',
    fieldFullName: 'Full name',
    fieldFullNamePlaceholder: 'e.g. Alex Chen',
    fieldPhone: 'Phone number',
    fieldPhonePlaceholder: 'e.g. 0912-345-678',
    fieldEmail: 'Email address',
    fieldEmailPlaceholder: 'name@example.com',
    fieldAddress: 'Delivery address / store',
    fieldAddressPlaceholder: 'e.g. No. 100, Songren Rd, Taipei',
    shippingHome: 'Home delivery',
    shippingHomeDesc: 'Estimated 1–2 business days',
    shippingStore: 'Store pickup',
    shippingStoreDesc: 'Estimated 2–3 business days',
    paymentCard: 'Credit Card (Mock)',
    paymentLinePay: 'LINE Pay (Mock)',
    paymentCod: 'Cash on Delivery',
    validationNameRequired: 'Please enter the recipient name',
    validationPhoneRequired: 'Please enter a phone number',
    validationEmailInvalid: 'Please enter a valid email address',
    validationAddressRequired: 'Please enter a delivery address or store',
    confirmOrderBtn: (amount) => `Place order · ${amount}`,
    modalClose: 'Close dialog',
    modalSpecs: 'Specifications',
    modalQty: 'Quantity',
    addWishlist: 'Save to wishlist',
    removeWishlist: 'Remove from wishlist',
    wishlistAddedToast: (name) => `Saved "${name}"`,
    wishlistRemovedToast: (name) => `Removed "${name}" from wishlist`,
    footerNote: '© 2026 Atelier Tech Store — React 19 + TypeScript + Vite Showcase',
    footerDemoHint: 'Promo codes: SAVE10 (10% off) / WELCOME15 (15% off over NT$ 2,000)',
    categories: {
      all: 'All',
      audio: 'Audio',
      wearables: 'Wearables',
      peripherals: 'Peripherals',
      power: 'Power',
      storage: 'Storage',
    },
    badges: {
      bestseller: 'Bestseller',
      new: 'New',
      sale: 'Sale',
      lowStock: 'Low Stock',
    },
    sorts: {
      featured: 'Featured',
      'price-asc': 'Price: Low to High',
      'price-desc': 'Price: High to Low',
      rating: 'Top Rated',
    },
  },
}
