import { parseDecimalInput, parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Pajak (murni, tanpa tampilan) agar mudah diuji.
 *
 * Mode "tambah" (harga sebelum pajak / DPP):
 *   Pajak       = Harga dasar × Tarif / 100
 *   Harga total = Harga dasar + Pajak
 *
 * Mode "pisahkan" (harga sudah termasuk pajak):
 *   Penyebut    = 1 + Tarif / 100   (dibulatkan 12 desimal agar bebas galat biner)
 *   Harga dasar = Harga total ÷ Penyebut
 *   Pajak       = Harga total − Harga dasar
 *
 * Tarif SELALU diisi pengguna. Kalkulator ini tidak menetapkan tarif pajak resmi apa pun.
 */

/** Batas nominal harga: Rp1 triliun (sama dengan tools lain). */
export const MAX_AMOUNT = 1_000_000_000_000
/** Tarif pajak maksimal 100%. */
export const MAX_RATE = 100

export type TaxMode = 'tambah' | 'pisahkan'

export const MODE_LABEL: Record<TaxMode, string> = {
  tambah: 'Tambah Pajak',
  pisahkan: 'Pisahkan Pajak',
}

export interface TaxResult {
  mode: TaxMode
  rate: number
  /** Harga sebelum pajak (DPP), sampai sen. */
  base: number
  /** Nominal pajak, sampai sen. */
  tax: number
  /** Harga termasuk pajak, sampai sen. */
  total: number
}

/** Menghitung pajak dari angka yang sudah pasti sah (harga > 0, 0 ≤ tarif ≤ 100). */
export function calculateTax(amount: number, rate: number, mode: TaxMode): TaxResult {
  if (!(amount > 0) || !Number.isFinite(amount)) throw new RangeError('Nominal harga harus lebih dari nol.')
  if (!(rate >= 0 && rate <= MAX_RATE)) throw new RangeError('Tarif pajak harus antara 0% dan 100%.')

  if (mode === 'tambah') {
    const base = roundTo(amount, 2)
    const tax = roundTo((amount * rate) / 100, 2)
    return { mode, rate, base, tax, total: roundTo(base + tax, 2) }
  }

  const divisor = roundTo(1 + rate / 100, 12)
  const total = roundTo(amount, 2)
  const base = roundTo(amount / divisor, 2)
  return { mode, rate, base, tax: roundTo(total - base, 2), total }
}

export interface TaxInput {
  amount: string
  rate: string
}

/** Input dari luar boleh kosong, null, atau undefined: semuanya dianggap kolom kosong. */
export type TaxRawInput = { [K in keyof TaxInput]?: string | null }

export type TaxErrors = Partial<Record<keyof TaxInput, string>>

export type TaxValidation = { ok: true; amount: number; rate: number } | { ok: false; errors: TaxErrors }

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateTaxInput(input: TaxRawInput, mode: TaxMode): TaxValidation {
  const errors: TaxErrors = {}
  const what = mode === 'tambah' ? 'Harga sebelum pajak' : 'Harga termasuk pajak'

  const amount = parseRupiahInput(input.amount ?? '')
  if (amount.status === 'empty') errors.amount = `Masukkan ${what.toLowerCase()}.`
  else if (amount.status === 'invalid') errors.amount = `${what} hanya boleh berisi angka, contoh: 1.000.000.`
  else if (amount.value < 0) errors.amount = `${what} tidak boleh negatif.`
  else if (amount.value === 0) errors.amount = `${what} harus lebih dari Rp0.`
  else if (amount.value > MAX_AMOUNT) errors.amount = `${what} terlalu besar. Maksimal Rp1 triliun.`

  const rate = parseDecimalInput(input.rate ?? '')
  if (rate.status === 'empty') errors.rate = 'Masukkan tarif pajak dalam persen. Isi 0 jika tidak ada pajak.'
  else if (rate.status === 'invalid') errors.rate = 'Tarif pajak hanya boleh berisi angka, contoh: 11 atau 2,5.'
  else if (rate.value < 0) errors.rate = 'Tarif pajak tidak boleh negatif.'
  else if (rate.value > MAX_RATE) errors.rate = 'Tarif pajak maksimal 100%.'

  if (Object.keys(errors).length > 0 || amount.status !== 'ok' || rate.status !== 'ok') return { ok: false, errors }
  return { ok: true, amount: amount.value, rate: rate.value }
}
