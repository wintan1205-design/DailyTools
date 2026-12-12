import { describe, expect, it } from 'vitest'
import { calculateSalesTarget, validateSalesTargetInput } from './calc'

describe('calculateSalesTarget', () => {
  it('contoh di halaman: target Rp10.000.000, harga Rp100.000, 20 hari', () => {
    expect(calculateSalesTarget(10_000_000, 100_000, 20)).toEqual({
      targetRevenue: 10_000_000,
      price: 100_000,
      days: 20,
      units: 100,
      dailyUnits: 5,
      dailyRevenue: 500_000,
      achievedRevenue: 10_000_000,
    })
  })

  it.each([
    // [target, harga, hari, unit, unit/hari, omzet/hari, omzet tercapai]
    [10_000_000, 35_000, 30, 286, 10, 333_333.33, 10_010_000],
    [5_000_000, 15_000, 26, 334, 13, 192_307.69, 5_010_000],
    [1_000_000, 1_000_000, 1, 1, 1, 1_000_000, 1_000_000],
    [1, 1_000_000, 7, 1, 1, 0.14, 1_000_000],
    [100, 3, 7, 34, 5, 14.29, 102],
    [1_000_000_000_000, 1, 3_650, 1_000_000_000_000, 273_972_603, 273_972_602.74, 1_000_000_000_000],
  ])('target %s, harga %s, %s hari → %s unit, %s/hari, %s/hari, tercapai %s', (target, price, days, units, daily, dailyRev, achieved) => {
    const r = calculateSalesTarget(target, price, days)
    expect(r.units).toBe(units)
    expect(r.dailyUnits).toBe(daily)
    expect(r.dailyRevenue).toBe(dailyRev)
    expect(r.achievedRevenue).toBe(achieved)
  })

  it('target unit dan target harian dibulatkan ke atas (Math.ceil)', () => {
    // 10.000.000 / 35.000 = 285,71 → 286; 286 / 30 = 9,53 → 10
    const r = calculateSalesTarget(10_000_000, 35_000, 30)
    expect(r.units).toBe(286)
    expect(r.dailyUnits).toBe(10)
    // tepat bulat tidak dinaikkan
    expect(calculateSalesTarget(10_000_000, 100_000, 20).units).toBe(100)
    expect(calculateSalesTarget(10_000_000, 100_000, 20).dailyUnits).toBe(5)
  })

  it('omzet jika target unit tercapai tidak pernah lebih kecil dari target omzet', () => {
    for (const [t, p, d] of [[10_000_000, 35_000, 30], [100, 3, 7], [999_999_999_999, 7, 13], [123_456_789, 1_001, 1], [1, 999, 1]]) {
      const r = calculateSalesTarget(t, p, d)
      expect(r.achievedRevenue).toBeGreaterThanOrEqual(t)
      // satu unit lebih sedikit tidak cukup
      expect((r.units - 1) * p).toBeLessThan(t)
      // target harian × hari cukup untuk target unit
      expect(r.dailyUnits * d).toBeGreaterThanOrEqual(r.units)
    }
  })

  it('nilai batas jumlah hari: 1 hari', () => {
    const r = calculateSalesTarget(10_000_000, 100_000, 1)
    expect(r.dailyUnits).toBe(100)
    expect(r.dailyRevenue).toBe(10_000_000)
  })

  it('tidak pernah menghasilkan NaN, Infinity, atau -0', () => {
    for (const [t, p, d] of [[1, 1, 1], [1, 1_000_000_000_000, 3_650], [1_000_000_000_000, 1, 1], [7, 3, 3_650]]) {
      for (const v of Object.values(calculateSalesTarget(t, p, d))) {
        expect(Number.isFinite(v)).toBe(true)
        expect(Object.is(v, -0)).toBe(false)
      }
    }
  })

  it('menolak target/harga nol atau negatif dan hari bukan bilangan bulat positif (mencegah bagi nol)', () => {
    expect(() => calculateSalesTarget(0, 100, 1)).toThrow(RangeError)
    expect(() => calculateSalesTarget(-1, 100, 1)).toThrow(RangeError)
    expect(() => calculateSalesTarget(100, 0, 1)).toThrow(RangeError)
    expect(() => calculateSalesTarget(100, -5, 1)).toThrow(RangeError)
    expect(() => calculateSalesTarget(100, 10, 0)).toThrow(RangeError)
    expect(() => calculateSalesTarget(100, 10, -3)).toThrow(RangeError)
    expect(() => calculateSalesTarget(100, 10, 2.5)).toThrow(RangeError)
    expect(() => calculateSalesTarget(Number.NaN, 10, 1)).toThrow(RangeError)
    expect(() => calculateSalesTarget(100, Number.POSITIVE_INFINITY, 1)).toThrow(RangeError)
    expect(() => calculateSalesTarget(100, 10, Number.NaN)).toThrow(RangeError)
  })
})

describe('validateSalesTargetInput', () => {
  it('menerima input sah, termasuk titik ribuan dan awalan Rp', () => {
    expect(validateSalesTargetInput({ targetRevenue: '10.000.000', price: 'Rp100.000', days: '20' })).toEqual({
      ok: true,
      targetRevenue: 10_000_000,
      price: 100_000,
      days: 20,
    })
    expect(validateSalesTargetInput({ targetRevenue: '1', price: '1', days: '1' })).toEqual({
      ok: true,
      targetRevenue: 1,
      price: 1,
      days: 1,
    })
    expect(validateSalesTargetInput({ targetRevenue: '1', price: '1', days: '3650' }).ok).toBe(true)
  })

  it('menolak input kosong, null, dan undefined', () => {
    for (const input of [
      { targetRevenue: '', price: ' ', days: '' },
      { targetRevenue: null, price: null, days: null },
      { targetRevenue: undefined, price: undefined, days: undefined },
      {},
    ]) {
      const r = validateSalesTargetInput(input)
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.targetRevenue).toMatch(/target omzet/i)
        expect(r.errors.price).toMatch(/harga jual/i)
        expect(r.errors.days).toMatch(/hari/i)
      }
    }
  })

  it('menolak teks yang bukan angka', () => {
    for (const v of ['abc', '1.2.3', '1e5', 'Infinity', 'NaN', '--5']) {
      const r = validateSalesTargetInput({ targetRevenue: v, price: v, days: v })
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.targetRevenue).toBeDefined()
        expect(r.errors.price).toBeDefined()
        expect(r.errors.days).toBeDefined()
      }
    }
  })

  it('menolak nol dan angka negatif', () => {
    const zero = validateSalesTargetInput({ targetRevenue: '0', price: '0', days: '0' })
    expect(zero.ok).toBe(false)
    if (!zero.ok) {
      expect(zero.errors.targetRevenue).toMatch(/lebih dari Rp0/)
      expect(zero.errors.price).toMatch(/lebih dari Rp0/)
      expect(zero.errors.days).toMatch(/minimal 1/)
    }
    const neg = validateSalesTargetInput({ targetRevenue: '-1', price: '-1', days: '-1' })
    expect(neg.ok).toBe(false)
    if (!neg.ok) {
      expect(neg.errors.targetRevenue).toMatch(/negatif/)
      expect(neg.errors.price).toMatch(/negatif/)
      expect(neg.errors.days).toMatch(/negatif/)
    }
  })

  it('menolak jumlah hari desimal dengan pesan jelas', () => {
    for (const d of ['2,5', '2.5', '0,5', '1.0', ',5']) {
      const r = validateSalesTargetInput({ targetRevenue: '10.000.000', price: '100.000', days: d })
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.days).toMatch(/bilangan bulat/)
        expect(r.errors.targetRevenue).toBeUndefined()
      }
    }
  })

  it('menolak nilai di atas batas', () => {
    const r = validateSalesTargetInput({ targetRevenue: '1.000.000.000.001', price: '1.000.000.000.001', days: '3651' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.targetRevenue).toMatch(/terlalu besar/)
      expect(r.errors.price).toMatch(/terlalu besar/)
      expect(r.errors.days).toMatch(/terlalu besar/)
    }
  })
})
