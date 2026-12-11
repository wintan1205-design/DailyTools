import { describe, expect, it } from 'vitest'
import { calculateProfit, validateProfitInput } from './calc'

describe('calculateProfit', () => {
  it.each([
    // [modal, pendapatan, keuntungan, persen, status]
    [100_000, 150_000, 50_000, 50, 'untung'],
    [200_000, 250_000, 50_000, 25, 'untung'],
    [100_000, 80_000, -20_000, -20, 'rugi'],
    [150_000, 150_000, 0, 0, 'impas'],
    [300_000, 0, -300_000, -100, 'rugi'],
    [3, 4, 1, 33.33, 'untung'],
    [3, 5, 2, 66.67, 'untung'],
    [7, 6, -1, -14.29, 'rugi'],
    [100_000, 300_000, 200_000, 200, 'untung'],
    [1_000_000_000_000, 1_000_000_000_001, 1, 0, 'untung'],
  ] as const)('modal %s, pendapatan %s → untung %s (%s%%), %s', (cost, revenue, profit, percent, status) => {
    const r = calculateProfit(cost, revenue)
    expect(r.profit).toBe(profit)
    expect(r.percent).toBe(percent)
    expect(r.status).toBe(status)
  })

  it('tidak pernah menghasilkan NaN, Infinity, atau -0', () => {
    for (const [c, v] of [[1, 0], [1, 1_000_000_000_000], [999_999, 1], [5, 5]]) {
      const r = calculateProfit(c, v)
      expect(Number.isFinite(r.profit)).toBe(true)
      expect(Number.isFinite(r.percent)).toBe(true)
      expect(Object.is(r.profit, -0)).toBe(false)
      expect(Object.is(r.percent, -0)).toBe(false)
    }
  })

  it('menolak modal nol agar tidak terjadi pembagian dengan nol', () => {
    expect(() => calculateProfit(0, 100)).toThrow(RangeError)
  })
})

describe('validateProfitInput', () => {
  it('menerima input sah, termasuk titik ribuan dan awalan Rp', () => {
    expect(validateProfitInput({ cost: '100.000', revenue: 'Rp150.000' })).toEqual({ ok: true, cost: 100_000, revenue: 150_000 })
    expect(validateProfitInput({ cost: '1', revenue: '0' })).toEqual({ ok: true, cost: 1, revenue: 0 })
  })

  it('menolak input kosong', () => {
    const r = validateProfitInput({ cost: '', revenue: '  ' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.cost).toMatch(/modal/i)
      expect(r.errors.revenue).toMatch(/pendapatan/i)
    }
  })

  it('menolak angka negatif', () => {
    const r = validateProfitInput({ cost: '-100.000', revenue: '-5' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.cost).toMatch(/negatif/)
      expect(r.errors.revenue).toMatch(/negatif/)
    }
  })

  it('menolak modal nol', () => {
    const r = validateProfitInput({ cost: '0', revenue: '100.000' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.cost).toMatch(/lebih dari Rp0/)
      expect(r.errors.revenue).toBeUndefined()
    }
  })

  it('menolak teks yang bukan angka', () => {
    for (const bad of ['abc', '1.2.3', '15,5', '1e5', 'Infinity', 'NaN', '10.5']) {
      const r = validateProfitInput({ cost: bad, revenue: bad })
      expect(r.ok, bad).toBe(false)
      if (!r.ok) {
        expect(r.errors.cost).toBeDefined()
        expect(r.errors.revenue).toBeDefined()
      }
    }
  })

  it('menolak nominal di atas Rp1 triliun', () => {
    const r = validateProfitInput({ cost: '1.000.000.000.001', revenue: '1.000.000.000.001' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.cost).toMatch(/terlalu besar/)
      expect(r.errors.revenue).toMatch(/terlalu besar/)
    }
  })
})
