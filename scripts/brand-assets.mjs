// Membuat ulang aset logo SakuKira di folder public/:
//   favicon.svg, favicon.ico (16/32/48 px), apple-touch-icon.png (180 px), og-image.png (1200×630).
// Bentuk ikon diambil dari src/components/brand/logoGeometry.ts agar sama persis dengan logo di website.
// Tidak dijalankan saat build. Jalankan manual setelah mengubah logo: `node scripts/brand-assets.mjs`
// (butuh Node 22.6+ dan Playwright + Chromium yang sudah terpasang di komputer).
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { LOGO_PATHS as P, BRAND_COLORS as C } from '../src/components/brand/logoGeometry.ts'

const require = createRequire(import.meta.url)
const root = fileURLToPath(new URL('..', import.meta.url))
const pub = (f) => `${root}public/${f}`

/** Isi SVG ikon (viewBox 48×48). */
function markSvg({ ink = C.ink, accent = C.copper, detail = true } = {}) {
  return `<g fill="none" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">
<path d="${P.arc}" stroke-width="1.8"/>${detail ? `
<path d="${P.ticks}" stroke="${accent}" stroke-width="0.9"/>` : ''}
<path d="${P.s}" stroke-width="3.4"/>
<path d="${P.k}" stroke-width="3.4"/>
</g>
<path d="${P.needle}" fill="${accent}"/>
<circle cx="${P.pivot.cx}" cy="${P.pivot.cy}" r="${P.pivot.r}" fill="${ink}"/>`
}

// Favicon: ikon di atas latar cream dengan sudut membulat. Garis skala kecil dihilangkan agar tetap tajam di 16 px.
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
<rect width="48" height="48" rx="11" fill="${C.cream}"/>
<g transform="translate(24 24) scale(1.06) translate(-25 -23.5)">
${markSvg({ detail: false })}
</g>
</svg>
`
writeFileSync(pub('favicon.svg'), favicon)

const fontPath = require.resolve('@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2')
const fontCss = `@font-face{font-family:'PJS';src:url(data:font/woff2;base64,${readFileSync(fontPath).toString('base64')}) format('woff2');font-weight:200 800}`

const ogHtml = `<!doctype html><html><head><style>${fontCss}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:${C.cream};font-family:PJS,sans-serif;color:${C.ink};display:flex;align-items:center;padding:0 96px;gap:64px;position:relative}
.name{font-size:104px;font-weight:800;letter-spacing:-0.035em;line-height:1}
.tag{margin-top:18px;font-size:44px;font-weight:600;color:#57534E;letter-spacing:-0.01em}
.desc{margin-top:28px;font-size:28px;font-weight:500;color:#57534E}
.bar{position:absolute;left:0;right:0;bottom:0;height:14px;background:${C.copper}}
.url{position:absolute;right:96px;top:56px;font-size:24px;font-weight:600;color:#57534E}
</style></head><body>
<svg viewBox="0 0 48 48" width="330" height="330">${markSvg()}</svg>
<div><div class="name">SakuKira</div><div class="tag">50+ Alat Praktis Harian</div>
<div class="desc">Kalkulator &amp; alat bantu online gratis.<br>Tanpa daftar akun, langsung dari HP.</div></div>
<div class="url">sakukira.netlify.app</div><div class="bar"></div>
</body></html>`

const iconHtml = (size, svg) =>
  `<!doctype html><html><body style="margin:0;background:transparent"><div style="width:${size}px;height:${size}px">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</div></body></html>`

// Apple touch icon: latar penuh (iOS membulatkan sudutnya sendiri).
const appleSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="${C.cream}"/>
<g transform="translate(24 24) scale(0.86) translate(-25 -23.5)">${markSvg()}</g></svg>`

const { chromium } = require('playwright')
const browser = await chromium.launch()
async function render(html, w, h, omitBackground = false) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })
  await page.setContent(html)
  await page.evaluate(() => document.fonts.ready)
  const buf = await page.screenshot({ omitBackground, clip: { x: 0, y: 0, width: w, height: h } })
  await page.close()
  return buf
}

writeFileSync(pub('og-image.png'), await render(ogHtml, 1200, 630))
writeFileSync(pub('apple-touch-icon.png'), await render(iconHtml(180, appleSvg), 180, 180))

// favicon.ico berisi PNG 16, 32, dan 48 px (format ICO dengan data PNG, didukung semua browser modern).
const sizes = [16, 32, 48]
const pngs = []
for (const s of sizes) pngs.push(await render(iconHtml(s, favicon), s, s, true))
await browser.close()

const header = Buffer.alloc(6 + 16 * sizes.length)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(sizes.length, 4)
let offset = header.length
sizes.forEach((s, i) => {
  const e = 6 + i * 16
  header.writeUInt8(s, e)
  header.writeUInt8(s, e + 1)
  header.writeUInt16LE(1, e + 4)
  header.writeUInt16LE(32, e + 6)
  header.writeUInt32LE(pngs[i].length, e + 8)
  header.writeUInt32LE(offset, e + 12)
  offset += pngs[i].length
})
writeFileSync(pub('favicon.ico'), Buffer.concat([header, ...pngs]))
console.log('Aset logo SakuKira dibuat di public/.')
