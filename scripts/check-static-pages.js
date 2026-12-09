import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { healthCheckCheckoutUrl, workbookProducts } from '../src/config/paymentLinks.js'
import { COMING_SOON_ENABLED } from '../src/config/siteMode.js'
import { pageMetadata, routes } from '../src/config/routes.js'

const output = process.argv[2] || 'dist'
const read = (path) => readFile(join(output, path), 'utf8')
const sitemap = await read('sitemap.xml')
const robots = await read('robots.txt')
const authorizedCheckoutUrls = new Set([
  healthCheckCheckoutUrl,
  ...workbookProducts.map((product) => product.checkoutUrl),
])
assert.match(robots, /Sitemap:/)
for (const path of Object.keys(routes)) {
  const html = await read(join(path.slice(1), 'index.html'))
  const meta = pageMetadata(path, COMING_SOON_ENABLED)
  assert.ok(html.includes(`<title>${meta.title.replaceAll('&', '&amp;')}</title>`), path)
  assert.ok(html.includes(`rel="canonical" href="${meta.canonical}"`), path)
  assert.equal(html.includes('content="noindex, follow"'), !meta.index, path)
  if (meta.index) assert.ok(sitemap.includes(`<loc>${meta.canonical}</loc>`), path)
  else assert.ok(!sitemap.includes(`${path}/</loc>`), path)
}
assert.match(await read('404.html'), /Page not found/)
for (const name of await readdir(join(output, 'assets'))) {
  if (!name.endsWith('.js')) continue
  const js = await read(join('assets', name))
  assert.ok(!js.includes('digital-bloom-full-preview'))
  const stripeUrls = js.match(/https:\/\/buy\.stripe\.com\/[a-zA-Z0-9]+/g) || []
  assert.ok(stripeUrls.every(url => authorizedCheckoutUrls.has(url)), 'Unexpected Stripe checkout in browser bundle')
  assert.ok(!js.includes('payhip.com'))
}
console.log(`Verified ${Object.keys(routes).length} generated routes, metadata, sitemap, 404 and authorized checkout links.`)
