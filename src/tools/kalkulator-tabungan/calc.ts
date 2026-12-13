import { parseDecimalInput, parseIntegerInput, parseRupiahInput, roundTo } from '@/lib/format'
import { describeTerm, toMonths, type TermUnit } from '@/lib/term'

export { describeTerm, toMonths, type TermUnit }

/**
 * Logika Kalkulator Tabungan (murni, tanpa tampilan) agar mudah diuji.
 *
 * Asumsi: bunga majemuk bulanan, setoran rutin di AKHIR setiap bulan (ordinary annuity).
 *   n = jumlah bulan (Tahun × 12 jika satuan Tahun)
 *   r = (Bunga tahunan / 100) / 12
 *   r = 0 → Saldo akhir = Saldo awal + Setoran × n
 *   r > 0 → Saldo akhir = Saldo awal × (1 + r)^n + Setoran × ((1 + r)^n − 1) / r
 *   Total disetor = Saldo awal + Setoran × n
 *   Total bunga   = Saldo akhir − Total disetor
 *
 * Belum memperhitungkan pajak bunga maupun biaya admin bank.
 */

export const MAX_AMOUNT = 1_000_000_000_000
export const MAX_RATE = 100
export const MAX_MONTHS = 600
export const MAX_YEARS = 50
/**
 * Batas saldo akhir: Rp100 triliun. Di atas itu, komputer tidak bisa lagi menyimpan
 * angka sampai sen dengan tepat, jadi hasil ditolak dengan pesan jelas.
 */
export const MAX_RESULT = 100_000_000_000_000


export interface SavingsResult {
  initial: number
  monthlyDeposit: number
  annualRate: number
  /** Jangka waktu dalam bulan. */
  months: number
  /** Estimasi saldo akhir, dibulatkan ke sen. */
  finalBalance: number
  /** Saldo awal + seluruh setoran bulanan. */
  totalDeposited: number
  /** Saldo akhir − total disetor, dibulatkan ke sen. */
  totalInterest: number
}

/** Saldo akhir tanpa pembulatan (dipakai juga untuk cek batas presisi). */
function rawFinalBalance(initial: number, monthlyDeposit: number, annualRate: number, months: number): number {
  const r = annualRate / 100 / 12
  if (r === 0) return initial + monthlyDeposit * months
  const growth = (1 + r) ** months
  return initial * growth + monthlyDeposit * ((growth - 1) / r)
}

/** Menghitung proyeksi tabungan dari angka yang sudah pasti sah. */
export function calculateSavings(initial: number, monthlyDeposit: number, annualRate: number, months: number): SavingsResult {
  if (!(initial >= 0) || !Number.isFinite(initial)) throw new RangeError('Saldo awal tidak boleh negatif.')
  if (!(monthlyDeposit >= 0) || !Number.isFinite(monthlyDeposit)) throw new RangeError('Setoran tidak boleh negatif.')
  if (!(initial + monthlyDeposit > 0)) throw new RangeError('Saldo awal atau setoran harus lebih dari nol.')
  if (!(annualRate >= 0 && annualRate <= MAX_RATE)) throw new RangeError('Suku bunga harus 0% sampai 100%.')
  if (!Number.isInteger(months) || months < 1 || months > MAX_MONTHS) {
    throw new RangeError('Jangka waktu harus bilangan bulat 1–600 bulan.')
  }
  const final = rawFinalBalance(initial, monthlyDeposit, annualRate, months)
  const totalDeposited = initial + monthlyDeposit * months
  return {
    initial,
    monthlyDeposit,
    annualRate,
    months,
    finalBalance: roundTo(final, 2),
    totalDeposited,
    totalInterest: roundTo(final - totalDeposited, 2),
  }
}

export interface SavingsInput {
  initial: string
  deposit: string
  rate: string
  term: string
}

/** Input dari luar boleh kosong, null, atau undefined: semuanya dianggap kolom kosong. */
export type SavingsRawInput = { [K in keyof SavingsInput]?: string | null }

export type SavingsErrors = Partial<Record<keyof SavingsInput, string>>

export type SavingsValidation =
  | { ok: true; initial: number; deposit: number; rate: number; months: number }
  | { ok: false; errors: SavingsErrors }

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateSavingsInput(input: SavingsRawInput, unit: TermUnit = 'bulan'): SavingsValidation {
  const errors: SavingsErrors = {}

  const initial = parseRupiahInput(input.initial ?? '')
  if (initial.status === 'empty') errors.initial = 'Masukkan saldo awal. Isi 0 jika mulai dari nol.'
  else if (initial.status === 'invalid') errors.initial = 'Saldo awal hanya boleh berisi angka, contoh: 10.000.000.'
  else if (initial.value < 0) errors.initial = 'Saldo awal tidak boleh negatif.'
  else if (initial.value > MAX_AMOUNT) errors.initial = 'Saldo awal terlalu besar. Maksimal Rp1 triliun.'

  const deposit = parseRupiahInput(input.deposit ?? '')
  if (deposit.status === 'empty') errors.deposit = 'Masukkan setoran per bulan. Isi 0 jika tidak ada setoran rutin.'
  else if (deposit.status === 'invalid') errors.deposit = 'Setoran hanya boleh berisi angka, contoh: 1.000.000.'
  else if (deposit.value < 0) errors.deposit = 'Setoran tidak boleh negatif.'
  else if (deposit.value > MAX_AMOUNT) errors.deposit = 'Setoran terlalu besar. Maksimal Rp1 triliun per bulan.'

  if (!errors.initial && !errors.deposit && initial.status === 'ok' && deposit.status === 'ok' && initial.value + deposit.value === 0) {
    errors.deposit = 'Saldo awal dan setoran tidak boleh sama-sama Rp0. Isi minimal salah satunya.'
  }

  const rate = parseDecimalInput(input.rate ?? '')
  if (rate.status === 'empty') errors.rate = 'Masukkan estimasi bunga per tahun. Isi 0 jika tanpa bunga.'
  else if (rate.status === 'invalid') errors.rate = 'Suku bunga hanya boleh berisi angka, contoh: 6 atau 3,5.'
  else if (rate.value < 0) errors.rate = 'Suku bunga tidak boleh negatif.'
  else if (rate.value > MAX_RATE) errors.rate = 'Suku bunga maksimal 100% per tahun.'

  const term = parseIntegerInput(input.term ?? '')
  const max = unit === 'tahun' ? MAX_YEARS : MAX_MONTHS
  if (term.status === 'empty') errors.term = 'Masukkan jangka waktu menabung.'
  else if (term.status === 'decimal') errors.term = `Jangka waktu harus bilangan bulat ${unit}, tanpa koma. Contoh: 12.`
  else if (term.status === 'invalid') errors.term = 'Jangka waktu hanya boleh berisi angka bulat, contoh: 12.'
  else if (term.value < 0) errors.term = 'Jangka waktu tidak boleh negatif.'
  else if (term.value === 0) errors.term = `Jangka waktu minimal 1 ${unit}.`
  else if (term.value > max)
    errors.term = unit === 'tahun' ? 'Jangka waktu maksimal 50 tahun.' : 'Jangka waktu maksimal 600 bulan (50 tahun).'

  if (
    Object.keys(errors).length > 0 ||
    initial.status !== 'ok' ||
    deposit.status !== 'ok' ||
    rate.status !== 'ok' ||
    term.status !== 'ok'
  ) {
    return { ok: false, errors }
  }
  const months = toMonths(term.value, unit)
  if (rawFinalBalance(initial.value, deposit.value, rate.value, months) > MAX_RESULT) {
    return {
      ok: false,
      errors: {
        term: 'Hasilnya terlalu besar untuk dihitung akurat (saldo akhir di atas Rp100 triliun). Coba jangka waktu atau bunga yang lebih kecil.',
      },
    }
  }
  return { ok: true, initial: initial.value, deposit: deposit.value, rate: rate.value, months }
}
