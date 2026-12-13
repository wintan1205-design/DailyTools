import type { Barcode } from './calc'

/** Lebar 1 modul di file PNG (piksel). 3 px agar garis tetap tajam saat dicetak atau dipindai. */
export const MODULE_PX = 3

const BAR_HEIGHT = 150
const PAD_Y = 24
const TEXT_GAP = 8
/** EAN-13 memakai huruf lebih kecil agar 6 digit muat di antara garis pembatas. */
const fontSize = (isEan: boolean) => (isEan ? 30 : 40)
const font = (size: number) => `${size}px ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`

/**
 * Menggambar barcode ke canvas: latar putih bersih (juga saat mode gelap), garis hitam,
 * ruang kosong kiri-kanan (quiet zone), dan teks di bawah garis.
 */
export function drawBarcode(canvas: HTMLCanvasElement, bc: Barcode): void {
  const m = MODULE_PX
  const isEan = bc.format === 'EAN13'
  const FONT_SIZE = fontSize(isEan)
  const left = bc.quietZone.left * m
  const width = (bc.quietZone.left + bc.modules.length + bc.quietZone.right) * m
  const height = PAD_Y + BAR_HEIGHT + TEXT_GAP + FONT_SIZE + PAD_Y
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, width, height)
  ctx.fillStyle = '#000000'

  const guards = new Set(bc.guards ?? [])
  // EAN-13: garis pembatas lebih panjang dan turun di antara angka.
  const guardExtra = isEan ? FONT_SIZE / 2 + TEXT_GAP : 0
  bc.modules.forEach((black, i) => {
    if (!black) return
    const h = BAR_HEIGHT + (guards.has(i) ? guardExtra : 0)
    ctx.fillRect(left + i * m, PAD_Y, m, h)
  })

  ctx.font = font(FONT_SIZE)
  ctx.textBaseline = 'top'
  ctx.textAlign = 'center'
  const textY = PAD_Y + BAR_HEIGHT + TEXT_GAP
  if (isEan) {
    // Tata letak standar EAN-13: digit pertama di kiri luar, lalu 6 digit kiri dan 6 digit kanan.
    const t = bc.text
    ctx.textAlign = 'right'
    ctx.fillText(t[0], left - m * 2, textY)
    ctx.textAlign = 'center'
    const groupWidth = 42 * m
    ctx.fillText(t.slice(1, 7), left + 3 * m + groupWidth / 2, textY)
    ctx.fillText(t.slice(7), left + 50 * m + groupWidth / 2, textY)
  } else {
    const max = width - 2 * m * 4
    let text = bc.text
    // Teks yang lebih lebar dari barcode dipotong dengan "…" (barcode-nya sendiri tetap utuh).
    while (text.length > 1 && ctx.measureText(text).width > max) text = text.slice(0, -2) + '…'
    ctx.fillText(text, width / 2, textY)
  }
}
