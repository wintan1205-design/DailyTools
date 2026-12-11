import { describe, expect, it } from 'vitest'
import { calculateMargin, validateMarginInput } from './calc'

describe('calculateMargin', () => {
  it.each([
    // [harga jual, modal, keuntungan, margin, markup, status]
    [150_000, 100_000, 50_000, 33.33, 50, 'untung'],
    [100_000, 75_000, 25_000, 25, 33.33, 'untung'],
    [12_000, 8_000, 4_000, 33.33, 50, 'untung'],
    [200_000, 100_000, 100_000, 50, 100, 'untung'],
    [100_000, 100_000, 0, 0, 0, 'impas'],
    [80_000, 100_000, -20_000, -25, -20, 'rugi'],
    [3, 2, 1, 33.33, 50, 'untung'],
    [7, 3, 4, 57.14, 133.33, 'untung'],
    [1, 1_000, -999, -99_900, -99.9, 'rugi'],
  ] as const)('harga jual %s, modal %s → untung %s, margin %s%%, markup %s%% (%s)', (price, cost, profit, margin, markup, status) => {
    const r = calculateMargin(price, cost)
    expect(r.profit).toBe(profit)
    expect(r.margin).toBe(margin)
    expect(r.markup).toBe(markup)
    expect(r.status).toBe(status)
  })

  it('saat untung, markup selalu lebih besar daripada margin', () => {
    for (const [p, c] of [[150_000, 100_000], [101, 100], [1_000_000, 1]]) {
      const r = calculateMargin(p, c)
      expect(r.markup).toBeGreaterThan(r.margin)
    }
  })

  it('margin tidak pernah mencapai 100% selama modal lebih dari nol', () => {
    expect(calculateMargin(1_000_000_000_000, 1).margin).toBeLessThanOrEqual(100)
    expect(calculateMargin(1_000_000, 1).margin).toBe(100) // 99,9999% dibulatkan 2 desimal
  })

  it('tidak pernah menghasilkan NaN, Infinity, atau -0', () => {
    for (const [p, c] of [[1, 1], [5, 5], [1, 999_999], [999_999, 1]]) {
      const r = calculateMargin(p, c)
      for (const v of [r.profit, r.margin, r.markup]) {
        expect(Number.isFinite(v)).toBe(true)
        expect(Object.is(v, -0)).toBe(false)
      }
    }
  })

  it('menolak harga jual atau modal nol (mencegah pembagian dengan nol)', () => {
    expect(() => calculateMargin(0, 100)).toThrow(RangeError)
    expect(() => calculateMargin(100, 0)).toThrow(RangeError)
  })
})

describe('validateMarginInput', () => {
  it('menerima input sah, termasuk titik ribuan dan awalan Rp', () => {
    expect(validateMarginInput({ price: '150.000', cost: 'Rp 100.000' })).toEqual({ ok: true, price: 150_000, cost: 100_000 })
  })

  it('menolak input kosong', () => {
    const r = validateMarginInput({ price: '', cost: '' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.price).toMatch(/harga jual/i)
      expect(r.errors.cost).toMatch(/modal/i)
    }
  })

  it('menolak angka negatif', () => {
    const r = validateMarginInput({ price: '-150.000', cost: '-1' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.price).toMatch(/negatif/)
      expect(r.errors.cost).toMatch(/negatif/)
    }
  })

  it('menolak harga jual nol dan modal nol dengan pesan berbeda', () => {
    const r = validateMarginInput({ price: '0', cost: '0' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.price).toMatch(/profit margin/)
      expect(r.errors.cost).toMatch(/markup/)
    }
  })

  it('menolak teks yang bukan angka', () => {
    for (const bad of ['abc', '1.2.3', '15,5', '1e5', 'Infinity', 'NaN']) {
      const r = validateMarginInput({ price: bad, cost: bad })
      expect(r.ok, bad).toBe(false)
      if (!r.ok) {
        expect(r.errors.price).toBeDefined()
        expect(r.errors.cost).toBeDefined()
      }
    }
  })

  it('menolak nominal di atas Rp1 triliun', () => {
    const r = validateMarginInput({ price: '1.000.000.000.001', cost: '100' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(Object.keys(r.errors)).toEqual(['price'])
  })
})
