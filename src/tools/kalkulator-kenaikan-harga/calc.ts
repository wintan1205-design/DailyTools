import { parseDecimalInput, parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Kenaikan Harga (murni, tanpa tampilan) agar mudah diuji.
 *
 * Rumus:
 *   Nominal kenaikan = Harga awal × Persentase kenaikan / 100
 *   Harga baru       = Harga awal + Nominal kenaikan
 */

/** Batas harga awal: Rp1 triliun (sama dengan tools lain). */
export const MAX_PRICE = 1_000_000_000_000
/** Kenaikan maksimal 10.000% (harga naik 101 kali lipat). */
export const MAX_RATE = 10_000
/** Batas harga baru: Rp100 triliun, agar angka sampai sen tetap presisi. */
export const MAX_RESULT = 100_000_000_000_000

export interface PriceIncreaseResult {
  price: number
  rate: number
  /** Nominal kenaikan, sampai sen. */
  increase: number
  /** Harga setelah naik, sampai sen. */
  newPrice: number
}

/** Harga baru sebelum dibulatkan, dipakai untuk memeriksa batas Rp100 triliun secara konsisten. */
function rawNewPrice(price: number, rate: number): number {
  return price + (price * rate) / 100
}

/** Menghitung kenaikan harga dari angka yang sudah pasti sah. */
export function calculatePriceIncrease(price: number, rate: number): PriceIncreaseResult {
  if (!(price > 0) || !Number.isFinite(price)) throw new RangeError('Harga awal harus lebih dari nol.')
  if (!(rate > 0 && rate <= MAX_RATE)) throw new RangeError('Persentase kenaikan harus lebih dari 0% dan maksimal 10.000%.')
  if (rawNewPrice(price, rate) > MAX_RESULT) throw new RangeError('Harga baru melebihi Rp100 triliun.')
  const increase = roundTo((price * rate) / 100, 2)
  const newPrice = roundTo(price + increase, 2)
  return { price, rate, increase, newPrice }
}

export interface PriceIncreaseInput {
  price: string
  rate: string
}

/** Input dari luar boleh kosong, null, atau undefined: semuanya dianggap kolom kosong. */
export type PriceIncreaseRawInput = { [K in keyof PriceIncreaseInput]?: string | null }

export type PriceIncreaseErrors = Partial<Record<keyof PriceIncreaseInput, string>>

export type PriceIncreaseValidation =
  | { ok: true; price: number; rate: number }
  | { ok: false; errors: PriceIncreaseErrors }

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validatePriceIncreaseInput(input: PriceIncreaseRawInput): PriceIncreaseValidation {
  const errors: PriceIncreaseErrors = {}

  const price = parseRupiahInput(input.price ?? '')
  if (price.status === 'empty') errors.price = 'Masukkan harga awal.'
  else if (price.status === 'invalid') errors.price = 'Harga awal hanya boleh berisi angka, contoh: 50.000.'
  else if (price.value < 0) errors.price = 'Harga awal tidak boleh negatif.'
  else if (price.value === 0) errors.price = 'Harga awal harus lebih dari Rp0.'
  else if (price.value > MAX_PRICE) errors.price = 'Harga awal terlalu besar. Maksimal Rp1 triliun.'

  const rate = parseDecimalInput(input.rate ?? '')
  if (rate.status === 'empty') errors.rate = 'Masukkan persentase kenaikan harga.'
  else if (rate.status === 'invalid') errors.rate = 'Persentase kenaikan hanya boleh berisi angka, contoh: 15 atau 7,5.'
  else if (rate.value < 0) errors.rate = 'Persentase kenaikan tidak boleh negatif. Untuk harga turun, gunakan Kalkulator Diskon.'
  else if (rate.value === 0) errors.rate = 'Persentase kenaikan harus lebih dari 0%.'
  else if (rate.value > MAX_RATE) errors.rate = 'Persentase kenaikan maksimal 10.000%.'

  if (Object.keys(errors).length > 0 || price.status !== 'ok' || rate.status !== 'ok') return { ok: false, errors }

  if (rawNewPrice(price.value, rate.value) > MAX_RESULT) {
    return {
      ok: false,
      errors: {
        rate: 'Harga baru terlalu besar untuk dihitung akurat (di atas Rp100 triliun). Coba persentase atau harga awal yang lebih kecil.',
      },
    }
  }
  return { ok: true, price: price.value, rate: rate.value }
}
