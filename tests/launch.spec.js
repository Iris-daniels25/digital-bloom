import { test, expect } from '@playwright/test'
import { routes } from '../src/config/routes.js'
import { packages } from '../src/pages/serviceData.js'

test.beforeEach(async ({ page }) => {
  await page.route('https://**/*', route => route.abort())
})

test('routes, legacy bookmarks and invalid destinations', async ({ page }) => {
  for (const path of Object.keys(routes)) {
    await page.goto(`${path}?preview=full`)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page).toHaveTitle(/\| Digital Bloom$/)
  }
  await page.goto('/?preview=full#skinsense-waitlist')
  await expect(page).toHaveURL(/\/skinsense\/\?preview=full$/)
  await page.goto('/?preview=full#shop')
  await expect(page).toHaveURL(/\/services\/\?preview=full$/)
  await page.goto('/?preview=full&route=%2Fcontact%2F%3Fservice%3Dwebsite-health-check%23inquiry')
  await expect(page.getByLabel('Service Interested In')).toHaveValue('website-health-check')
  await expect(page).toHaveURL(/#inquiry$/)
  await page.goto('/services/invalid?preview=full')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await page.goto('/privacy?preview=reset')
  await expect(page.getByRole('heading', { name: 'Privacy Policy' })).toBeVisible()
})

test('package prices and payment gates', async ({ page }) => {
  for (const [path, items] of [
    ['website-design-development', [...packages.website, ...packages.custom, ...packages.repairs]],
    ['virtual-meeting-webinar-support', [...packages.meetings, ...packages.admin]],
    ['creator-streamer-support', packages.creators],
    ['senior-digital-safety-academy', packages.academy.slice(2)],
  ]) {
    await page.goto(`/services/${path}/?preview=full`)
    for (const [name, price] of items) {
      const card = page.locator('.package-card').filter({ has: page.getByRole('heading', { name, exact: true }) })
      await expect(card.getByText(`${price} USD`, { exact: true })).toBeVisible()
    }
    await expect(page.locator('a[href*="stripe.com"]')).toHaveCount(0)
    if (path === 'website-design-development') {
      await expect(page.getByText(/within 30 calendar days of purchase/)).toBeVisible()
      await page.getByRole('link', { name: 'Complete the Website Health Check intake' }).click()
      await expect(page.getByRole('heading', { name: 'Website Health Check intake' })).toBeVisible()
    } else {
      await expect(page.getByText(/balance is due 48 hours/)).toBeVisible()
      await page.getByText('Can I reschedule or cancel?', { exact: true }).click()
      await expect(page.getByText(/15-minute grace period/)).toBeVisible()
      await expect(page.getByText(/does not make the full payment non-refundable/)).toBeVisible()
    }
  }
  await page.goto('/services/virtual-meeting-webinar-support/?preview=full')
  await expect(page.getByText(/50% non-refundable reservation deposit/)).toBeVisible()
  await page.getByRole('link', { name: 'Check availability for Webinar Pro' }).click()
  await expect(page.getByText('Selected package:')).toContainText('Webinar Pro')
})

for (const [name, path, id, selector, endpoint] of [
  ['Coming Soon', '/?preview=reset', 'launch-name', 'form', 'mockcommunity'],
  ['Community', '/?preview=full#community', 'name', '.community-form', 'mockcommunity'],
  ['SkinSense', '/skinsense/?preview=full', 'skinsense-first-name', '.skinsense-waitlist-form', 'mockskinsense'],
]) {
  test(`${name} rejects an unacknowledged signup and retries without losing entries`, async ({ page }) => {
    let requests = 0
    await page.route(`https://formspree.io/f/${endpoint}`, async route => {
      requests++
      expect(route.request().method()).toBe('POST')
      await route.fulfill({ json: requests === 1 ? {} : { ok: true } })
    })
    await page.goto(path)
    const form = page.locator(selector)
    await page.locator(`#${id}`).fill('Mock Customer')
    await form.locator('[type=email]').fill('mock@example.com')
    for (const select of await form.locator('select[required]').all()) await select.selectOption({ index: 1 })
    await form.locator('[type=checkbox]').check()
    await form.locator('button[type=submit]').click()
    await expect(page.getByRole('alert')).toContainText('Your entries are still here')
    await expect(page.locator(`#${id}`)).toHaveValue('Mock Customer')
    await form.locator('button[type=submit]').click()
    await expect(page.getByRole('status').filter({ hasText: /received|has been sent/ })).toBeVisible()
    expect(requests).toBe(2)
  })
}

test('mobile navigation moves and restores keyboard focus with reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/?preview=full')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  const open = page.getByRole('button', { name: 'Open menu' })
  await open.focus()
  await page.keyboard.press('Enter')
  const menu = page.getByRole('navigation', { name: 'Mobile primary' })
  await expect(menu.getByRole('link', { name: 'Home', exact: true })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(menu.getByRole('link', { name: 'Explore Services' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(open).toBeFocused()
})

test('terms and intake disclose approved protections and withhold the legal review draft', async ({ page }) => {
  await page.goto('/terms/?preview=reset')
  await expect(page.getByText(/before work begins and before the submission deadline/)).toBeVisible()
  await expect(page.getByText(/Request corrections within 14 calendar days/)).toBeVisible()
  await expect(page.getByText(/A partial refund reduces unused credit/)).toBeVisible()
  await expect(page.getByText(/within five business days/)).toBeVisible()
  await expect(page.getByRole('link', { name: 'support@thedigitalbloom.co' })).not.toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'Website Health Check Refund & Cancellation Policy' })).toBeVisible()
  await expect(page.getByText(/Incomplete orders will be closed and become non-refundable/)).toHaveCount(0)
  await page.goto('/website-health-check/intake/')
  await expect(page.getByText(/within 30 calendar days of purchase/)).toBeVisible()
  await page.getByRole('link', { name: 'Refund & Cancellation Policy', exact: true }).click()
  await expect(page).toHaveURL(/#website-health-check-refund-cancellation-policy$/)
  await expect(page.locator('#website-health-check-refund-cancellation-policy')).toBeInViewport()
  await page.goBack()
  await expect(page.getByRole('link', { name: 'email support' })).toHaveAttribute('href', 'mailto:support@thedigitalbloom.co')
})
