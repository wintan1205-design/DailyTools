import { describe, expect, it } from 'vitest'
import { parseIsoDate } from '@/lib/dates'
import { calculateAge, validateAgeInput } from './calc'

const d = (s: string) => parseIsoDate(s)!

describe('calculateAge', () => {
  it('contoh di halaman: 17 Agustus 2000 → 17 Agustus 2026', () => {
    const r = calculateAge(d('2000-08-17'), d('2026-08-17'))
    expect(r.age).toMatchObject({ years: 26, months: 0, days: 0, totalMonths: 312, totalDays: 9496 })
    expect(r.totalWeeks).toBe(1356)
    expect(r.weekRemainderDays).toBe(4)
    expect(r.totalHours).toBe(227_904)
    expect(r.daysToNextBirthday).toBe(0)
    expect(r.nextAge).toBe(26)
  })

  it('tanggal normal dan ulang tahun berikutnya', () => {
    const r = calculateAge(d('1990-05-20'), d('2026-12-14'))
    expect(r.age).toMatchObject({ years: 36, months: 6, days: 24 })
    expect(r.nextBirthday).toEqual({ year: 2027, month: 5, day: 20 })
    expect(r.nextAge).toBe(37)
    expect(r.daysToNextBirthday).toBe(157)
  })

  it('sehari sebelum ulang tahun', () => {
    const r = calculateAge(d('2000-08-17'), d('2026-08-16'))
    expect(r.age).toMatchObject({ years: 25, months: 11, days: 30 })
    expect(r.daysToNextBirthday).toBe(1)
    expect(r.nextAge).toBe(26)
  })

  it('lahir hari ini: umur 0', () => {
    const r = calculateAge(d('2026-12-14'), d('2026-12-14'))
    expect(r.age).toMatchObject({ years: 0, months: 0, days: 0, totalDays: 0 })
    expect(r.totalHours).toBe(0)
  })

  it('lahir 29 Februari: ulang tahun di tahun biasa jatuh 28 Februari', () => {
    const r = calculateAge(d('2004-02-29'), d('2027-02-01'))
    expect(r.age).toMatchObject({ years: 22, months: 11, days: 3 })
    expect(r.nextBirthday).toEqual({ year: 2027, month: 2, day: 28 })
    expect(r.daysToNextBirthday).toBe(27)
    expect(r.nextAge).toBe(23)
    expect(r.leapDayShifted).toBe(true)
  })

  it('lahir 29 Februari: di tahun kabisat tetap 29 Februari', () => {
    const r = calculateAge(d('2004-02-29'), d('2028-01-01'))
    expect(r.nextBirthday).toEqual({ year: 2028, month: 2, day: 29 })
    expect(r.leapDayShifted).toBe(false)
    // Pada 28 Februari tahun biasa, umur sudah bertambah (konsisten dengan ulang tahun 28 Februari).
    const onShifted = calculateAge(d('2004-02-29'), d('2027-02-28'))
    expect(onShifted.age).toMatchObject({ years: 23, months: 0, days: 0 })
    expect(onShifted.daysToNextBirthday).toBe(0)
  })

  it('menolak tanggal lahir setelah tanggal acuan', () => {
    expect(() => calculateAge(d('2027-01-01'), d('2026-12-14'))).toThrow(RangeError)
  })
})

describe('validateAgeInput', () => {
  it('input sah', () => {
    expect(validateAgeInput({ birth: '2000-08-17', target: '2026-08-17' })).toMatchObject({ ok: true })
  })

  it('tanggal lahir di masa depan ditolak', () => {
    const v = validateAgeInput({ birth: '2030-01-01', target: '2026-12-14' })
    expect(v.ok).toBe(false)
    if (!v.ok) expect(v.errors.birth).toMatch(/tidak boleh setelah/)
  })

  it('kosong, null, dan tanggal tidak valid', () => {
    const v = validateAgeInput({ birth: '', target: null })
    expect(v.ok).toBe(false)
    if (!v.ok) {
      expect(v.errors.birth).toBeDefined()
      expect(v.errors.target).toBeDefined()
    }
    const w = validateAgeInput({ birth: '2026-02-30', target: '2026-12-14' })
    expect(w.ok).toBe(false)
    if (!w.ok) expect(w.errors.birth).toMatch(/tidak valid/)
    expect(validateAgeInput({}).ok).toBe(false)
  })
})
