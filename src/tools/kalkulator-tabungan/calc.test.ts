import { describe, expect, it } from 'vitest'
import { calculateSavings, describeTerm, toMonths, validateSavingsInput, type SavingsResult } from './calc'

function expectFinite(r: SavingsResult) {
  for (const v of Object.values(r)) {
    expect(Number.isFinite(v)).toBe(true)
    expect(Object.is(v, -0)).toBe(false)
  }
}

describe('calculateSavings', () => {
  it('contoh di halaman: Rp10 juta + Rp1 juta/bulan, 6% p.a., 12 bulan', () => {
    // Dicek terpisah dengan presisi 40 digit: 22.952.340,4915...
    const r = calculateSavings(10_000_000, 1_000_000, 6, 12)
    expect(r.totalDeposited).toBe(22_000_000)
    expect(r.totalInterest).toBe(952_340.49)
    expect(r.finalBalance).toBe(22_952_340.49)
  })

  it('hanya setoran rutin: Rp500.000/bulan, 4% p.a., 60 bulan', () => {
    const r = calculateSavings(0, 500_000, 4, 60)
    expect(r.totalDeposited).toBe(30_000_000)
    expect(r.finalBalance).toBe(33_149_489.09)
    expect(r.totalInterest).toBe(3_149_489.09)
  })

  it('hanya saldo awal: Rp10 juta, 5% p.a., 36 bulan', () => {
    const r = calculateSavings(10_000_000, 0, 5, 36)
    expect(r.totalDeposited).toBe(10_000_000)
    expect(r.finalBalance).toBe(11_614_722.31)
  })

  it('bunga 0%: saldo akhir = total disetor (tanpa pembagian dengan nol)', () => {
    const r = calculateSavings(1_000_000, 500_000, 0, 24)
    expect(r.finalBalance).toBe(13_000_000)
    expect(r.totalDeposited).toBe(13_000_000)
    expect(r.totalInterest).toBe(0)
    expectFinite(r)
  })

  it('setoran 1 bulan dianggap di akhir bulan (belum berbunga)', () => {
    const r = calculateSavings(0, 1_000_000, 12, 1)
    expect(r.finalBalance).toBe(1_000_000)
    expect(r.totalInterest).toBe(0)
  })

  it('nilai ekstrem tetap angka terhingga', () => {
    for (const [a, d, rate, n] of [
      [1, 0, 0, 1],
      [0, 1, 100, 600],
      [1_000_000_000_000, 1_000_000_000_000, 100, 600],
      [1_000_000_000_000, 0, 0, 600],
      [3, 7, 33.33, 7],
    ]) {
      expectFinite(calculateSavings(a, d, rate, n))
    }
  })

  it('menolak angka tidak sah', () => {
    expect(() => calculateSavings(0, 0, 5, 12)).toThrow(RangeError)
    expect(() => calculateSavings(-1, 100, 5, 12)).toThrow(RangeError)
    expect(() => calculateSavings(100, -1, 5, 12)).toThrow(RangeError)
    expect(() => calculateSavings(Number.NaN, 100, 5, 12)).toThrow(RangeError)
    expect(() => calculateSavings(100, Number.POSITIVE_INFINITY, 5, 12)).toThrow(RangeError)
    expect(() => calculateSavings(100, 100, -1, 12)).toThrow(RangeError)
    expect(() => calculateSavings(100, 100, 101, 12)).toThrow(RangeError)
    expect(() => calculateSavings(100, 100, 5, 0)).toThrow(RangeError)
    expect(() => calculateSavings(100, 100, 5, 1.5)).toThrow(RangeError)
    expect(() => calculateSavings(100, 100, 5, 601)).toThrow(RangeError)
  })
})

describe('toMonths dan describeTerm', () => {
  it('mengubah tahun ke bulan', () => {
    expect(toMonths(12, 'bulan')).toBe(12)
    expect(toMonths(2, 'tahun')).toBe(24)
    expect(toMonths(50, 'tahun')).toBe(600)
  })
  it('menulis jangka waktu', () => {
    expect(describeTerm(18, 'bulan')).toBe('18 bulan')
    expect(describeTerm(24, 'tahun')).toBe('2 tahun (24 bulan)')
  })
})

describe('validateSavingsInput', () => {
  const ok = { initial: '10.000.000', deposit: '1.000.000', rate: '6', term: '12' }

  it('menerima input sah dalam satuan bulan dan tahun', () => {
    expect(validateSavingsInput(ok, 'bulan')).toEqual({ ok: true, initial: 10_000_000, deposit: 1_000_000, rate: 6, months: 12 })
    expect(validateSavingsInput({ ...ok, term: '1' }, 'tahun')).toMatchObject({ ok: true, months: 12 })
    expect(validateSavingsInput({ ...ok, term: '50' }, 'tahun')).toMatchObject({ ok: true, months: 600 })
    expect(validateSavingsInput({ ...ok, term: '600' }, 'bulan')).toMatchObject({ ok: true, months: 600 })
    expect(validateSavingsInput(ok)).toMatchObject({ ok: true, months: 12 })
  })

  it('saldo awal atau setoran boleh 0, tapi tidak keduanya', () => {
    expect(validateSavingsInput({ ...ok, initial: '0' })).toMatchObject({ ok: true, initial: 0 })
    expect(validateSavingsInput({ ...ok, deposit: '0' })).toMatchObject({ ok: true, deposit: 0 })
    const r = validateSavingsInput({ ...ok, initial: '0', deposit: '0' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.deposit).toMatch(/sama-sama Rp0/)
  })

  it('bunga 0% dan desimal diterima', () => {
    expect(validateSavingsInput({ ...ok, rate: '0' })).toMatchObject({ ok: true, rate: 0 })
    expect(validateSavingsInput({ ...ok, rate: '3,5' })).toMatchObject({ ok: true, rate: 3.5 })
  })

  it('kosong, null, undefined, dan bukan angka', () => {
    for (const v of ['', null, undefined]) {
      const r = validateSavingsInput({ initial: v, deposit: v, rate: v, term: v })
      expect(r.ok).toBe(false)
      if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['deposit', 'initial', 'rate', 'term'])
    }
    const r = validateSavingsInput({ initial: 'a', deposit: 'b', rate: 'c', term: 'd' })
    expect(r.ok).toBe(false)
    if (!r.ok) for (const m of Object.values(r.errors)) expect(m).toMatch(/angka/)
  })

  it.each([
    ['initial', '-1', 'bulan', /negatif/],
    ['initial', '1.000.000.000.001', 'bulan', /Maksimal Rp1 triliun/],
    ['deposit', '-500', 'bulan', /negatif/],
    ['deposit', '1.000.000.000.001', 'bulan', /Maksimal Rp1 triliun/],
    ['rate', '-0,5', 'bulan', /negatif/],
    ['rate', '101', 'bulan', /maksimal 100%/],
    ['term', '0', 'bulan', /minimal 1 bulan/],
    ['term', '0', 'tahun', /minimal 1 tahun/],
    ['term', '-3', 'bulan', /negatif/],
    ['term', '601', 'bulan', /maksimal 600 bulan/],
    ['term', '51', 'tahun', /maksimal 50 tahun/],
    ['term', '1,5', 'tahun', /bilangan bulat/],
    ['term', '12.5', 'bulan', /bilangan bulat/],
  ] as const)('%s = %s (%s) ditolak', (field, value, unit, message) => {
    const r = validateSavingsInput({ ...ok, [field]: value }, unit)
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors[field]).toMatch(message)
  })

  it('menolak hasil di atas batas presisi', () => {
    const r = validateSavingsInput({ initial: '1.000.000.000.000', deposit: '0', rate: '100', term: '50' }, 'tahun')
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.term).toMatch(/terlalu besar/)
  })
})
