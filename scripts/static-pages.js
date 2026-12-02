import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { COMING_SOON_ENABLED } from '../src/config/siteMode.js'
import { pageMetadata, routes, siteOrigin } from '../src/config/routes.js'

const output = process.argv[2] || 'dist'
const template = await readFile(join(output, 'index.html'), 'utf8')
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

for (const path of Object.keys(routes)) {
  const { title, description, canonical, index } = pageMetadata(path, COMING_SOON_ENABLED)
  const directory = join(output, path.slice(1))
  const content = template.replace(/<!-- page metadata start -->[\s\S]*?<!-- page metadata end -->/, () => `
    <title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}" />
    <link rel="canonical" href="${escape(canonical)}" />
    <meta name="robots" content="${index ? 'index, follow' : 'noindex, follow'}" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:url" content="${escape(canonical)}" />
    <meta name="twitter:title" content="${escape(title)}" />
    <meta name="twitter:description" content="${escape(description)}" />
  `)
  await mkdir(directory, { recursive: true })
  await writeFile(join(directory, 'index.html'), content)
}

const urls = Object.keys(routes).map(path => pageMetadata(path, COMING_SOON_ENABLED))
  .filter(page => page.index).map(page => `  <url><loc>${page.canonical}</loc></url>`).join('\n')
await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile(join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`)
