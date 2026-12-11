import { describe, expect, it } from 'vitest'
import { calculateMargin } from '../kalkulator-margin/calc'
import { calculateMarkup, validateMarkupInput } from './calc'

describe('calculateMarkup', () => {
  it.each([
    // [modal, markup %, keuntungan, harga jual, margin %]
    [100_000, 50, 50_000, 150_000, 33.33],
    [100_000, 100, 100_000, 200_000, 50],
    [8_000, 150, 12_000, 20_000, 60],
    [75_000, 30, 22_500, 97_500, 23.08],
    [100_000, 0, 0, 100_000, 0],
    [15_000, 12.5, 1_875, 16_875, 11.11],
    [999, 33.33, 332.97, 1_331.97, 25],
    [1, 10_000, 100, 101, 99.01],
    [1_000_000_000_000, 7.5, 75_000_000_000, 1_075_000_000_000, 6.98],
  ])('modal %s, markup %s%% → untung %s, harga jual %s, margin %s%%', (cost, markup, profit, price, margin) => {
    const r = calculateMarkup(cost, markup)
    expect(r.profit).toBe(profit)
    expect(r.price).toBe(price)
    expect(r.margin).toBe(margin)
  })

  it('markup 50% tidak sama dengan margin 50%', () => {
    const r = calculateMarkup(100_000, 50)
    expect(r.margin).not.toBe(50)
    expect(r.margin).toBeLessThan(r.markup)
  })

  it('hasil konsisten dengan Kalkulator Margin (bolak-balik)', () => {
    for (const [c, m] of [[100_000, 50], [8_000, 150], [75_000, 30], [123_456, 17.5]]) {
      const r = calculateMarkup(c, m)
      const back = calculateMargin(r.price, r.cost)
      expect(back.profit).toBe(r.profit)
      expect(back.margin).toBe(r.margin)
      expect(back.markup).toBeCloseTo(m, 2)
    }
  })

  it('tidak pernah menghasilkan NaN, Infinity, atau -0', () => {
    for (const [c, m] of [[1, 0], [1, 0.01], [1_000_000_000_000, 10_000], [3, 33.333]]) {
      const r = calculateMarkup(c, m)
      for (const v of [r.profit, r.price, r.margin]) {
        expect(Number.isFinite(v)).toBe(true)
        expect(Object.is(v, -0)).toBe(false)
      }
    }
  })

  it('menolak modal nol dan markup negatif', () => {
    expect(() => calculateMarkup(0, 50)).toThrow(RangeError)
    expect(() => calculateMarkup(100, -1)).toThrow(RangeError)
  })
})

describe('validateMarkupInput', () => {
  it('menerima input sah, termasuk titik ribuan dan koma desimal', () => {
    expect(validateMarkupInput({ cost: '100.000', markup: '50' })).toEqual({ ok: true, cost: 100_000, markup: 50 })
    expect(validateMarkupInput({ cost: 'Rp 15.000', markup: '12,5' })).toEqual({ ok: true, cost: 15_000, markup: 12.5 })
    expect(validateMarkupInput({ cost: '1', markup: '0' })).toEqual({ ok: true, cost: 1, markup: 0 })
  })

  it('menolak input kosong', () => {
    const r = validateMarkupInput({ cost: '', markup: ' ' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.cost).toMatch(/modal/i)
      expect(r.errors.markup).toMatch(/markup/i)
    }
  })

  it('menolak angka negatif', () => {
    const r = validateMarkupInput({ cost: '-100.000', markup: '-10' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.cost).toMatch(/negatif/)
      expect(r.errors.markup).toMatch(/negatif/)
    }
  })

  it('menolak modal nol', () => {
    const r = validateMarkupInput({ cost: '0', markup: '50' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.cost).toMatch(/lebih dari Rp0/)
      expect(r.errors.markup).toBeUndefined()
    }
  })

  it('menolak teks yang bukan angka', () => {
    for (const [cost, markup] of [['abc', 'x'], ['1.2.3', '1,2,3'], ['15,5', '--5'], ['1e5', 'Infinity']]) {
      const r = validateMarkupInput({ cost, markup })
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.cost).toBeDefined()
        expect(r.errors.markup).toBeDefined()
      }
    }
  })

  it('menolak nilai di atas batas', () => {
    const r = validateMarkupInput({ cost: '1.000.000.000.001', markup: '10000,01' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.cost).toMatch(/terlalu besar/)
      expect(r.errors.markup).toMatch(/terlalu besar/)
    }
  })
})
