import {
  addMonths,
  calendarDiff,
  compareDates,
  dayNumber,
  parseIsoDate,
  type CalendarDate,
  type CalendarDiff,
} from '@/lib/dates'

/**
 * Logika Kalkulator Umur (murni, tanpa tampilan) agar mudah diuji.
 *
 * Umur = selisih kalender dari tanggal lahir sampai tanggal acuan:
 *   tahun penuh, lalu bulan penuh, lalu sisa hari.
 * Ulang tahun 29 Februari: di tahun biasa (bukan kabisat) dianggap jatuh pada 28 Februari.
 */

export interface AgeResult {
  birth: CalendarDate
  target: CalendarDate
  age: CalendarDiff
  totalWeeks: number
  /** Sisa hari setelah minggu penuh. */
  weekRemainderDays: number
  /** Perkiraan total jam (total hari × 24). */
  totalHours: number
  /** Ulang tahun berikutnya (atau hari ini jika tanggal acuan adalah hari ulang tahun). */
  nextBirthday: CalendarDate
  /** Hari menuju ulang tahun berikutnya; 0 = hari ini ulang tahun. */
  daysToNextBirthday: number
  /** Umur yang dicapai pada ulang tahun tersebut. */
  nextAge: number
  /** true jika lahir 29 Februari dan ulang tahun berikutnya digeser ke 28 Februari. */
  leapDayShifted: boolean
}

export function calculateAge(birth: CalendarDate, target: CalendarDate): AgeResult {
  if (compareDates(birth, target) > 0) throw new RangeError('Tanggal lahir tidak boleh setelah tanggal acuan.')
  const age = calendarDiff(birth, target)
  const isBirthdayToday = age.months === 0 && age.days === 0
  const nextAge = isBirthdayToday ? age.years : age.years + 1
  const nextBirthday = addMonths(birth, nextAge * 12)
  return {
    birth,
    target,
    age,
    totalWeeks: Math.floor(age.totalDays / 7),
    weekRemainderDays: age.totalDays % 7,
    totalHours: age.totalDays * 24,
    nextBirthday,
    daysToNextBirthday: dayNumber(nextBirthday) - dayNumber(target),
    nextAge,
    leapDayShifted: birth.month === 2 && birth.day === 29 && nextBirthday.day === 28,
  }
}

export interface AgeInput {
  birth: string
  target: string
}

export type AgeErrors = Partial<Record<keyof AgeInput, string>>

export type AgeValidation =
  | { ok: true; birth: CalendarDate; target: CalendarDate }
  | { ok: false; errors: AgeErrors }

export function validateAgeInput(input: { [K in keyof AgeInput]?: string | null }): AgeValidation {
  const errors: AgeErrors = {}
  const birth = parseIsoDate(input.birth)
  const target = parseIsoDate(input.target)
  if (!input.birth?.trim()) errors.birth = 'Pilih tanggal lahir.'
  else if (!birth) errors.birth = 'Tanggal lahir tidak valid. Pilih tanggal antara tahun 1000 dan 9999.'
  if (!input.target?.trim()) errors.target = 'Pilih tanggal acuan (biasanya hari ini).'
  else if (!target) errors.target = 'Tanggal acuan tidak valid. Pilih tanggal antara tahun 1000 dan 9999.'
  if (birth && target && compareDates(birth, target) > 0) {
    errors.birth = 'Tanggal lahir tidak boleh setelah tanggal acuan (tidak bisa di masa depan).'
  }
  if (Object.keys(errors).length > 0 || !birth || !target) return { ok: false, errors }
  return { ok: true, birth, target }
}
