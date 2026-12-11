import { describe, expect, it } from 'vitest'
import { calculateDiscount, validateDiscountInput } from './calc'

describe('calculateDiscount', () => {
  it.each([
    // [harga, diskon %, potongan, harga akhir]
    [100_000, 20, 20_000, 80_000],
    [250_000, 30, 75_000, 175_000],
    [3_499_000, 15, 524_850, 2_974_150],
    [80_000, 12.5, 10_000, 70_000],
    [99_999, 33, 32_999.67, 67_000 - 0.67],
    [15_999, 12.5, 1_999.88, 13_999.12],
    [1_000_000_000_000, 7.5, 75_000_000_000, 925_000_000_000],
    [1, 50, 0.5, 0.5],
  ])('harga %s, diskon %s persen → potongan %s, harga akhir %s', (price, percent, discount, finalPrice) => {
    const r = calculateDiscount(price, percent)
    expect(r.discount).toBe(discount)
    expect(r.finalPrice).toBeCloseTo(finalPrice, 2)
  })

  it('diskon 0% tidak mengubah harga', () => {
    expect(calculateDiscount(125_000, 0)).toMatchObject({ discount: 0, finalPrice: 125_000 })
  })

  it('diskon 100% membuat harga menjadi gratis', () => {
    expect(calculateDiscount(125_000, 100)).toMatchObject({ discount: 125_000, finalPrice: 0 })
  })

  it('potongan + harga akhir selalu sama dengan harga awal', () => {
    for (const [p, d] of [[10_001, 3.33], [777, 66.6], [1_234_567, 0.01], [5, 99.99]]) {
      const r = calculateDiscount(p, d)
      expect(Math.round((r.discount + r.finalPrice) * 100) / 100).toBe(p)
      expect(r.finalPrice).toBeGreaterThanOrEqual(0)
    }
  })

  it('tidak terkena kesalahan pembulatan desimal (0,1 + 0,2)', () => {
    expect(calculateDiscount(30, 10).discount).toBe(3)
    expect(calculateDiscount(1_005, 0.1).discount).toBe(1.01)
  })
})

describe('validateDiscountInput', () => {
  it('menerima input yang sah, termasuk titik ribuan dan koma desimal', () => {
    expect(validateDiscountInput({ price: '1.500.000', percent: '12,5' })).toEqual({ ok: true, price: 1_500_000, percent: 12.5 })
    expect(validateDiscountInput({ price: '150000', percent: '20' })).toEqual({ ok: true, price: 150_000, percent: 20 })
    expect(validateDiscountInput({ price: 'Rp 99.000', percent: '7.5' })).toEqual({ ok: true, price: 99_000, percent: 7.5 })
  })

  it('menolak input kosong', () => {
    const r = validateDiscountInput({ price: '', percent: '  ' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.price).toMatch(/harga awal/i)
      expect(r.errors.percent).toMatch(/persentase/i)
    }
  })

  it('menolak angka negatif', () => {
    const r = validateDiscountInput({ price: '-50.000', percent: '-10' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.price).toMatch(/negatif/)
      expect(r.errors.percent).toMatch(/negatif/)
    }
  })

  it('menolak harga nol dan diskon di atas 100%', () => {
    const r = validateDiscountInput({ price: '0', percent: '120' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.price).toMatch(/lebih dari/)
      expect(r.errors.percent).toMatch(/100%/)
    }
  })

  it('menolak teks yang bukan angka', () => {
    for (const [price, percent] of [['abc', 'x'], ['1.2.3', '1,2,3'], ['15,5', '--5'], ['1e5', 'Infinity']]) {
      const r = validateDiscountInput({ price, percent })
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.price).toBeDefined()
        expect(r.errors.percent).toBeDefined()
      }
    }
  })

  it('menolak harga di atas batas Rp1 triliun', () => {
    const r = validateDiscountInput({ price: '1.000.000.000.001', percent: '10' })
    expect(r.ok).toBe(false)
  })

  it('hanya memberi error pada kolom yang salah', () => {
    const r = validateDiscountInput({ price: '100.000', percent: '' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.price).toBeUndefined()
      expect(r.errors.percent).toBeDefined()
    }
  })
})
