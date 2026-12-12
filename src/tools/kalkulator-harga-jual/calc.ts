import { parseDecimalInput, parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Harga Jual (murni, tanpa tampilan) agar mudah diuji.
 *
 * Rumus:
 *   Harga jual = HPP / (1 − Target margin / 100)
 *   Keuntungan = Harga jual − HPP
 *
 * Margin dihitung dari HARGA JUAL (bukan dari modal seperti markup),
 * sehingga target margin harus di antara 0% dan 100% (tidak termasuk keduanya).
 */

/** Batas HPP yang diterima: Rp1 triliun (sama dengan tools lain). */
export const MAX_AMOUNT = 1_000_000_000_000
/** Target margin tertinggi yang diterima: harus di bawah 100%. */
export const MAX_MARGIN_EXCLUSIVE = 100
/** Batas harga jual hasil: Rp10.000 triliun, agar angka tetap presisi. */
export const MAX_RESULT = 10_000_000_000_000

export interface SellingPriceResult {
  hpp: number
  targetMargin: number
  /** Harga jual yang disarankan, dibulatkan 2 desimal (sen). */
  price: number
  /** Harga jual − HPP, dibulatkan 2 desimal. */
  profit: number
  /** Keuntungan ÷ harga jual × 100, dibulatkan 2 desimal (≈ target margin). */
  margin: number
  /** Keuntungan ÷ HPP × 100 (markup yang setara), dibulatkan 2 desimal. */
  markup: number
  /** Harga jual ÷ HPP, dibulatkan 2 desimal. */
  priceToCostRatio: number
  /** Saran harga praktis: dibulatkan ke atas ke ratusan rupiah terdekat. */
  roundedUpHundred: number
}

/** Menghitung harga jual dari angka yang sudah pasti sah (HPP > 0, 0 < margin < 100). */
export function calculateSellingPrice(hpp: number, targetMargin: number): SellingPriceResult {
  if (!(hpp > 0) || !Number.isFinite(hpp)) throw new RangeError('HPP harus lebih dari nol.')
  if (!(targetMargin > 0 && targetMargin < MAX_MARGIN_EXCLUSIVE)) {
    throw new RangeError('Target margin harus lebih dari 0% dan kurang dari 100%.')
  }
  // Rumus tetap HPP / (1 − margin/100). Penyebut dibulatkan 12 desimal untuk membuang
  // galat biner (1 − 0,998 = 0,0020000000000000018 di komputer), tanpa mengubah hasil normal.
  const rawPrice = hpp / roundTo(1 - targetMargin / 100, 12)
  const price = roundTo(rawPrice, 2)
  const profit = roundTo(price - hpp, 2)
  return {
    hpp,
    targetMargin,
    price,
    profit,
    margin: roundTo((profit / price) * 100, 2),
    markup: roundTo((profit / hpp) * 100, 2),
    priceToCostRatio: roundTo(price / hpp, 2),
    roundedUpHundred: Math.ceil(roundTo(rawPrice, 6) / 100) * 100,
  }
}

export interface SellingPriceInput {
  hpp: string
  margin: string
}

/** Input dari luar boleh kosong, null, atau undefined: semuanya dianggap kolom kosong. */
export type SellingPriceRawInput = { [K in keyof SellingPriceInput]?: string | null }

export type SellingPriceErrors = Partial<Record<keyof SellingPriceInput, string>>

export type SellingPriceValidation =
  | { ok: true; hpp: number; margin: number }
  | { ok: false; errors: SellingPriceErrors }

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateSellingPriceInput(input: SellingPriceRawInput): SellingPriceValidation {
  const errors: SellingPriceErrors = {}

  const hpp = parseRupiahInput(input.hpp ?? '')
  if (hpp.status === 'empty') errors.hpp = 'Masukkan HPP atau modal per produk.'
  else if (hpp.status === 'invalid') errors.hpp = 'HPP hanya boleh berisi angka, contoh: 100.000.'
  else if (hpp.value < 0) errors.hpp = 'HPP tidak boleh negatif.'
  else if (hpp.value === 0) errors.hpp = 'HPP harus lebih dari Rp0 agar harga jual bisa dihitung.'
  else if (hpp.value > MAX_AMOUNT) errors.hpp = 'HPP terlalu besar. Maksimal Rp1 triliun.'

  const margin = parseDecimalInput(input.margin ?? '')
  if (margin.status === 'empty') errors.margin = 'Masukkan target profit margin.'
  else if (margin.status === 'invalid') errors.margin = 'Target margin hanya boleh berisi angka, contoh: 30 atau 12,5.'
  else if (margin.value < 0) errors.margin = 'Target margin tidak boleh negatif.'
  else if (margin.value === 0) errors.margin = 'Target margin harus lebih dari 0%. Margin 0% berarti harga jual sama dengan HPP.'
  else if (margin.value >= MAX_MARGIN_EXCLUSIVE)
    errors.margin = 'Target margin harus kurang dari 100%. Margin dihitung dari harga jual, jadi tidak mungkin mencapai 100%.'

  if (
    Object.keys(errors).length === 0 &&
    hpp.status === 'ok' &&
    margin.status === 'ok' &&
    hpp.value / roundTo(1 - margin.value / 100, 12) > MAX_RESULT
  ) {
    errors.margin = 'Hasilnya terlalu besar untuk dihitung akurat (harga jual di atas Rp10.000 triliun). Coba target margin yang lebih kecil.'
  }

  if (Object.keys(errors).length > 0 || hpp.status !== 'ok' || margin.status !== 'ok') return { ok: false, errors }
  return { ok: true, hpp: hpp.value, margin: margin.value }
}
