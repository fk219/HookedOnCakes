import { expect, test } from '@playwright/test'

test('a demo shopper places and cancels a cash-on-delivery order', async ({ page }) => {
  const pageErrors = []
  page.on('pageerror', (error) => pageErrors.push(error.message))

  await page.goto('/login')
  await page.getByRole('button', { name: /enter as demo shopper/i }).click()
  await expect(page).toHaveURL(/\/$/)

  await page.goto('/shop')
  await page.getByRole('link', { name: /Royal Chocolate Truffle/i }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Royal Chocolate Truffle' })).toBeVisible()
  await page.getByRole('button', { name: /add to cart/i }).click()

  await page.goto('/cart')
  await page.getByRole('button', { name: /proceed to checkout/i }).click()
  await expect(page).toHaveURL(/\/place-order$/)

  await page.getByPlaceholder('First name').fill('Demo')
  await page.getByPlaceholder('Street address').fill('12 Studio Lane')
  await page.getByPlaceholder('City').fill('Mumbai')
  await page.getByPlaceholder('State').fill('Maharashtra')
  await page.getByPlaceholder('Pincode').fill('400001')
  await page.getByPlaceholder('Phone').fill('9876543210')
  await page.getByRole('button', { name: /place order/i }).click()

  await expect(page).toHaveURL(/\/order\/success$/)
  await expect(page.getByText('Order placed.')).toBeVisible()
  await page.getByRole('button', { name: /view my orders/i }).click()

  await expect(page).toHaveURL(/\/orders$/)
  await expect(page.getByText('1 item(s)')).toBeVisible()
  await expect(page.getByText(/^placed$/i)).toBeVisible()

  await page.getByRole('button', { name: /cancel order/i }).click()
  await expect(page.getByText(/^cancelled$/i)).toBeVisible()
  await expect(page.getByRole('button', { name: /cancel order/i })).toHaveCount(0)

  expect(pageErrors).toEqual([])
})
