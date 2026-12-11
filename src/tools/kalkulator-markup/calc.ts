import { parseDecimalInput, parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Markup (murni, tanpa tampilan) agar mudah diuji.
 *
 * Rumus:
 *   Keuntungan    = Modal × Markup / 100
 *   Harga jual    = Modal + Keuntungan
 *   Profit margin = Keuntungan / Harga jual × 100%
 *
 * Markup dihitung dari MODAL, margin dari HARGA JUAL.
 * Markup 50% menghasilkan margin 33,33%, bukan 50%.
 */

/** Batas modal yang diterima: Rp1 triliun (sama dengan tools lain). */
export const MAX_AMOUNT = 1_000_000_000_000
/** Batas markup: 10.000% (harga jual 101× modal). Cukup untuk kebutuhan nyata. */
export const MAX_MARKUP = 10_000

export interface MarkupResult {
  cost: number
  markup: number
  /** Modal × markup / 100, dibulatkan 2 desimal (sen). */
  profit: number
  /** Modal + keuntungan. */
  price: number
  /** Keuntungan / harga jual × 100, dibulatkan 2 desimal. */
  margin: number
}

/** Menghitung harga jual dari angka yang sudah pasti sah (modal > 0, markup ≥ 0). */
export function calculateMarkup(cost: number, markup: number): MarkupResult {
  if (!(cost > 0)) throw new RangeError('Modal harus lebih dari nol.')
  if (!(markup >= 0)) throw new RangeError('Markup tidak boleh negatif.')
  const profit = roundTo((cost * markup) / 100, 2)
  const price = roundTo(cost + profit, 2)
  return { cost, markup, profit, price, margin: roundTo((profit / price) * 100, 2) }
}

export interface MarkupInput {
  cost: string
  markup: string
}

export type MarkupErrors = Partial<Record<keyof MarkupInput, string>>

export type MarkupValidation =
  | { ok: true; cost: number; markup: number }
  | { ok: false; errors: MarkupErrors }

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateMarkupInput(input: MarkupInput): MarkupValidation {
  const errors: MarkupErrors = {}

  const cost = parseRupiahInput(input.cost)
  if (cost.status === 'empty') errors.cost = 'Masukkan modal per produk.'
  else if (cost.status === 'invalid') errors.cost = 'Modal hanya boleh berisi angka, contoh: 100.000.'
  else if (cost.value < 0) errors.cost = 'Modal tidak boleh negatif.'
  else if (cost.value === 0) errors.cost = 'Modal harus lebih dari Rp0 agar harga jual bisa dihitung.'
  else if (cost.value > MAX_AMOUNT) errors.cost = 'Modal terlalu besar. Maksimal Rp1 triliun.'

  const markup = parseDecimalInput(input.markup)
  if (markup.status === 'empty') errors.markup = 'Masukkan persentase markup.'
  else if (markup.status === 'invalid') errors.markup = 'Markup hanya boleh berisi angka, contoh: 50 atau 12,5.'
  else if (markup.value < 0) errors.markup = 'Markup tidak boleh negatif.'
  else if (markup.value > MAX_MARKUP) errors.markup = 'Markup terlalu besar. Maksimal 10.000%.'

  if (Object.keys(errors).length > 0 || cost.status !== 'ok' || markup.status !== 'ok') {
    return { ok: false, errors }
  }
  return { ok: true, cost: cost.value, markup: markup.value }
}
