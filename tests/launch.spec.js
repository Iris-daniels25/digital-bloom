import { test, expect } from '@playwright/test'
import { routes } from '../src/config/routes.js'
import { isWorkbookPresaleReady, workbookProducts } from '../src/config/paymentLinks.js'
import { packages } from '../src/pages/serviceData.js'
import { COMING_SOON_ENABLED } from '../src/config/siteMode.js'

function contrastRatios(text, backgrounds) {
  const luminance = (color) => {
    const [r, g, b] = color.match(/[\d.]+/g).slice(0, 3).map(Number).map((value) => {
      const channel = value / 255
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const textLuminance = luminance(text)
  return backgrounds.map((background) => {
    const backgroundLuminance = luminance(background)
    return (Math.max(textLuminance, backgroundLuminance) + 0.05)
      / (Math.min(textLuminance, backgroundLuminance) + 0.05)
  })
}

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
  await page.goto('/?preview=full#beauty')
  await expect(page).toHaveURL(/\/for-beauty-pros\/\?preview=full#beauty$/)
  await page.goto('/?preview=full&route=%2Fcontact%2F%3Fservice%3Dwebsite-health-check%23inquiry')
  await expect(page.getByLabel('Service Interested In')).toHaveValue('website-health-check')
  await expect(page).toHaveURL(/#inquiry$/)
  await page.goto('/services/invalid?preview=full')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await page.goto('/privacy?preview=reset')
  await expect(page.getByRole('heading', { name: 'Privacy Policy' })).toBeVisible()
})

test('homepage positioning, pillars, audience content and navigation are concise', async ({ page }) => {
  expect(COMING_SOON_ENABLED).toBe(false)
  for (const width of [1440, 768]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/?preview=full')
    const heroHeading = page.locator('.lotus-hero h1')
    await expect(heroHeading).toHaveText('Technology made simple.Confidence made possible.')
    const headlineHeights = await heroHeading.evaluate(element => {
      const fontSize = Number.parseFloat(getComputedStyle(element).fontSize)
      return [...element.querySelectorAll('span')].map(span => span.getBoundingClientRect().height / fontSize)
    })
    expect(headlineHeights.every(height => height < 1.3)).toBe(true)
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/?preview=full')
  await expect(page.locator('.lotus-eyebrow')).toHaveCount(0)
  await expect(page.getByText('Helping people and businesses thrive in a digital world.')).toHaveCount(0)
  await expect(page.getByText(/From a clearer, more effective website/)).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Explore Our Services' })).toHaveAttribute('href', '#what-we-do')
  for (const [heading, linkName, href] of [
    ['Build & Grow', 'Explore Website Services', '/services/website-design-development/'],
    ['Connect & Support', 'Explore Virtual Support', '/services/virtual-meeting-webinar-support/'],
    ['Learn & Protect', 'Explore the Academy', '/services/senior-digital-safety-academy/'],
  ]) {
    const pillar = page.locator('.home-pillar').filter({ has: page.getByRole('heading', { name: heading }) })
    await expect(pillar.getByRole('link', { name: linkName })).toHaveAttribute('href', href)
  }
  await expect(page.locator('.home-pillar').getByRole('link', { name: 'Creator & Streamer Support' })).toHaveAttribute('href', '/services/creator-streamer-support/')
  for (const title of ['Small Businesses & Entrepreneurs', 'Creators & Professionals', 'Individuals & Older Adults', 'Community Organizations']) {
    await expect(page.getByRole('heading', { name: title })).toBeVisible()
  }
  await expect(page.getByRole('heading', { name: 'Technology should empower, not overwhelm.' })).toBeVisible()
  const privacyLink = page.locator('.community-form').getByRole('link', { name: 'Privacy Policy' })
  await expect(privacyLink).toBeVisible()
  const privacyLinkColor = await privacyLink.evaluate(element => getComputedStyle(element).color)
  expect(contrastRatios(privacyLinkColor, ['rgb(36, 38, 42)'])[0]).toBeGreaterThanOrEqual(4.5)
  await expect(page.locator('#beauty')).toHaveCount(0)
  await expect(page.locator('.skinsense-section')).toHaveCount(0)
  const nav = page.getByRole('navigation', { name: 'Primary' })
  await expect(nav.getByRole('link', { name: 'Home', exact: true })).toHaveAttribute('aria-current', 'page')
  await expect(nav.getByRole('link', { name: 'For Beauty Pros', exact: true })).not.toHaveAttribute('aria-current', 'page')
  await page.goto('/for-beauty-pros/?preview=full')
  await expect(page.getByRole('heading', { name: 'Technology support for the way you work.' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'For Beauty Pros' })).toHaveAttribute('aria-current', 'page')
})

test('full homepage is active without a preview query', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.lotus-hero h1')).toHaveText('Technology made simple.Confidence made possible.')
  await expect(page.locator('#launch-name')).toHaveCount(0)
})

test('new product pages render on direct load and refresh with preserved beauty and SkinSense paths', async ({ page }) => {
  const pageErrors = []
  page.on('pageerror', error => pageErrors.push(error.message))
  await page.goto('/digital-confidence-workbook/?preview=full')
  await expect(page.locator('.workbook-product-hero').getByRole('heading', { name: 'Digital Confidence Workbook', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'A practical resource to learn at your own pace.' })).toBeVisible()
  for (const product of workbookProducts) {
    await expect(page.locator(`a[href="${product.checkoutUrl}"]`)).toHaveCount(1)
  }
  await expect(page.locator('.workbook-product-card').first()).toContainText('January 15, 2027')
  await expect(page.getByText(/Ships by February 1, 2027/)).toBeVisible()
  await page.getByText('How do cancellations and refunds work?').click()
  await expect(page.getByText(/A full refund is available before digital delivery or physical shipment/)).toBeVisible()
  await page.reload()
  await expect(page.locator('.workbook-product-hero').getByRole('heading', { name: 'Digital Confidence Workbook', exact: true })).toBeVisible()

  await page.goto('/for-beauty-pros/?preview=full')
  await expect(page.getByRole('heading', { name: 'Product in development' })).toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'SkinSense', exact: true })).toBeVisible()
  await expect(page.getByText(/not currently available to purchase or use/)).toBeVisible()
  await expect(page.getByRole('link', { name: /Take the Beauty \+ AI Survey/ })).toHaveAttribute('href', /docs\.google\.com\/forms/)
  expect(await page.locator('.beauty-pros-image-frame img').evaluate(image => image.naturalWidth)).toBeGreaterThan(0)
  await page.getByRole('link', { name: /Explore SkinSense updates|Learn about SkinSense/ }).click()
  await expect(page.getByRole('heading', { name: 'SkinSense is in development.' })).toBeVisible()
  await expect(page.locator('.skinsense-waitlist-form, .skinsense-waitlist-success')).toHaveCount(1)
  expect(pageErrors).toEqual([])
})

test('refined pages reflow without overflow or broken local images', async ({ page }) => {
  const pageErrors = []
  page.on('pageerror', error => pageErrors.push(error.message))
  for (const path of ['/', '/digital-confidence-workbook/', '/for-beauty-pros/']) {
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: width < 600 ? 844 : 960 })
      await page.goto(`${path}?preview=full`)
      const state = await page.evaluate(async () => {
        const images = [...document.images]
        images.forEach(image => { image.loading = 'eager' })
        await Promise.all(images.map(image => image.decode().catch(() => undefined)))
        return {
          viewport: document.documentElement.clientWidth,
          document: document.documentElement.scrollWidth,
          brokenImages: images.filter(image => !image.complete || image.naturalWidth === 0).length,
        }
      })
      expect(state.document, `${path} at ${width}px`).toBeLessThanOrEqual(state.viewport)
      expect(state.brokenImages, `${path} at ${width}px`).toBe(0)
    }
  }
  expect(pageErrors).toEqual([])
})

test('package prices and payment gates', async ({ page }) => {
  for (const [path, items] of [
    ['website-design-development', [...packages.website, ...packages.custom, ...packages.repairs.filter(([name]) => name !== 'Website Health Check')]],
    ['virtual-meeting-webinar-support', [...packages.meetings, ...packages.admin]],
    ['creator-streamer-support', packages.creators],
    ['senior-digital-safety-academy', packages.academy.slice(2)],
  ]) {
    await page.goto(`/services/${path}/?preview=full`)
    for (const [name, price] of items) {
      const card = page.locator('.package-card').filter({ has: page.getByRole('heading', { name, exact: true }) })
      await expect(card.getByText(`${price} USD`, { exact: true })).toBeVisible()
    }
    if (path === 'website-design-development') {
      await expect(page.locator('a[href="https://buy.stripe.com/eVqfZg8rf6Xy8al1mb7AI00"]')).toHaveCount(1)
      await expect(page.getByText('$49', { exact: true })).toBeVisible()
      await expect(page.getByText(/Required website information must be submitted within 30 calendar days of purchase/)).toBeVisible()
      await page.getByRole('link', { name: 'Complete the Website Health Check intake' }).click()
      await expect(page.getByRole('heading', { name: 'Website Health Check intake' })).toBeVisible()
    } else if (path === 'senior-digital-safety-academy') {
      await expect(page.locator('a[href="https://buy.stripe.com/7sYaEW9vj1De76hgh57AI06"]')).toHaveCount(1)
      await expect(page.locator('a[href="https://buy.stripe.com/28E8wO7nb1DegGR3uj7AI07"]')).toHaveCount(1)
      await expect(page.locator('a[href*="stripe.com"]')).toHaveCount(2)
    } else {
      await expect(page.locator('a[href*="stripe.com"]')).toHaveCount(0)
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

const signupJourneys = [
  ...(COMING_SOON_ENABLED ? [
    ['Coming Soon', '/?preview=reset', 'launch-name', 'form', 'coming-soon-signup', 'Coming Soon Signup', 'digital-bloom-launch-updates'],
  ] : []),
  ['Community', '/?preview=full#community', 'name', '.community-form', 'homepage-community-signup', 'Homepage Community Signup', 'digital-bloom-community-updates'],
  ['SkinSense', '/skinsense/?preview=full', 'skinsense-first-name', '.skinsense-waitlist-form', 'skinsense-waitlist', 'SkinSense Waitlist', 'skinsense-product-updates'],
]

for (const [name, path, id, selector, formType, source, consentType] of signupJourneys) {
  test(`${name} rejects an unacknowledged signup and retries without losing entries`, async ({ page }) => {
    let requests = 0
    await page.route('https://formspree.io/f/mockinquiry', async route => {
      requests++
      expect(route.request().method()).toBe('POST')
      expect(route.request().url()).toBe('https://formspree.io/f/mockinquiry')
      const body = route.request().postData()
      expect(body).toContain(formType)
      expect(body).toContain(source)
      expect(body).toContain(consentType)
      expect(body).toContain('consent')
      expect(body).toContain('Yes')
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
  await expect(menu.getByRole('link', { name: 'Services', exact: true })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(open).toBeFocused()
})

test('terms and intake disclose approved protections without claiming legal review', async ({ page }) => {
  await page.goto('/terms/?preview=reset')
  await expect(page.getByText(/before work begins and before the submission deadline/)).toBeVisible()
  await expect(page.getByText(/Request corrections within 14 calendar days/)).toBeVisible()
  await expect(page.getByText(/A partial refund reduces unused credit/)).toBeVisible()
  await expect(page.getByText(/does not apply when Digital Bloom is responsible/)).toBeVisible()
  await expect(page.locator('.legal-section').filter({ hasText: 'Refund, Cancellation and Rescheduling Requests' }).getByText(/within five business days/)).toBeVisible()
  await expect(page.getByRole('link', { name: 'support@thedigitalbloom.co' })).not.toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'Website Health Check Refund & Cancellation Policy' })).toBeVisible()
  await expect(page.getByText(/Incomplete orders will be closed and become non-refundable/)).toBeVisible()
  await page.goto('/website-health-check/intake/')
  await expect(page.getByText(/within 30 calendar days of purchase/)).toBeVisible()
  await page.getByRole('link', { name: 'Refund & Cancellation Policy', exact: true }).click()
  await expect(page).toHaveURL(/#website-health-check-refund-cancellation-policy$/)
  await expect(page.locator('#website-health-check-refund-cancellation-policy')).toBeInViewport()
  await page.goBack()
  await expect(page.getByRole('link', { name: 'email support' })).toHaveAttribute('href', 'mailto:support@thedigitalbloom.co')
})

test('homepage and services feature direct Health Check checkout with required adjacent disclosure', async ({ page }) => {
  for (const path of [
    '/?preview=full#website-health-check',
    '/services/?preview=full#website-health-check',
    '/services/website-design-development/?preview=full#website-health-check',
  ]) {
    await page.goto(path)
    const feature = page.locator('.health-check-feature')
    await expect(feature).toBeVisible()
    await expect(feature.getByRole('heading', { name: 'Is your website working for you?' })).toBeVisible()
    await expect(feature.getByText('Review of up to five website pages')).toBeVisible()
    if (path.startsWith('/?')) {
      await expect(feature.getByText('Delivered within 2–3 business days after payment verification and complete intake.')).toBeVisible()
      await expect(feature.getByText('Your $49 could go toward your next website project.')).toBeVisible()
      await expect(feature.getByRole('link', { name: 'View Assessment Details' })).toHaveAttribute('href', '/services/website-design-development/#website-health-check')
      await expect(feature.getByRole('link', { name: 'Eligibility terms apply.' })).toHaveAttribute('href', '/terms/#website-health-check-project-credit')
    } else {
      await expect(feature.getByText('Delivery within 2–3 business days after payment verification and receipt of all required information.')).toBeVisible()
    }
    const purchase = feature.getByRole('link', { name: 'Purchase Website Health Check — $49 (opens external Stripe checkout in a new tab)' })
    await expect(purchase).toHaveAttribute('href', 'https://buy.stripe.com/eVqfZg8rf6Xy8al1mb7AI00')
    await expect(purchase).toHaveAttribute('target', '_blank')
    const disclosure = feature.locator('.health-check-purchase-disclosure')
    await expect(disclosure).toHaveText('Required website information must be submitted within 30 calendar days of purchase. Incomplete orders will be closed and become non-refundable, subject to applicable law. View our Refund & Cancellation Policy.')
    await expect(disclosure.getByRole('link', { name: 'Refund & Cancellation Policy' })).toHaveAttribute('href', '/terms/#website-health-check-refund-cancellation-policy')
    await expect(purchase).toHaveAttribute('aria-describedby', await disclosure.getAttribute('id'))
    expect(await purchase.evaluate((element) => element.nextElementSibling?.classList.contains('health-check-purchase-disclosure'))).toBe(true)
    await expect(page.locator('a[href="https://buy.stripe.com/eVqfZg8rf6Xy8al1mb7AI00"]')).toHaveCount(1)
  }
  await page.goto('/website-health-check/intake/')
  await expect(page.locator('.intake-health-check-disclosure')).toHaveText('Required website information must be submitted within 30 calendar days of purchase. Incomplete orders will be closed and become non-refundable, subject to applicable law. View our Refund & Cancellation Policy.')
  await expect(page.locator('.intake-health-check-disclosure a')).toHaveAttribute('href', '/terms/#website-health-check-refund-cancellation-policy')
})

test('workbook presales require confirmed fulfillment dates', () => {
  expect(workbookProducts).toHaveLength(2)
  expect(workbookProducts.every(isWorkbookPresaleReady)).toBe(true)
  expect(isWorkbookPresaleReady({ ...workbookProducts[0], digitalReleaseDate: null })).toBe(false)
  expect(isWorkbookPresaleReady({ ...workbookProducts[0], digitalReleaseDate: '2027-02-31' })).toBe(false)
  expect(isWorkbookPresaleReady({ ...workbookProducts[1], physicalShippingDeadline: null })).toBe(false)
})

test('home and Academy feature concise workbook presales with approved artwork and disclosures', async ({ page }) => {
  for (const path of ['/?preview=full', '/services/senior-digital-safety-academy/?preview=full']) {
    await page.goto(path)
    const feature = page.locator('.workbook-feature')
    await expect(feature.getByRole('heading', { name: 'Digital Confidence Workbook', exact: true })).toBeVisible()
    await expect(feature.getByText('Presale Now Open', { exact: true })).toBeVisible()
    const image = feature.locator('img')
    await expect(image).toHaveJSProperty('naturalWidth', 1122)
    await expect(image).toHaveJSProperty('naturalHeight', 1402)
    await expect(image).toHaveCSS('object-fit', 'contain')
    await expect(feature.getByRole('link', { name: 'Learn More About the Workbook' })).toHaveAttribute('href', '/digital-confidence-workbook/')
    for (const product of workbookProducts) {
      const card = feature.locator(`#${product.id}-title`).locator('..')
      const price = `$${product.presalePrice.toFixed(2)}`
      await expect(card).toContainText(price)
      const purchase = card.locator('.workbook-purchase-button')
      await expect(purchase).toHaveAttribute('href', product.checkoutUrl)
      await expect(purchase).toHaveAttribute('target', '_blank')
      const editionName = product.edition === 'Digital Edition' ? 'Digital' : 'Physical'
      await expect(purchase).toContainText(`Preorder ${editionName} — ${price}`)
      await expect(card.locator('.workbook-purchase-note')).toContainText(`Full refund available before ${product.edition === 'Digital Edition' ? 'digital delivery' : 'shipment'}`)
      const defaultContrast = await purchase.evaluate((element) => {
        const style = getComputedStyle(element)
        const backgrounds = [...style.backgroundImage.matchAll(/rgb\([^)]+\)/g)].map(([color]) => color)
        return { text: style.color, backgrounds }
      })
      expect(contrastRatios(defaultContrast.text, defaultContrast.backgrounds).every((ratio) => ratio >= 4.5)).toBe(true)
      await purchase.hover()
      await page.waitForTimeout(250)
      const hoverContrast = await purchase.evaluate((element) => {
        const style = getComputedStyle(element)
        const backgrounds = [...style.backgroundImage.matchAll(/rgb\([^)]+\)/g)].map(([color]) => color)
        if (!backgrounds.length) backgrounds.push(style.backgroundColor)
        return { text: style.color, backgrounds }
      })
      expect(contrastRatios(hoverContrast.text, hoverContrast.backgrounds).every((ratio) => ratio >= 4.5)).toBe(true)
    }
    const sharedDisclosure = feature.locator('.workbook-shared-disclosure')
    const sharedStyles = await sharedDisclosure.evaluate((element) => {
      const style = getComputedStyle(element)
      const link = getComputedStyle(element.querySelector('a'))
      return { fontSize: Number.parseFloat(style.fontSize), text: style.color, link: link.color }
    })
    expect(sharedStyles.fontSize).toBeGreaterThanOrEqual(13)
    expect(contrastRatios(sharedStyles.text, ['rgb(8, 9, 11)'])[0]).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatios(sharedStyles.link, ['rgb(8, 9, 11)'])[0]).toBeGreaterThanOrEqual(4.5)
    await expect(feature.locator('.workbook-product-card').nth(0)).toContainText('January 15, 2027')
    await expect(feature.locator('.workbook-product-card').nth(1)).toContainText('Ships by February 1, 2027')
    await expect(feature.locator('.workbook-product-card').nth(1)).toContainText('Shipping charged separately')
    await expect(feature.locator('.workbook-shared-disclosure').getByRole('link', { name: 'Preorder and Refund Policy' })).toHaveAttribute('href', '/terms/#digital-confidence-workbook-refund-cancellation-policy')
    await expect(feature.locator('.workbook-shared-disclosure').getByRole('link', { name: 'Digital Personal-Use License' })).toHaveAttribute('href', '/terms/#digital-confidence-workbook-personal-use-license')
    await expect(feature.locator('.workbook-shared-disclosure').getByRole('link', { name: 'Shipping and tax information' })).toHaveAttribute('href', '/terms/#purchases-and-checkout')
    await expect(feature).not.toContainText(/not a previous selling price|delivery is not automated|pending owner approval/)
    if (path.includes('senior-digital-safety')) await expect(feature.getByText(/Stay Safe on Your Smartphone workshop/)).toBeVisible()
  }
  await page.goto('/?preview=full')
  await page.locator('.workbook-shared-disclosure').getByRole('link', { name: 'Preorder and Refund Policy' }).click()
  await expect(page).toHaveURL(/\/terms\/#digital-confidence-workbook-refund-cancellation-policy$/)
  await expect(page.locator('#digital-confidence-workbook-refund-cancellation-policy')).toBeInViewport()
  await page.goto('/?preview=full')
  await page.locator('.workbook-shared-disclosure').getByRole('link', { name: 'Digital Personal-Use License' }).click()
  await expect(page).toHaveURL(/\/terms\/#digital-confidence-workbook-personal-use-license$/)
  await expect(page.locator('#digital-confidence-workbook-personal-use-license')).toBeInViewport()
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/?preview=full')
  expect(await page.locator('.workbook-feature').evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' ').length)).toBe(2)
  for (const width of [768, 375]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/?preview=full')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true)
    const columns = await page.locator('.workbook-feature').evaluate((element) => getComputedStyle(element.querySelector('.workbook-purchase-options')).gridTemplateColumns.split(' ').length)
    expect(columns).toBe(width <= 620 ? 1 : 2)
    await expect(page.locator('.workbook-purchase-button')).toHaveCount(2)
  }
})
