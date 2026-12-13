import { describe, expect, it } from 'vitest'
import { calculateInterest, validateInterestInput, type InterestResult } from './calc'

function expectFinite(r: InterestResult) {
  for (const v of Object.values(r)) {
    if (typeof v === 'number') {
      expect(Number.isFinite(v)).toBe(true)
      expect(Object.is(v, -0)).toBe(false)
    }
  }
}

describe('calculateInterest: Bunga Tunggal', () => {
  it('contoh di halaman: Rp10 juta, 6%, 2 tahun', () => {
    const r = calculateInterest(10_000_000, 6, 24, 'tunggal')
    expect(r.interest).toBe(1_200_000)
    expect(r.finalValue).toBe(11_200_000)
    expect(r.growthPercent).toBe(12)
    expect(r.compounding).toBeNull()
  })

  it('jangka waktu dalam bulan: 18 bulan = 1,5 tahun', () => {
    const r = calculateInterest(10_000_000, 6, 18, 'tunggal')
    expect(r.interest).toBe(900_000)
    expect(r.finalValue).toBe(10_900_000)
  })

  it('1 bulan', () => {
    expect(calculateInterest(12_000_000, 10, 1, 'tunggal').interest).toBe(100_000)
  })
})

describe('calculateInterest: Bunga Majemuk', () => {
  it('contoh di halaman: tahunan, Rp10 juta, 6%, 2 tahun', () => {
    const r = calculateInterest(10_000_000, 6, 24, 'majemuk', 'tahunan')
    expect(r.interest).toBe(1_236_000)
    expect(r.finalValue).toBe(11_236_000)
    expect(r.growthPercent).toBe(12.36)
    expect(r.compounding).toBe('tahunan')
  })

  it('bulanan, Rp10 juta, 6%, 2 tahun (24 periode)', () => {
    const r = calculateInterest(10_000_000, 6, 24, 'majemuk', 'bulanan')
    expect(r.finalValue).toBe(11_271_597.76)
    expect(r.interest).toBe(1_271_597.76)
    expect(r.growthPercent).toBe(12.72)
  })

  it('bulanan dengan satuan bulan: Rp5 juta, 5%, 18 bulan', () => {
    expect(calculateInterest(5_000_000, 5, 18, 'majemuk', 'bulanan').finalValue).toBe(5_388_581.05)
  })

  it('tahunan dengan jangka bukan kelipatan 12: 18 bulan → N = 1,5', () => {
    expect(calculateInterest(10_000_000, 6, 18, 'majemuk', 'tahunan').finalValue).toBe(10_913_367.95)
  })

  it('urutan wajar: tunggal < majemuk tahunan < majemuk bulanan', () => {
    const a = calculateInterest(10_000_000, 6, 60, 'tunggal').interest
    const b = calculateInterest(10_000_000, 6, 60, 'majemuk', 'tahunan').interest
    const c = calculateInterest(10_000_000, 6, 60, 'majemuk', 'bulanan').interest
    expect(a).toBeLessThan(b)
    expect(b).toBeLessThan(c)
  })

  it('1 tahun majemuk tahunan sama dengan bunga tunggal', () => {
    expect(calculateInterest(10_000_000, 6, 12, 'majemuk', 'tahunan').interest).toBe(
      calculateInterest(10_000_000, 6, 12, 'tunggal').interest,
    )
  })
})

describe('calculateInterest: umum', () => {
  it('bunga 0%: bunga nol untuk semua jenis (tanpa pembagian dengan nol)', () => {
    for (const [type, comp] of [
      ['tunggal', 'tahunan'],
      ['majemuk', 'tahunan'],
      ['majemuk', 'bulanan'],
    ] as const) {
      const r = calculateInterest(10_000_000, 0, 24, type, comp)
      expect(r.interest).toBe(0)
      expect(r.finalValue).toBe(10_000_000)
      expect(r.growthPercent).toBe(0)
      expectFinite(r)
    }
  })

  it('nilai ekstrem tetap angka terhingga', () => {
    for (const type of ['tunggal', 'majemuk'] as const) {
      for (const comp of ['bulanan', 'tahunan'] as const) {
        for (const [p, rate, n] of [
          [1, 0, 1],
          [1, 100, 600],
          [1_000_000_000_000, 100, 600],
          [7, 33.33, 7],
        ]) {
          expectFinite(calculateInterest(p, rate, n, type, comp))
        }
      }
    }
  })

  it('menolak angka tidak sah', () => {
    expect(() => calculateInterest(0, 6, 12, 'tunggal')).toThrow(RangeError)
    expect(() => calculateInterest(-1, 6, 12, 'tunggal')).toThrow(RangeError)
    expect(() => calculateInterest(Number.NaN, 6, 12, 'tunggal')).toThrow(RangeError)
    expect(() => calculateInterest(Number.POSITIVE_INFINITY, 6, 12, 'majemuk')).toThrow(RangeError)
    expect(() => calculateInterest(100, -1, 12, 'tunggal')).toThrow(RangeError)
    expect(() => calculateInterest(100, 100.5, 12, 'tunggal')).toThrow(RangeError)
    expect(() => calculateInterest(100, 6, 0, 'tunggal')).toThrow(RangeError)
    expect(() => calculateInterest(100, 6, 2.5, 'majemuk')).toThrow(RangeError)
    expect(() => calculateInterest(100, 6, 601, 'majemuk')).toThrow(RangeError)
  })
})

describe('validateInterestInput', () => {
  const ok = { principal: '10.000.000', rate: '6', term: '2' }

  it('menerima input sah dalam satuan tahun dan bulan', () => {
    expect(validateInterestInput(ok)).toEqual({ ok: true, principal: 10_000_000, rate: 6, months: 24 })
    expect(validateInterestInput({ ...ok, term: '18' }, { unit: 'bulan' })).toMatchObject({ ok: true, months: 18 })
    expect(validateInterestInput({ ...ok, term: '50' }, { unit: 'tahun' })).toMatchObject({ ok: true, months: 600 })
    expect(validateInterestInput({ ...ok, term: '600' }, { unit: 'bulan' })).toMatchObject({ ok: true, months: 600 })
    expect(validateInterestInput({ ...ok, rate: '0' })).toMatchObject({ ok: true, rate: 0 })
    expect(validateInterestInput({ ...ok, rate: '4,25' })).toMatchObject({ ok: true, rate: 4.25 })
  })

  it('kosong, null, undefined, dan bukan angka', () => {
    for (const v of ['', null, undefined]) {
      const r = validateInterestInput({ principal: v, rate: v, term: v })
      expect(r.ok).toBe(false)
      if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['principal', 'rate', 'term'])
    }
    const r = validateInterestInput({ principal: 'x', rate: 'y', term: 'z' })
    expect(r.ok).toBe(false)
    if (!r.ok) for (const m of Object.values(r.errors)) expect(m).toMatch(/angka/)
  })

  it.each([
    ['principal', '0', 'tahun', /lebih dari Rp0/],
    ['principal', '-100', 'tahun', /negatif/],
    ['principal', '1.000.000.000.001', 'tahun', /Maksimal Rp1 triliun/],
    ['rate', '-2', 'tahun', /negatif/],
    ['rate', '150', 'tahun', /maksimal 100%/],
    ['term', '0', 'tahun', /minimal 1 tahun/],
    ['term', '-1', 'bulan', /negatif/],
    ['term', '51', 'tahun', /maksimal 50 tahun/],
    ['term', '601', 'bulan', /maksimal 600 bulan/],
    ['term', '2,5', 'tahun', /bilangan bulat/],
    ['term', '6.5', 'bulan', /bilangan bulat/],
  ] as const)('%s = %s (%s) ditolak', (field, value, unit, message) => {
    const r = validateInterestInput({ ...ok, [field]: value }, { unit })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors[field]).toMatch(message)
  })

  it('menolak hasil majemuk di atas batas presisi, tapi bunga tunggal yang sama tetap sah', () => {
    const big = { principal: '1.000.000.000.000', rate: '100', term: '50' }
    const r = validateInterestInput(big, { unit: 'tahun', type: 'majemuk', compounding: 'bulanan' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.term).toMatch(/terlalu besar/)
    expect(validateInterestInput(big, { unit: 'tahun', type: 'tunggal' }).ok).toBe(true)
  })
})
