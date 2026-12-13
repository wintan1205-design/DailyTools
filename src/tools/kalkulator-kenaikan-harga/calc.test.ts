import { describe, expect, it } from 'vitest'
import { calculatePriceIncrease, MAX_RESULT, validatePriceIncreaseInput, type PriceIncreaseResult } from './calc'

function expectFinite(r: PriceIncreaseResult) {
  for (const v of Object.values(r)) {
    expect(Number.isFinite(v)).toBe(true)
    expect(Object.is(v, -0)).toBe(false)
  }
}

describe('calculatePriceIncrease', () => {
  it('contoh di halaman: Rp50.000 naik 15%', () => {
    expect(calculatePriceIncrease(50_000, 15)).toEqual({ price: 50_000, rate: 15, increase: 7_500, newPrice: 57_500 })
  })

  it('contoh lain di halaman', () => {
    expect(calculatePriceIncrease(12_500, 8)).toMatchObject({ increase: 1_000, newPrice: 13_500 })
    expect(calculatePriceIncrease(2_000_000, 7.5)).toMatchObject({ increase: 150_000, newPrice: 2_150_000 })
  })

  it('kenaikan 100% dan 200%', () => {
    expect(calculatePriceIncrease(10_000, 100).newPrice).toBe(20_000)
    expect(calculatePriceIncrease(10_000, 200).newPrice).toBe(30_000)
  })

  it('hasil sampai sen', () => {
    expect(calculatePriceIncrease(999, 3.3)).toMatchObject({ increase: 32.97, newPrice: 1_031.97 })
    expect(calculatePriceIncrease(1, 0.01)).toMatchObject({ increase: 0, newPrice: 1 })
  })

  it('batas atas tetap terhingga dan di bawah Rp100 triliun', () => {
    const r = calculatePriceIncrease(990_000_000_000, 10_000)
    expectFinite(r)
    expect(r.newPrice).toBeLessThanOrEqual(MAX_RESULT)
    expectFinite(calculatePriceIncrease(1, 10_000))
    expectFinite(calculatePriceIncrease(1_000_000_000_000, 0.01))
  })

  it('menolak angka tidak sah', () => {
    expect(() => calculatePriceIncrease(0, 10)).toThrow(RangeError)
    expect(() => calculatePriceIncrease(-1, 10)).toThrow(RangeError)
    expect(() => calculatePriceIncrease(Number.NaN, 10)).toThrow(RangeError)
    expect(() => calculatePriceIncrease(Number.POSITIVE_INFINITY, 10)).toThrow(RangeError)
    expect(() => calculatePriceIncrease(100, 0)).toThrow(RangeError)
    expect(() => calculatePriceIncrease(100, -5)).toThrow(RangeError)
    expect(() => calculatePriceIncrease(100, 10_000.01)).toThrow(RangeError)
    expect(() => calculatePriceIncrease(1_000_000_000_000, 10_000)).toThrow(RangeError)
  })
})

describe('validatePriceIncreaseInput', () => {
  it('input sah', () => {
    expect(validatePriceIncreaseInput({ price: '50.000', rate: '15' })).toEqual({ ok: true, price: 50_000, rate: 15 })
    expect(validatePriceIncreaseInput({ price: 'Rp2.000.000', rate: '7,5' })).toEqual({ ok: true, price: 2_000_000, rate: 7.5 })
    expect(validatePriceIncreaseInput({ price: '1', rate: '10000' }).ok).toBe(true)
    expect(validatePriceIncreaseInput({ price: '1.000.000.000.000', rate: '1000' }).ok).toBe(true)
  })

  it('kosong, null, dan undefined', () => {
    for (const v of ['', ' ', null, undefined]) {
      const r = validatePriceIncreaseInput({ price: v, rate: v })
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.price).toMatch(/Masukkan/)
        expect(r.errors.rate).toMatch(/Masukkan/)
      }
    }
    expect(validatePriceIncreaseInput({}).ok).toBe(false)
  })

  it('bukan angka', () => {
    const r = validatePriceIncreaseInput({ price: 'lima puluh', rate: 'abc' })
    expect(!r.ok && r.errors.price).toMatch(/hanya boleh berisi angka/)
    expect(!r.ok && r.errors.rate).toMatch(/hanya boleh berisi angka/)
  })

  it('nol, negatif, dan melebihi batas', () => {
    const zero = validatePriceIncreaseInput({ price: '0', rate: '0' })
    expect(!zero.ok && zero.errors.price).toMatch(/lebih dari Rp0/)
    expect(!zero.ok && zero.errors.rate).toMatch(/lebih dari 0%/)
    const neg = validatePriceIncreaseInput({ price: '-1.000', rate: '-10' })
    expect(!neg.ok && neg.errors.price).toMatch(/negatif/)
    expect(!neg.ok && neg.errors.rate).toMatch(/Kalkulator Diskon/)
    const big = validatePriceIncreaseInput({ price: '1.000.000.000.001', rate: '10000,01' })
    expect(!big.ok && big.errors.price).toMatch(/Maksimal Rp1 triliun/)
    expect(!big.ok && big.errors.rate).toMatch(/maksimal 10.000%/)
  })

  it('harga baru di atas Rp100 triliun ditolak dengan pesan jelas', () => {
    const r = validatePriceIncreaseInput({ price: '1.000.000.000.000', rate: '10000' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.rate).toMatch(/Rp100 triliun/)
    expect(validatePriceIncreaseInput({ price: '1.000.000.000.000', rate: '9900' }).ok).toBe(true)
  })

  it('input sah selalu menghasilkan angka terhingga', () => {
    for (const [price, rate] of [
      ['1', '0,01'],
      ['1', '10000'],
      ['1.000.000.000.000', '9900'],
      ['7', '33,33'],
    ]) {
      const v = validatePriceIncreaseInput({ price, rate })
      expect(v.ok).toBe(true)
      if (v.ok) expectFinite(calculatePriceIncrease(v.price, v.rate))
    }
  })
})
