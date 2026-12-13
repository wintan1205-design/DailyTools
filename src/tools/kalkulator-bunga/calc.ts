import { parseDecimalInput, parseIntegerInput, parseRupiahInput, roundTo } from '@/lib/format'
import { describeTerm, toMonths, type TermUnit } from '@/lib/term'

export { describeTerm, toMonths, type TermUnit }

/**
 * Logika Kalkulator Bunga (murni, tanpa tampilan) agar mudah diuji.
 *
 * t = jangka waktu dalam tahun (Bulan ÷ 12 jika satuan Bulan)
 *
 * A. Bunga Tunggal (simple interest):
 *    Bunga = Modal × (Bunga tahunan / 100) × t
 *    Nilai akhir = Modal + Bunga
 *
 * B. Bunga Majemuk (compound interest):
 *    m = 12 (Bulanan) atau 1 (Tahunan), N = m × t
 *    Nilai akhir = Modal × (1 + (Bunga tahunan / 100) / m)^N
 *    Bunga = Nilai akhir − Modal
 */

export const MAX_PRINCIPAL = 1_000_000_000_000
export const MAX_RATE = 100
export const MAX_MONTHS = 600
export const MAX_YEARS = 50
/** Batas nilai akhir: Rp100 triliun, agar angka sampai sen tetap presisi. */
export const MAX_RESULT = 100_000_000_000_000

export type InterestType = 'tunggal' | 'majemuk'
export type Compounding = 'bulanan' | 'tahunan'

export const TYPE_LABEL: Record<InterestType, string> = { tunggal: 'Bunga Tunggal', majemuk: 'Bunga Majemuk' }
export const COMPOUNDING_LABEL: Record<Compounding, string> = { bulanan: 'Bulanan', tahunan: 'Tahunan' }

export interface InterestResult {
  type: InterestType
  compounding: Compounding | null
  principal: number
  annualRate: number
  months: number
  /** Nominal bunga, dibulatkan ke sen. */
  interest: number
  /** Modal + bunga, dibulatkan ke sen. */
  finalValue: number
  /** Bunga ÷ modal × 100, dibulatkan 2 desimal. */
  growthPercent: number
}

function rawFinalValue(principal: number, annualRate: number, months: number, type: InterestType, compounding: Compounding) {
  const t = months / 12
  if (type === 'tunggal') return principal + principal * (annualRate / 100) * t
  const m = compounding === 'bulanan' ? 12 : 1
  return principal * (1 + annualRate / 100 / m) ** (m * t)
}

/** Menghitung bunga dari angka yang sudah pasti sah. */
export function calculateInterest(
  principal: number,
  annualRate: number,
  months: number,
  type: InterestType,
  compounding: Compounding = 'tahunan',
): InterestResult {
  if (!(principal > 0) || !Number.isFinite(principal)) throw new RangeError('Modal pokok harus lebih dari nol.')
  if (!(annualRate >= 0 && annualRate <= MAX_RATE)) throw new RangeError('Suku bunga harus 0% sampai 100%.')
  if (!Number.isInteger(months) || months < 1 || months > MAX_MONTHS) {
    throw new RangeError('Jangka waktu harus bilangan bulat 1–600 bulan.')
  }
  const final = rawFinalValue(principal, annualRate, months, type, compounding)
  const interest = final - principal
  return {
    type,
    compounding: type === 'majemuk' ? compounding : null,
    principal,
    annualRate,
    months,
    interest: roundTo(interest, 2),
    finalValue: roundTo(final, 2),
    growthPercent: roundTo((interest / principal) * 100, 2),
  }
}

export interface InterestInput {
  principal: string
  rate: string
  term: string
}

/** Input dari luar boleh kosong, null, atau undefined: semuanya dianggap kolom kosong. */
export type InterestRawInput = { [K in keyof InterestInput]?: string | null }

export type InterestErrors = Partial<Record<keyof InterestInput, string>>

export type InterestValidation =
  | { ok: true; principal: number; rate: number; months: number }
  | { ok: false; errors: InterestErrors }

export interface InterestOptions {
  unit?: TermUnit
  type?: InterestType
  compounding?: Compounding
}

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateInterestInput(input: InterestRawInput, options: InterestOptions = {}): InterestValidation {
  const { unit = 'tahun', type = 'tunggal', compounding = 'tahunan' } = options
  const errors: InterestErrors = {}

  const principal = parseRupiahInput(input.principal ?? '')
  if (principal.status === 'empty') errors.principal = 'Masukkan modal pokok.'
  else if (principal.status === 'invalid') errors.principal = 'Modal pokok hanya boleh berisi angka, contoh: 10.000.000.'
  else if (principal.value < 0) errors.principal = 'Modal pokok tidak boleh negatif.'
  else if (principal.value === 0) errors.principal = 'Modal pokok harus lebih dari Rp0.'
  else if (principal.value > MAX_PRINCIPAL) errors.principal = 'Modal pokok terlalu besar. Maksimal Rp1 triliun.'

  const rate = parseDecimalInput(input.rate ?? '')
  if (rate.status === 'empty') errors.rate = 'Masukkan suku bunga per tahun. Isi 0 jika tanpa bunga.'
  else if (rate.status === 'invalid') errors.rate = 'Suku bunga hanya boleh berisi angka, contoh: 6 atau 4,25.'
  else if (rate.value < 0) errors.rate = 'Suku bunga tidak boleh negatif.'
  else if (rate.value > MAX_RATE) errors.rate = 'Suku bunga maksimal 100% per tahun.'

  const term = parseIntegerInput(input.term ?? '')
  const max = unit === 'tahun' ? MAX_YEARS : MAX_MONTHS
  if (term.status === 'empty') errors.term = 'Masukkan jangka waktu.'
  else if (term.status === 'decimal') errors.term = `Jangka waktu harus bilangan bulat ${unit}, tanpa koma. Contoh: 2.`
  else if (term.status === 'invalid') errors.term = 'Jangka waktu hanya boleh berisi angka bulat, contoh: 2.'
  else if (term.value < 0) errors.term = 'Jangka waktu tidak boleh negatif.'
  else if (term.value === 0) errors.term = `Jangka waktu minimal 1 ${unit}.`
  else if (term.value > max)
    errors.term = unit === 'tahun' ? 'Jangka waktu maksimal 50 tahun.' : 'Jangka waktu maksimal 600 bulan (50 tahun).'

  if (Object.keys(errors).length > 0 || principal.status !== 'ok' || rate.status !== 'ok' || term.status !== 'ok') {
    return { ok: false, errors }
  }
  const months = toMonths(term.value, unit)
  if (rawFinalValue(principal.value, rate.value, months, type, compounding) > MAX_RESULT) {
    return {
      ok: false,
      errors: {
        term: 'Hasilnya terlalu besar untuk dihitung akurat (nilai akhir di atas Rp100 triliun). Coba jangka waktu atau bunga yang lebih kecil.',
      },
    }
  }
  return { ok: true, principal: principal.value, rate: rate.value, months }
}
