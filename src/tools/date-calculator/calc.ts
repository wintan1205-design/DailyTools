import {
  addDays,
  addMonths,
  addMonthsWasClamped,
  calendarDiff,
  compareDates,
  countWeekdaysInclusive,
  parseIsoDate,
  MAX_YEAR,
  MIN_YEAR,
  type CalendarDate,
  type CalendarDiff,
} from '@/lib/dates'
import { parseIntegerInput } from '@/lib/format'

/**
 * Logika Date Calculator (murni) agar mudah diuji.
 *
 * Mode Selisih:
 *   Total hari  = nomor hari tanggal akhir − nomor hari tanggal mulai (tanggal akhir tidak ikut dihitung)
 *   Minggu      = Total hari ÷ 7 (dibulatkan ke bawah), sisa = Total hari mod 7
 *   Hari kerja  = jumlah Senin–Jumat dari tanggal mulai sampai tanggal akhir (keduanya ikut dihitung)
 * Mode Tambah/Kurangi:
 *   Hari & minggu ditambahkan langsung (1 minggu = 7 hari).
 *   Bulan & tahun memakai kalender; jika tanggalnya tidak ada di bulan tujuan, dipakai tanggal terakhir bulan itu.
 */

export type DateMode = 'selisih' | 'tambah-kurangi'
export type DateOperation = 'tambah' | 'kurangi'
export type DateUnit = 'hari' | 'minggu' | 'bulan' | 'tahun'

export const MAX_AMOUNT = 10_000

export interface DateDiffResult {
  /** Tanggal awal dan akhir setelah diurutkan (yang lebih awal di depan). */
  start: CalendarDate
  end: CalendarDate
  /** true jika pengguna memasukkan tanggal akhir lebih awal dari tanggal mulai. */
  swapped: boolean
  diff: CalendarDiff
  weeks: number
  weekRemainderDays: number
  /** Total hari jika tanggal akhir ikut dihitung. */
  totalDaysInclusive: number
  workdays: number
}

export function calculateDateDiff(a: CalendarDate, b: CalendarDate): DateDiffResult {
  const swapped = compareDates(a, b) > 0
  const start = swapped ? b : a
  const end = swapped ? a : b
  const diff = calendarDiff(start, end)
  return {
    start,
    end,
    swapped,
    diff,
    weeks: Math.floor(diff.totalDays / 7),
    weekRemainderDays: diff.totalDays % 7,
    totalDaysInclusive: diff.totalDays + 1,
    workdays: countWeekdaysInclusive(start, end),
  }
}

export interface DateShiftResult {
  start: CalendarDate
  result: CalendarDate
  operation: DateOperation
  amount: number
  unit: DateUnit
  /** true jika tanggal digeser ke akhir bulan (misalnya 31 Jan + 1 bulan = 28 Feb). */
  clamped: boolean
}

/** null jika hasilnya di luar tahun 1000–9999. */
export function shiftDate(start: CalendarDate, operation: DateOperation, amount: number, unit: DateUnit): DateShiftResult | null {
  if (!Number.isInteger(amount) || amount < 1 || amount > MAX_AMOUNT) throw new RangeError('Jumlah harus 1 sampai 10.000.')
  const sign = operation === 'tambah' ? 1 : -1
  let result: CalendarDate
  let clamped = false
  if (unit === 'hari' || unit === 'minggu') {
    result = addDays(start, sign * amount * (unit === 'minggu' ? 7 : 1))
  } else {
    const months = sign * amount * (unit === 'tahun' ? 12 : 1)
    result = addMonths(start, months)
    clamped = addMonthsWasClamped(start, months)
  }
  if (result.year < MIN_YEAR || result.year > MAX_YEAR) return null
  return { start, result, operation, amount, unit, clamped }
}

export interface DateCalcInput {
  start: string
  end: string
  base: string
  amount: string
}

export type DateCalcErrors = Partial<Record<keyof DateCalcInput, string>>

const INVALID_DATE = 'Tanggal tidak valid. Pilih tanggal antara tahun 1000 dan 9999.'

export function validateDiffInput(input: { start?: string | null; end?: string | null }):
  | { ok: true; start: CalendarDate; end: CalendarDate }
  | { ok: false; errors: DateCalcErrors } {
  const errors: DateCalcErrors = {}
  const start = parseIsoDate(input.start)
  const end = parseIsoDate(input.end)
  if (!input.start?.trim()) errors.start = 'Pilih tanggal mulai.'
  else if (!start) errors.start = INVALID_DATE
  if (!input.end?.trim()) errors.end = 'Pilih tanggal akhir.'
  else if (!end) errors.end = INVALID_DATE
  if (!start || !end) return { ok: false, errors }
  return { ok: true, start, end }
}

export function validateShiftInput(input: { base?: string | null; amount?: string | null }):
  | { ok: true; base: CalendarDate; amount: number }
  | { ok: false; errors: DateCalcErrors } {
  const errors: DateCalcErrors = {}
  const base = parseIsoDate(input.base)
  if (!input.base?.trim()) errors.base = 'Pilih tanggal awal.'
  else if (!base) errors.base = INVALID_DATE

  const amount = parseIntegerInput(input.amount ?? '')
  if (amount.status === 'empty') errors.amount = 'Masukkan jumlah, contoh: 30.'
  else if (amount.status === 'decimal') errors.amount = 'Jumlah harus bilangan bulat, tanpa koma. Contoh: 3.'
  else if (amount.status === 'invalid') errors.amount = 'Jumlah hanya boleh berisi angka, contoh: 30.'
  else if (amount.value < 0) errors.amount = 'Jumlah tidak boleh negatif. Pilih "Kurangi" untuk mundur.'
  else if (amount.value === 0) errors.amount = 'Jumlah minimal 1.'
  else if (amount.value > MAX_AMOUNT) errors.amount = 'Jumlah maksimal 10.000.'

  if (!base || amount.status !== 'ok' || Object.keys(errors).length > 0) return { ok: false, errors }
  return { ok: true, base, amount: amount.value }
}
