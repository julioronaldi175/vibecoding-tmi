import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '@/App'

describe('Storefront App integration (zh-TW default + shadcn/ui)', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('supports search, direct multiples update, remove confirmation dialog, and simulated checkout dialog', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Primary language preserved from index.html (zh-TW)
    const keyboardTitle = await screen.findByRole('button', { name: '機械鍵盤' })
    expect(keyboardTitle).toBeInTheDocument()
    expect(screen.getByText('全部商品')).toBeInTheDocument()

    // Add 機械鍵盤 to cart
    const keyboardCard = keyboardTitle.closest('article')
    expect(keyboardCard).not.toBeNull()
    await user.click(within(keyboardCard!).getByRole('button', { name: '加入購物車' }))

    // Search filters catalog accurately
    const searchBoxes = screen.getAllByPlaceholderText('搜尋耳機、鍵盤、充電器...')
    await user.type(searchBoxes[0], '耳機')
    await waitFor(() => {
      expect(screen.queryByRole('button', { name: '機械鍵盤' })).not.toBeInTheDocument()
      expect(screen.getByRole('button', { name: '無線藍牙耳機' })).toBeInTheDocument()
    })
    await user.clear(searchBoxes[0])

    // Open cart drawer (Sheet) and check total quantity counter
    await user.click(screen.getByRole('button', { name: '購物車（共 1 件）' }))
    const sheet = await screen.findByRole('dialog')
    expect(within(sheet).getByText('1 項商品 · 共 1 件')).toBeInTheDocument()

    // Update quantity directly by multiple (1 -> 3)
    const qtyInput = within(sheet).getByRole('spinbutton', { name: /Quantity of 機械鍵盤/i })
    await user.clear(qtyInput)
    await user.type(qtyInput, '3')
    await user.tab()

    await waitFor(() => {
      expect(within(sheet).getByText('1 項商品 · 共 3 件')).toBeInTheDocument()
      expect(within(sheet).getAllByText('NT$ 11,997').length).toBeGreaterThanOrEqual(2)
    })

    // Test Remove Item confirmation AlertDialog (Cancel keeps item)
    await user.click(within(sheet).getByRole('button', { name: '移除 機械鍵盤' }))
    const alertDialog = await screen.findByRole('alertdialog')
    expect(within(alertDialog).getByText('確定要移除此商品？')).toBeInTheDocument()
    await user.click(within(alertDialog).getByRole('button', { name: '取消' }))
    expect(within(sheet).getByText('1 項商品 · 共 3 件')).toBeInTheDocument()

    // Proceed to Checkout Dialog
    await user.click(within(sheet).getByRole('button', { name: '前往結帳' }))
    const checkoutDialog = await screen.findByRole('dialog')
    expect(within(checkoutDialog).getByText('確認結帳資訊')).toBeInTheDocument()

    // Submit empty form shows validation messages
    await user.click(within(checkoutDialog).getByRole('button', { name: /確認下單/i }))
    expect(within(checkoutDialog).getByText('請輸入收件人姓名')).toBeInTheDocument()

    // Fill simulated checkout form and place order
    await user.type(within(checkoutDialog).getByLabelText('收件人姓名'), '王小明')
    await user.type(within(checkoutDialog).getByLabelText('聯絡電話'), '0912345678')
    await user.type(within(checkoutDialog).getByLabelText('電子信箱'), 'ming@example.com')
    await user.type(
      within(checkoutDialog).getByLabelText('收件地址 / 取貨門市'),
      '台北市信義區松仁路 100 號'
    )
    await user.click(within(checkoutDialog).getByRole('button', { name: /確認下單/i }))

    await waitFor(
      () => {
        expect(within(checkoutDialog).getByText('訂單成立！感謝您的購買')).toBeInTheDocument()
        expect(within(checkoutDialog).getByText('王小明')).toBeInTheDocument()
      },
      { timeout: 3000 }
    )
  }, 15000)
})
