import { test, expect } from '@playwright/test'

const path = '/website-health-check/intake'
const endpoint = 'https://formspree.io/f/mockinquiry'

test.beforeEach(async ({ page }) => {
  await page.route('https://**/*', route => route.abort())
})

async function fillIntake(page) {
  await page.getByLabel('Customer name').fill('Intake QA')
  await page.getByLabel('Email used for payment').fill('qa@example.com')
  await page.getByLabel('Stripe invoice number or payment reference').fill('#QA-2026-001')
  await page.getByLabel('Business name').fill('Example Business')
  await page.getByLabel('Website URL').fill('https://example.com')
  await page.getByLabel('Areas of concern').fill('Check mobile navigation.')
  await page.getByLabel('Additional details').fill('Mock data only.')
}

test('direct intake validates and submits only once while pending', async ({ page }) => {
  let calls = 0
  let release
  await page.route(endpoint, async route => {
    calls++
    const request = route.request()
    expect(request.method()).toBe('POST')
    for (const value of ['website-health-check-intake', 'QA-2026-001', 'Example Business', 'qa@example.com', '/about', 'name="authorized"', 'Check mobile navigation.', 'Mock data only.']) {
      expect(request.postData()).toContain(value)
    }
    await new Promise(resolve => { release = resolve })
    await route.fulfill({ json: { ok: true } })
  })
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto(path + '?preview=reset')
  await expect(page.getByRole('heading', { name: 'Website Health Check intake' })).toBeVisible()
  const homeLogo = page.getByRole('link', { name: 'The Digital Bloom home' })
  await expect(homeLogo).toHaveAttribute('href', '/')
  const logo = homeLogo.getByRole('img')
  await expect(logo).toHaveAttribute('src', '/digital-bloom-social.png')
  expect(await logo.evaluate(async image => { await image.decode(); return image.naturalWidth })).toBe(1200)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  await page.getByRole('button', { name: 'Send intake details' }).click()
  await expect(page.getByLabel('Customer name')).toBeFocused()
  await fillIntake(page)
  await page.getByLabel('Up to five requested pages').fill('/\n/about\n/contact\n/a\n/b\n/c')
  await page.getByRole('button', { name: 'Send intake details' }).click()
  await expect(page.getByText('Enter no more than five pages', { exact: false })).toBeVisible()
  await expect(page.getByText('Confirm that you own the website', { exact: false })).toBeVisible()
  expect(calls).toBe(0)
  await page.getByLabel('Up to five requested pages').fill('/\n/about\n/contact\n/a\n/b')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: 'Send intake details' }).click()
  await expect(page.getByRole('button', { name: 'Sending…' })).toBeDisabled()
  await expect.poll(() => calls).toBe(1)
  await page.locator('form').evaluate(form => form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })))
  expect(calls).toBe(1)
  release()
  await expect(page.getByRole('status')).toContainText('We’ll verify payment separately in Stripe')
  await expect(page.locator('.inquiry-draft')).toBeFocused()
  await expect(page.locator('form')).toHaveCount(0)
})

test('rejects unsafe website inputs and preserves entries after unacknowledged and failed requests', async ({ page }) => {
  let calls = 0
  await page.route(endpoint, route => {
    calls++
    if (calls === 1) return route.fulfill({ json: {} })
    if (calls === 2) return route.abort('failed')
    return route.fulfill({ json: { ok: true } })
  })
  await page.goto(path + '/')
  await fillIntake(page)
  await page.getByRole('checkbox').check()
  await page.getByLabel('Website URL').fill('https://user:password@example.com')
  await page.getByRole('button', { name: 'Send intake details' }).click()
  await expect(page.getByText('Enter a full website URL', { exact: false })).toBeVisible()
  expect(calls).toBe(0)
  await page.getByLabel('Website URL').fill('https://example.com')
  for (let i = 0; i < 2; i++) {
    await page.getByRole('button', { name: 'Send intake details' }).click()
    await expect(page.getByRole('alert')).toContainText('Your entries are still here')
    await expect(page.getByLabel('Email used for payment')).toHaveValue('qa@example.com')
  }
  await page.getByRole('button', { name: 'Send intake details' }).click()
  await expect(page.getByRole('status')).toContainText('We received your intake')
  expect(calls).toBe(3)
  await page.goto('/')
  await expect(page.locator('.lotus-hero h1')).toHaveText('Technology made simple.Confidence made possible.')
})
