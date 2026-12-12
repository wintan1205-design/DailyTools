import { parseDecimalInput, parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Komisi (murni, tanpa tampilan) agar mudah diuji.
 *
 * Rumus:
 *   Komisi         = Nilai transaksi × Persentase komisi / 100
 *   Sisa penjualan = Nilai transaksi − Komisi
 */

/** Batas nilai transaksi: Rp1 triliun (sama dengan tools lain). */
export const MAX_AMOUNT = 1_000_000_000_000
/** Komisi maksimal 100% dari nilai transaksi. */
export const MAX_RATE = 100

export interface CommissionResult {
  sales: number
  rate: number
  /** Nilai transaksi × persen ÷ 100, dibulatkan 2 desimal (sen). */
  commission: number
  /** Nilai transaksi − komisi. */
  net: number
}

/** Menghitung komisi dari angka yang sudah pasti sah (nilai transaksi > 0, 0 ≤ persen ≤ 100). */
export function calculateCommission(sales: number, rate: number): CommissionResult {
  if (!(sales > 0) || !Number.isFinite(sales)) throw new RangeError('Nilai transaksi harus lebih dari nol.')
  if (!(rate >= 0 && rate <= MAX_RATE)) throw new RangeError('Persentase komisi harus antara 0% dan 100%.')
  const commission = roundTo((sales * rate) / 100, 2)
  return { sales, rate, commission, net: roundTo(sales - commission, 2) }
}

export interface CommissionInput {
  sales: string
  rate: string
}

/** Input dari luar boleh kosong, null, atau undefined: semuanya dianggap kolom kosong. */
export type CommissionRawInput = { [K in keyof CommissionInput]?: string | null }

export type CommissionErrors = Partial<Record<keyof CommissionInput, string>>

export type CommissionValidation =
  | { ok: true; sales: number; rate: number }
  | { ok: false; errors: CommissionErrors }

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateCommissionInput(input: CommissionRawInput): CommissionValidation {
  const errors: CommissionErrors = {}

  const sales = parseRupiahInput(input.sales ?? '')
  if (sales.status === 'empty') errors.sales = 'Masukkan total nilai transaksi atau penjualan.'
  else if (sales.status === 'invalid') errors.sales = 'Nilai transaksi hanya boleh berisi angka, contoh: 10.000.000.'
  else if (sales.value < 0) errors.sales = 'Nilai transaksi tidak boleh negatif.'
  else if (sales.value === 0) errors.sales = 'Nilai transaksi harus lebih dari Rp0.'
  else if (sales.value > MAX_AMOUNT) errors.sales = 'Nilai transaksi terlalu besar. Maksimal Rp1 triliun.'

  const rate = parseDecimalInput(input.rate ?? '')
  if (rate.status === 'empty') errors.rate = 'Masukkan persentase komisi. Isi 0 jika tidak ada komisi.'
  else if (rate.status === 'invalid') errors.rate = 'Persentase komisi hanya boleh berisi angka, contoh: 5 atau 2,5.'
  else if (rate.value < 0) errors.rate = 'Persentase komisi tidak boleh negatif.'
  else if (rate.value > MAX_RATE) errors.rate = 'Persentase komisi maksimal 100%.'

  if (Object.keys(errors).length > 0 || sales.status !== 'ok' || rate.status !== 'ok') return { ok: false, errors }
  return { ok: true, sales: sales.value, rate: rate.value }
}
