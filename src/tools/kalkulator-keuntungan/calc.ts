import { parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Keuntungan (murni, tanpa tampilan) agar mudah diuji.
 *
 * Rumus:
 *   Keuntungan            = Pendapatan − Modal
 *   Persentase keuntungan = Keuntungan / Modal × 100%   (Modal > 0)
 *
 * Jika pendapatan lebih kecil dari modal, hasilnya adalah kerugian.
 */

/** Batas nominal yang diterima: Rp1 triliun (sama dengan tools lain). */
export const MAX_AMOUNT = 1_000_000_000_000

export type ProfitStatus = 'untung' | 'impas' | 'rugi'

export interface ProfitResult {
  cost: number
  revenue: number
  /** Pendapatan − Modal. Negatif berarti rugi. */
  profit: number
  /** Keuntungan / Modal × 100, dibulatkan 2 desimal. Negatif berarti rugi. */
  percent: number
  status: ProfitStatus
}

/** Menghitung keuntungan dari angka yang sudah pasti sah (modal > 0, pendapatan ≥ 0). */
export function calculateProfit(cost: number, revenue: number): ProfitResult {
  if (!(cost > 0)) throw new RangeError('Modal harus lebih dari nol.')
  const profit = roundTo(revenue - cost, 2)
  const percent = roundTo((profit / cost) * 100, 2)
  const status: ProfitStatus = profit > 0 ? 'untung' : profit < 0 ? 'rugi' : 'impas'
  return { cost, revenue, profit, percent, status }
}

export interface ProfitInput {
  cost: string
  revenue: string
}

export type ProfitErrors = Partial<Record<keyof ProfitInput, string>>

export type ProfitValidation =
  | { ok: true; cost: number; revenue: number }
  | { ok: false; errors: ProfitErrors }

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateProfitInput(input: ProfitInput): ProfitValidation {
  const errors: ProfitErrors = {}

  const cost = parseRupiahInput(input.cost)
  if (cost.status === 'empty') errors.cost = 'Masukkan modal atau total biaya.'
  else if (cost.status === 'invalid') errors.cost = 'Modal hanya boleh berisi angka, contoh: 100.000.'
  else if (cost.value < 0) errors.cost = 'Modal tidak boleh negatif.'
  else if (cost.value === 0) errors.cost = 'Modal harus lebih dari Rp0 agar persentase keuntungan bisa dihitung.'
  else if (cost.value > MAX_AMOUNT) errors.cost = 'Modal terlalu besar. Maksimal Rp1 triliun.'

  const revenue = parseRupiahInput(input.revenue)
  if (revenue.status === 'empty') errors.revenue = 'Masukkan harga jual atau total pendapatan.'
  else if (revenue.status === 'invalid') errors.revenue = 'Pendapatan hanya boleh berisi angka, contoh: 150.000.'
  else if (revenue.value < 0) errors.revenue = 'Pendapatan tidak boleh negatif.'
  else if (revenue.value > MAX_AMOUNT) errors.revenue = 'Pendapatan terlalu besar. Maksimal Rp1 triliun.'

  if (Object.keys(errors).length > 0 || cost.status !== 'ok' || revenue.status !== 'ok') {
    return { ok: false, errors }
  }
  return { ok: true, cost: cost.value, revenue: revenue.value }
}
