import { parseDecimalInput, parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Diskon (murni, tanpa tampilan) agar mudah diuji.
 *
 * Rumus (sesuai Master Blueprint):
 *   Nominal Diskon = Harga × Persentase Diskon / 100
 *   Harga Akhir    = Harga − Nominal Diskon
 */

/** Batas harga yang diterima: Rp1 triliun. Cukup untuk kebutuhan sehari-hari dan tetap akurat. */
export const MAX_PRICE = 1_000_000_000_000

export interface DiscountResult {
  price: number
  percent: number
  /** Nominal potongan, dibulatkan ke 2 desimal (sen). */
  discount: number
  /** Harga setelah diskon. Selalu sama dengan price − discount. */
  finalPrice: number
}

/** Menghitung diskon dari angka yang sudah pasti sah. */
export function calculateDiscount(price: number, percent: number): DiscountResult {
  const discount = roundTo((price * percent) / 100, 2)
  const finalPrice = roundTo(price - discount, 2)
  return { price, percent, discount, finalPrice }
}

export interface DiscountInput {
  price: string
  percent: string
}

export type DiscountErrors = Partial<Record<keyof DiscountInput, string>>

export type DiscountValidation =
  | { ok: true; price: number; percent: number }
  | { ok: false; errors: DiscountErrors }

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateDiscountInput(input: DiscountInput): DiscountValidation {
  const errors: DiscountErrors = {}

  const price = parseRupiahInput(input.price)
  if (price.status === 'empty') errors.price = 'Masukkan harga awal.'
  else if (price.status === 'invalid') errors.price = 'Harga hanya boleh berisi angka, contoh: 150.000.'
  else if (price.value < 0) errors.price = 'Harga tidak boleh negatif.'
  else if (price.value === 0) errors.price = 'Harga harus lebih dari Rp0.'
  else if (price.value > MAX_PRICE) errors.price = 'Harga terlalu besar. Maksimal Rp1 triliun.'

  const percent = parseDecimalInput(input.percent)
  if (percent.status === 'empty') errors.percent = 'Masukkan persentase diskon.'
  else if (percent.status === 'invalid') errors.percent = 'Persentase hanya boleh berisi angka, contoh: 20 atau 12,5.'
  else if (percent.value < 0) errors.percent = 'Diskon tidak boleh negatif.'
  else if (percent.value > 100) errors.percent = 'Diskon maksimal 100%.'

  if (Object.keys(errors).length > 0 || price.status !== 'ok' || percent.status !== 'ok') {
    return { ok: false, errors }
  }
  return { ok: true, price: price.value, percent: percent.value }
}
