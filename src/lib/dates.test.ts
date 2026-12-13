import { describe, expect, it } from 'vitest'
import {
  addMonths,
  calendarDiff,
  countWeekdaysInclusive,
  dayName,
  daysInMonth,
  formatLongDateId,
  isLeapYear,
  parseIsoDate,
  toIsoDate,
  weekday,
} from './dates'

const d = (s: string) => parseIsoDate(s)!

describe('dates', () => {
  it('tahun kabisat', () => {
    expect(isLeapYear(2024)).toBe(true)
    expect(isLeapYear(2026)).toBe(false)
    expect(isLeapYear(1900)).toBe(false)
    expect(isLeapYear(2000)).toBe(true)
    expect(daysInMonth(2024, 2)).toBe(29)
    expect(daysInMonth(2025, 2)).toBe(28)
  })

  it('parseIsoDate menolak tanggal yang tidak ada atau format salah', () => {
    expect(parseIsoDate('2026-02-29')).toBeNull()
    expect(parseIsoDate('2024-02-29')).toEqual({ year: 2024, month: 2, day: 29 })
    expect(parseIsoDate('2026-13-01')).toBeNull()
    expect(parseIsoDate('0999-01-01')).toBeNull()
    expect(parseIsoDate('17/08/2000')).toBeNull()
    expect(parseIsoDate('')).toBeNull()
    expect(parseIsoDate(null)).toBeNull()
    expect(parseIsoDate(undefined)).toBeNull()
    expect(toIsoDate(d('2000-08-17'))).toBe('2000-08-17')
  })

  it('nama hari bahasa Indonesia', () => {
    expect(dayName(d('2000-08-17'))).toBe('Kamis')
    expect(dayName(d('1945-08-17'))).toBe('Jumat')
    expect(dayName(d('2026-12-14'))).toBe('Senin')
    expect(dayName(d('1969-12-31'))).toBe('Rabu')
    expect(weekday(d('2026-12-13'))).toBe(0)
    expect(formatLongDateId(d('2026-12-14'))).toBe('Senin, 14 Desember 2026')
  })

  it('addMonths menggeser ke akhir bulan bila perlu', () => {
    expect(addMonths(d('2026-01-31'), 1)).toEqual({ year: 2026, month: 2, day: 28 })
    expect(addMonths(d('2024-01-31'), 1)).toEqual({ year: 2024, month: 2, day: 29 })
    expect(addMonths(d('2024-02-29'), 12)).toEqual({ year: 2025, month: 2, day: 28 })
    expect(addMonths(d('2026-03-15'), -3)).toEqual({ year: 2025, month: 12, day: 15 })
  })

  it('calendarDiff', () => {
    expect(calendarDiff(d('2000-08-17'), d('2026-08-17'))).toMatchObject({ years: 26, months: 0, days: 0, totalDays: 9496 })
    expect(calendarDiff(d('2026-01-31'), d('2026-03-01'))).toMatchObject({ years: 0, months: 1, days: 1 })
    expect(calendarDiff(d('2026-05-10'), d('2026-05-10'))).toMatchObject({ years: 0, months: 0, days: 0, totalDays: 0 })
    expect(() => calendarDiff(d('2026-05-11'), d('2026-05-10'))).toThrow(RangeError)
  })

  it('hari kerja Senin–Jumat (inklusif)', () => {
    expect(countWeekdaysInclusive(d('2026-01-01'), d('2026-01-31'))).toBe(22)
    expect(countWeekdaysInclusive(d('2026-12-12'), d('2026-12-13'))).toBe(0) // Sabtu–Minggu
    expect(countWeekdaysInclusive(d('2026-12-14'), d('2026-12-14'))).toBe(1)
    expect(countWeekdaysInclusive(d('2026-12-14'), d('2026-12-20'))).toBe(5)
  })
})
