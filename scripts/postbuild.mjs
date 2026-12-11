// Langkah setelah build:
// 1. Merapikan <head>: <meta charset> dipindah ke paling atas (standar HTML).
// 2. Membuat sitemap.xml dan robots.txt dari halaman HTML hasil prerender.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const DIST = 'dist'
const siteUrl = (process.env.SITE_URL || process.env.URL || 'https://dailytoolsid.netlify.app').replace(/\/+$/, '')
const today = new Date().toISOString().slice(0, 10)

const htmlFiles = readdirSync(DIST).filter((f) => f.endsWith('.html'))

for (const f of htmlFiles) {
  const path = join(DIST, f)
  const html = readFileSync(path, 'utf8')
  const fixed = html.replace(/\s*<meta charset="UTF-8"\s*\/?>/i, '').replace('<head>', '<head><meta charset="UTF-8">')
  if (fixed !== html) writeFileSync(path, fixed)
}

const pages = htmlFiles
  .filter((f) => f !== '404.html')
  .filter((f) => !/<meta name="robots" content="noindex/.test(readFileSync(join(DIST, f), 'utf8')))
  .map((f) => (f === 'index.html' ? '/' : `/${f.replace(/\.html$/, '')}`))
  .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)))

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${siteUrl}${p}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`
writeFileSync(join(DIST, 'sitemap.xml'), xml)
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
console.log(`sitemap.xml: ${pages.length} halaman (${siteUrl})`)
