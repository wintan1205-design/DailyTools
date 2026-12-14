// Membuat ulang aset logo SakuKira di folder public/ dari ikon PNG transparan
// scripts/brand/logo-sakukira-master.png (hasil potongan gambar logo asli, lihat scripts/brand/cut-logo.py):
//   favicon.ico (16/32/48 px), favicon.png (96 px), apple-touch-icon.png (180 px), og-image.png (1200×630).
// Tidak dijalankan saat build. Jalankan manual setelah mengganti logo: `node scripts/brand-assets.mjs`
// (butuh Playwright + Chromium yang sudah terpasang di komputer).
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const root = fileURLToPath(new URL('..', import.meta.url))
const pub = (f) => `${root}public/${f}`
const CREAM = '#FAF7F2'
const INK = '#1C1917'
const COPPER = '#B4693E'
const icon = `data:image/png;base64,${readFileSync(`${root}scripts/brand/logo-sakukira-master.png`).toString('base64')}`

/** Kotak ikon: latar cream (opsional sudut membulat) + ikon PNG dengan jarak tepi `pad` (persen). */
const tileHtml = (size, { radius = 0, pad = 6 } = {}) =>
  `<!doctype html><html><body style="margin:0;background:transparent">
<div style="width:${size}px;height:${size}px;background:${CREAM};border-radius:${radius}%;display:flex;align-items:center;justify-content:center">
<img src="${icon}" style="width:${100 - 2 * pad}%;height:${100 - 2 * pad}%;object-fit:contain"></div></body></html>`

const fontPath = require.resolve('@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2')
const fontCss = `@font-face{font-family:'PJS';src:url(data:font/woff2;base64,${readFileSync(fontPath).toString('base64')}) format('woff2');font-weight:200 800}`

const ogHtml = `<!doctype html><html><head><style>${fontCss}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:${CREAM};font-family:PJS,sans-serif;color:${INK};display:flex;align-items:center;padding:0 96px;gap:64px;position:relative}
.name{font-size:104px;font-weight:800;letter-spacing:-0.035em;line-height:1}
.tag{margin-top:18px;font-size:44px;font-weight:600;color:#57534E;letter-spacing:-0.01em}
.desc{margin-top:28px;font-size:28px;font-weight:500;color:#57534E}
.bar{position:absolute;left:0;right:0;bottom:0;height:14px;background:${COPPER}}
.url{position:absolute;right:96px;top:56px;font-size:24px;font-weight:600;color:#57534E}
</style></head><body>
<img src="${icon}" width="340" height="340">
<div><div class="name">SakuKira</div><div class="tag">50+ Alat Praktis Harian</div>
<div class="desc">Kalkulator &amp; alat bantu online gratis.<br>Tanpa daftar akun, langsung dari HP.</div></div>
<div class="url">sakukira.netlify.app</div><div class="bar"></div>
</body></html>`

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
// Apple touch icon: latar penuh (iOS membulatkan sudutnya sendiri).
writeFileSync(pub('apple-touch-icon.png'), await render(tileHtml(180, { pad: 9 }), 180, 180))
writeFileSync(pub('favicon.png'), await render(tileHtml(96, { radius: 22, pad: 5 }), 96, 96, true))

// favicon.ico berisi PNG 16, 32, dan 48 px (format ICO dengan data PNG, didukung semua browser modern).
const sizes = [16, 32, 48]
const pngs = []
for (const s of sizes) pngs.push(await render(tileHtml(s, { radius: 22, pad: 3 }), s, s, true))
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
