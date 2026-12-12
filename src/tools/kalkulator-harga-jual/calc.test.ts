import { describe, expect, it } from 'vitest'
import { calculateMargin } from '../kalkulator-margin/calc'
import { calculateSellingPrice, validateSellingPriceInput } from './calc'

describe('calculateSellingPrice', () => {
  it('contoh di halaman: HPP Rp100.000, target margin 30%', () => {
    const r = calculateSellingPrice(100_000, 30)
    expect(r.price).toBe(142_857.14)
    expect(r.profit).toBe(42_857.14)
    expect(r.margin).toBe(30)
    expect(r.markup).toBe(42.86)
    expect(r.roundedUpHundred).toBe(142_900)
  })

  it.each([
    // [HPP, target margin, harga jual, keuntungan, markup setara]
    [100_000, 50, 200_000, 100_000, 100],
    [100_000, 20, 125_000, 25_000, 25],
    [60_000, 40, 100_000, 40_000, 66.67],
    [4_000, 50, 8_000, 4_000, 100],
    [75_000, 25, 100_000, 25_000, 33.33],
    [10_000, 12.5, 11_428.57, 1_428.57, 14.29],
    [1, 50, 2, 1, 100],
  ])('HPP %s, margin %s%% → harga jual %s, untung %s, markup %s%%', (hpp, margin, price, profit, markup) => {
    const r = calculateSellingPrice(hpp, margin)
    expect(r.price).toBe(price)
    expect(r.profit).toBe(profit)
    expect(r.margin).toBe(margin)
    expect(r.markup).toBe(markup)
  })

  it('margin tidak sama dengan markup: margin 30% butuh markup ±42,86%', () => {
    const r = calculateSellingPrice(100_000, 30)
    expect(r.markup).toBeGreaterThan(r.margin)
    expect(r.price).not.toBe(130_000) // jika salah memakai markup 30%
  })

  it('hasil konsisten dengan Kalkulator Margin (bolak-balik)', () => {
    for (const [h, m] of [[100_000, 30], [75_000, 25], [123_456, 17.5], [8_000, 60]]) {
      const r = calculateSellingPrice(h, m)
      const back = calculateMargin(r.price, h)
      expect(back.profit).toBe(r.profit)
      expect(back.margin).toBeCloseTo(m, 1)
    }
  })

  it('nilai batas margin: mendekati 0% dan 99,9%', () => {
    const low = calculateSellingPrice(100_000, 0.01)
    expect(low.price).toBe(100_010)
    expect(low.profit).toBe(10)
    const high = calculateSellingPrice(100_000, 99.9)
    expect(high.price).toBe(100_000_000)
    expect(high.profit).toBe(99_900_000)
    expect(high.margin).toBe(99.9)
  })

  it('angka sangat besar tetap presisi (tanpa galat desimal komputer)', () => {
    expect(calculateSellingPrice(1_000_000_000_000, 90).price).toBe(10_000_000_000_000)
    expect(calculateSellingPrice(1_000_000_000_000, 90).profit).toBe(9_000_000_000_000)
    expect(calculateSellingPrice(1_000_000_000_000, 99.8).price).toBeCloseTo(500_000_000_000_000, -1)
  })

  it('pembulatan praktis ke atas ke ratusan tidak pernah di bawah harga hitungan', () => {
    for (const [h, m] of [[100_000, 30], [10_000, 12.5], [999, 33], [100_000, 50]]) {
      const r = calculateSellingPrice(h, m)
      expect(r.roundedUpHundred).toBeGreaterThanOrEqual(r.price)
      expect(r.roundedUpHundred % 100).toBe(0)
      expect(r.roundedUpHundred - r.price).toBeLessThan(100)
    }
    expect(calculateSellingPrice(100_000, 50).roundedUpHundred).toBe(200_000)
  })

  it('tidak pernah menghasilkan NaN, Infinity, atau -0', () => {
    for (const [h, m] of [[1, 0.01], [1, 99.99], [1_000_000_000_000, 99.99], [1_000_000_000_000, 0.01], [3, 33.333]]) {
      const r = calculateSellingPrice(h, m)
      for (const v of Object.values(r)) {
        expect(Number.isFinite(v)).toBe(true)
        expect(Object.is(v, -0)).toBe(false)
      }
    }
  })

  it('mencegah pembagian dengan nol: margin 100% ditolak', () => {
    expect(() => calculateSellingPrice(100_000, 100)).toThrow(RangeError)
    expect(() => calculateSellingPrice(100_000, 150)).toThrow(RangeError)
  })

  it('menolak HPP nol/negatif dan margin ≤ 0 atau bukan angka', () => {
    expect(() => calculateSellingPrice(0, 30)).toThrow(RangeError)
    expect(() => calculateSellingPrice(-1, 30)).toThrow(RangeError)
    expect(() => calculateSellingPrice(100, 0)).toThrow(RangeError)
    expect(() => calculateSellingPrice(100, -5)).toThrow(RangeError)
    expect(() => calculateSellingPrice(Number.NaN, 30)).toThrow(RangeError)
    expect(() => calculateSellingPrice(100, Number.NaN)).toThrow(RangeError)
    expect(() => calculateSellingPrice(Number.POSITIVE_INFINITY, 30)).toThrow(RangeError)
  })
})

describe('validateSellingPriceInput', () => {
  it('menerima input sah, termasuk titik ribuan dan koma desimal', () => {
    expect(validateSellingPriceInput({ hpp: '100.000', margin: '30' })).toEqual({ ok: true, hpp: 100_000, margin: 30 })
    expect(validateSellingPriceInput({ hpp: 'Rp 10.000', margin: '12,5' })).toEqual({ ok: true, hpp: 10_000, margin: 12.5 })
    expect(validateSellingPriceInput({ hpp: '1', margin: '99.9' })).toEqual({ ok: true, hpp: 1, margin: 99.9 })
    expect(validateSellingPriceInput({ hpp: '1', margin: '0,01' })).toEqual({ ok: true, hpp: 1, margin: 0.01 })
  })

  it('menolak input kosong, null, dan undefined', () => {
    for (const input of [{ hpp: '', margin: ' ' }, { hpp: null, margin: null }, { hpp: undefined, margin: undefined }, {}]) {
      const r = validateSellingPriceInput(input)
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.hpp).toMatch(/HPP/)
        expect(r.errors.margin).toMatch(/margin/i)
      }
    }
  })

  it('menolak teks yang bukan angka', () => {
    for (const [hpp, margin] of [['abc', 'x'], ['1.2.3', '1,2,3'], ['15,5', '--5'], ['1e5', 'Infinity'], ['NaN', 'NaN']]) {
      const r = validateSellingPriceInput({ hpp, margin })
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.hpp).toBeDefined()
        expect(r.errors.margin).toBeDefined()
      }
    }
  })

  it('menolak HPP nol dan negatif', () => {
    const zero = validateSellingPriceInput({ hpp: '0', margin: '30' })
    expect(zero.ok).toBe(false)
    if (!zero.ok) {
      expect(zero.errors.hpp).toMatch(/lebih dari Rp0/)
      expect(zero.errors.margin).toBeUndefined()
    }
    const neg = validateSellingPriceInput({ hpp: '-100', margin: '-1' })
    expect(neg.ok).toBe(false)
    if (!neg.ok) {
      expect(neg.errors.hpp).toMatch(/negatif/)
      expect(neg.errors.margin).toMatch(/negatif/)
    }
  })

  it('menolak margin 0% dan margin ≥ 100% dengan pesan jelas', () => {
    const zero = validateSellingPriceInput({ hpp: '100.000', margin: '0' })
    if (!zero.ok) expect(zero.errors.margin).toMatch(/lebih dari 0%/)
    else throw new Error('margin 0 seharusnya ditolak')
    for (const m of ['100', '100,0', '150', '99999']) {
      const r = validateSellingPriceInput({ hpp: '100.000', margin: m })
      expect(r.ok).toBe(false)
      if (!r.ok) expect(r.errors.margin).toMatch(/kurang dari 100%/)
    }
  })

  it('menolak kombinasi yang membuat harga jual di atas Rp10.000 triliun (agar tetap presisi)', () => {
    const r = validateSellingPriceInput({ hpp: '1.000.000.000.000', margin: '99,99' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.margin).toMatch(/terlalu besar untuk dihitung akurat/)
    expect(validateSellingPriceInput({ hpp: '1.000.000.000.000', margin: '90' }).ok).toBe(true)
    expect(validateSellingPriceInput({ hpp: '1.000.000.000.000', margin: '90,01' }).ok).toBe(false)
  })

  it('menolak HPP di atas Rp1 triliun', () => {
    const r = validateSellingPriceInput({ hpp: '1.000.000.000.001', margin: '30' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.hpp).toMatch(/terlalu besar/)
  })
})
