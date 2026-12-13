import { describe, expect, it } from 'vitest'
import { parseIsoDate } from '@/lib/dates'
import { calculateDateDiff, shiftDate, validateDiffInput, validateShiftInput } from './calc'

const d = (s: string) => parseIsoDate(s)!

describe('calculateDateDiff', () => {
  it('contoh di halaman: 1–31 Januari 2026', () => {
    const r = calculateDateDiff(d('2026-01-01'), d('2026-01-31'))
    expect(r.diff).toMatchObject({ years: 0, months: 0, days: 30, totalDays: 30 })
    expect(r.weeks).toBe(4)
    expect(r.weekRemainderDays).toBe(2)
    expect(r.totalDaysInclusive).toBe(31)
    expect(r.workdays).toBe(22)
    expect(r.swapped).toBe(false)
  })

  it('lintas Februari tahun kabisat vs biasa', () => {
    expect(calculateDateDiff(d('2024-02-01'), d('2024-03-01')).diff).toMatchObject({ months: 1, days: 0, totalDays: 29 })
    expect(calculateDateDiff(d('2025-02-01'), d('2025-03-01')).diff.totalDays).toBe(28)
    expect(calculateDateDiff(d('2023-12-31'), d('2025-01-01')).diff).toMatchObject({ years: 1, months: 0, days: 1, totalDays: 367 })
  })

  it('tanggal akhir lebih awal: selisih absolut + keterangan dibalik', () => {
    const r = calculateDateDiff(d('2026-01-31'), d('2026-01-01'))
    expect(r.swapped).toBe(true)
    expect(r.diff.totalDays).toBe(30)
    expect(r.start).toEqual(d('2026-01-01'))
  })

  it('tanggal sama', () => {
    const r = calculateDateDiff(d('2026-12-14'), d('2026-12-14'))
    expect(r.diff.totalDays).toBe(0)
    expect(r.totalDaysInclusive).toBe(1)
    expect(r.workdays).toBe(1)
  })
})

describe('shiftDate', () => {
  const base = d('2026-12-14')
  it('tambah hari (contoh di halaman)', () => {
    expect(shiftDate(base, 'tambah', 100, 'hari')?.result).toEqual(d('2027-03-24'))
  })
  it('kurangi hari', () => {
    expect(shiftDate(base, 'kurangi', 14, 'hari')?.result).toEqual(d('2026-11-30'))
  })
  it('tambah dan kurangi minggu', () => {
    expect(shiftDate(base, 'tambah', 2, 'minggu')?.result).toEqual(d('2026-12-28'))
    expect(shiftDate(base, 'kurangi', 1, 'minggu')?.result).toEqual(d('2026-12-07'))
  })
  it('tambah dan kurangi bulan (dengan geser akhir bulan)', () => {
    expect(shiftDate(base, 'tambah', 3, 'bulan')?.result).toEqual(d('2027-03-14'))
    expect(shiftDate(base, 'kurangi', 12, 'bulan')?.result).toEqual(d('2025-12-14'))
    const r = shiftDate(d('2026-01-31'), 'tambah', 1, 'bulan')
    expect(r?.result).toEqual(d('2026-02-28'))
    expect(r?.clamped).toBe(true)
  })
  it('tambah dan kurangi tahun (29 Februari)', () => {
    expect(shiftDate(base, 'tambah', 5, 'tahun')?.result).toEqual(d('2031-12-14'))
    expect(shiftDate(d('2024-02-29'), 'tambah', 1, 'tahun')?.result).toEqual(d('2025-02-28'))
    expect(shiftDate(d('2024-02-29'), 'tambah', 4, 'tahun')).toMatchObject({ result: d('2028-02-29'), clamped: false })
    expect(shiftDate(base, 'kurangi', 10, 'tahun')?.result).toEqual(d('2016-12-14'))
  })
  it('null jika keluar dari tahun 1000–9999', () => {
    expect(shiftDate(d('9990-01-01'), 'tambah', 100, 'tahun')).toBeNull()
    expect(shiftDate(d('1001-01-01'), 'kurangi', 10_000, 'hari')).toBeNull()
  })
  it('jumlah di luar 1–10.000 dilempar error', () => {
    expect(() => shiftDate(base, 'tambah', 0, 'hari')).toThrow(RangeError)
    expect(() => shiftDate(base, 'tambah', 10_001, 'hari')).toThrow(RangeError)
    expect(() => shiftDate(base, 'tambah', 1.5, 'hari')).toThrow(RangeError)
  })
})

describe('validasi', () => {
  it('mode selisih', () => {
    expect(validateDiffInput({ start: '2026-01-01', end: '2026-01-31' }).ok).toBe(true)
    const v = validateDiffInput({ start: '', end: '2026-02-30' })
    expect(v.ok).toBe(false)
    if (!v.ok) {
      expect(v.errors.start).toBe('Pilih tanggal mulai.')
      expect(v.errors.end).toMatch(/tidak valid/)
    }
    expect(validateDiffInput({}).ok).toBe(false)
  })
  it('mode tambah/kurangi', () => {
    expect(validateShiftInput({ base: '2026-12-14', amount: '100' })).toMatchObject({ ok: true, amount: 100 })
    for (const [amount, msg] of [
      ['', /Masukkan/],
      ['2,5', /bulat/],
      ['abc', /angka/],
      ['-3', /negatif/],
      ['0', /minimal 1/],
      ['10001', /maksimal 10.000/],
    ] as const) {
      const v = validateShiftInput({ base: '2026-12-14', amount })
      expect(v.ok, amount).toBe(false)
      if (!v.ok) expect(v.errors.amount).toMatch(msg)
    }
    expect(validateShiftInput({ base: null, amount: null }).ok).toBe(false)
  })
})
