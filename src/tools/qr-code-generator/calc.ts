import { countCharacters } from '@/lib/text'
import { formatNumber } from '@/lib/format'

/**
 * Logika QR Code Generator yang tidak butuh library (validasi dan pilihan), agar mudah diuji.
 * Pembuatan pola QR ada di qr.ts (memakai library qrcode, dimuat hanya saat dibutuhkan).
 */

export const QR_MAX_CHARACTERS = 2_000

export type QrSize = 'small' | 'medium' | 'large'
export type QrErrorLevel = 'L' | 'M' | 'Q' | 'H'

export const QR_SIZES: Record<QrSize, { label: string; px: number }> = {
  small: { label: 'Kecil', px: 200 },
  medium: { label: 'Sedang', px: 300 },
  large: { label: 'Besar', px: 400 },
}

export const QR_LEVELS: Record<QrErrorLevel, { label: string; percent: number }> = {
  L: { label: 'L', percent: 7 },
  M: { label: 'M', percent: 15 },
  Q: { label: 'Q', percent: 25 },
  H: { label: 'H', percent: 30 },
}

/** Ruang putih di sekeliling QR (quiet zone) sesuai standar: 4 modul. */
export const QR_QUIET_ZONE = 4

export type QrInputCheck = { ok: true; text: string } | { ok: false; error: string }

export function validateQrInput(raw: string | null | undefined): QrInputCheck {
  const text = typeof raw === 'string' ? raw : ''
  if (text === '') return { ok: false, error: 'Teks atau link masih kosong. Isi teks, link, atau nomor yang ingin dijadikan QR Code.' }
  if (text.trim() === '') return { ok: false, error: 'Isian hanya berisi spasi. Masukkan teks, link, atau nomor yang ingin dijadikan QR Code.' }
  const chars = countCharacters(text)
  if (chars > QR_MAX_CHARACTERS)
    return {
      ok: false,
      error: `Teks terlalu panjang: ${formatNumber(chars, 0)} karakter. Maksimal ${formatNumber(QR_MAX_CHARACTERS, 0)} karakter agar QR Code tetap mudah dipindai kamera HP.`,
    }
  return { ok: true, text }
}

/**
 * Ukuran setiap kotak (modul) dalam piksel: bilangan bulat agar QR tajam, tidak buram.
 * Sisa ruang menjadi tambahan margin putih. Mengembalikan 0 jika QR terlalu padat untuk ukuran itu.
 */
export function qrModulePixels(moduleCount: number, sizePx: number): number {
  return Math.floor(sizePx / (moduleCount + QR_QUIET_ZONE * 2))
}
