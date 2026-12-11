import { parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Margin (murni, tanpa tampilan) agar mudah diuji.
 *
 * Rumus:
 *   Keuntungan    = Harga jual − Modal
 *   Profit margin = Keuntungan / Harga jual × 100%   (Harga jual > 0)
 *   Markup        = Keuntungan / Modal × 100%        (Modal > 0)
 *
 * Margin dihitung terhadap HARGA JUAL, markup terhadap MODAL.
 * Karena itu, saat untung, markup selalu lebih besar daripada margin.
 */

/** Batas nominal yang diterima: Rp1 triliun (sama dengan tools lain). */
export const MAX_AMOUNT = 1_000_000_000_000

export type MarginStatus = 'untung' | 'impas' | 'rugi'

export interface MarginResult {
  price: number
  cost: number
  /** Harga jual − Modal per produk. Negatif berarti rugi. */
  profit: number
  /** Keuntungan / Harga jual × 100, dibulatkan 2 desimal. */
  margin: number
  /** Keuntungan / Modal × 100, dibulatkan 2 desimal. */
  markup: number
  status: MarginStatus
}

/** Menghitung margin dan markup dari angka yang sudah pasti sah (harga jual > 0, modal > 0). */
export function calculateMargin(price: number, cost: number): MarginResult {
  if (!(price > 0)) throw new RangeError('Harga jual harus lebih dari nol.')
  if (!(cost > 0)) throw new RangeError('Modal harus lebih dari nol.')
  const profit = roundTo(price - cost, 2)
  return {
    price,
    cost,
    profit,
    margin: roundTo((profit / price) * 100, 2),
    markup: roundTo((profit / cost) * 100, 2),
    status: profit > 0 ? 'untung' : profit < 0 ? 'rugi' : 'impas',
  }
}

export interface MarginInput {
  price: string
  cost: string
}

export type MarginErrors = Partial<Record<keyof MarginInput, string>>

export type MarginValidation =
  | { ok: true; price: number; cost: number }
  | { ok: false; errors: MarginErrors }

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateMarginInput(input: MarginInput): MarginValidation {
  const errors: MarginErrors = {}

  const price = parseRupiahInput(input.price)
  if (price.status === 'empty') errors.price = 'Masukkan harga jual per produk.'
  else if (price.status === 'invalid') errors.price = 'Harga jual hanya boleh berisi angka, contoh: 150.000.'
  else if (price.value < 0) errors.price = 'Harga jual tidak boleh negatif.'
  else if (price.value === 0) errors.price = 'Harga jual harus lebih dari Rp0 agar profit margin bisa dihitung.'
  else if (price.value > MAX_AMOUNT) errors.price = 'Harga jual terlalu besar. Maksimal Rp1 triliun.'

  const cost = parseRupiahInput(input.cost)
  if (cost.status === 'empty') errors.cost = 'Masukkan modal per produk.'
  else if (cost.status === 'invalid') errors.cost = 'Modal hanya boleh berisi angka, contoh: 100.000.'
  else if (cost.value < 0) errors.cost = 'Modal tidak boleh negatif.'
  else if (cost.value === 0) errors.cost = 'Modal harus lebih dari Rp0 agar markup bisa dihitung.'
  else if (cost.value > MAX_AMOUNT) errors.cost = 'Modal terlalu besar. Maksimal Rp1 triliun.'

  if (Object.keys(errors).length > 0 || price.status !== 'ok' || cost.status !== 'ok') {
    return { ok: false, errors }
  }
  return { ok: true, price: price.value, cost: cost.value }
}
