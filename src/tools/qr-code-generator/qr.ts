import { create, type QRCodeErrorCorrectionLevel } from 'qrcode'
import { qrModulePixels, QR_LEVELS, type QrErrorLevel } from './calc'

/**
 * Membuat pola QR Code (memakai library "qrcode", dimuat hanya di halaman ini).
 * Teks disimpan sebagai byte UTF-8, jadi huruf beraksen dan emoji tetap terbaca.
 */

export interface QrMatrix {
  /** Jumlah kotak per sisi (tanpa quiet zone). */
  size: number
  /** Versi QR 1–40 (semakin besar semakin padat). */
  version: number
  isDark: (row: number, col: number) => boolean
}

export type QrResult = { ok: true; qr: QrMatrix } | { ok: false; error: string }

export function buildQr(text: string, level: QrErrorLevel): QrResult {
  try {
    const qr = create(text, { errorCorrectionLevel: level as QRCodeErrorCorrectionLevel })
    const { size, data } = qr.modules
    return { ok: true, qr: { size, version: qr.version, isDark: (r, c) => Boolean(data[r * size + c]) } }
  } catch {
    return {
      ok: false,
      error: `Teks terlalu panjang untuk tingkat koreksi ${level} (${QR_LEVELS[level].percent}%). Pilih tingkat koreksi yang lebih rendah (misalnya L atau M) atau persingkat teksnya. Huruf beraksen dan emoji memakan tempat lebih banyak.`,
    }
  }
}

/** Menggambar QR ke canvas berukuran sizePx × sizePx: latar putih bersih dan margin putih di semua sisi. */
export function drawQr(canvas: HTMLCanvasElement, qr: QrMatrix, sizePx: number): void {
  canvas.width = sizePx
  canvas.height = sizePx
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, sizePx, sizePx)
  const m = Math.max(1, qrModulePixels(qr.size, sizePx))
  const offset = Math.floor((sizePx - qr.size * m) / 2)
  ctx.fillStyle = '#000000'
  for (let r = 0; r < qr.size; r++) {
    for (let c = 0; c < qr.size; c++) {
      if (qr.isDark(r, c)) ctx.fillRect(offset + c * m, offset + r * m, m, m)
    }
  }
}
