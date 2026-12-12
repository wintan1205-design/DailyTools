import { describe, expect, it } from 'vitest'
import { calculateCommission, validateCommissionInput } from './calc'

describe('calculateCommission', () => {
  it('contoh di halaman: transaksi Rp10.000.000, komisi 5%', () => {
    const r = calculateCommission(10_000_000, 5)
    expect(r.commission).toBe(500_000)
    expect(r.net).toBe(9_500_000)
    expect(r.rate).toBe(5)
  })

  it.each([
    // [transaksi, persen, komisi, sisa]
    [1_500_000_000, 2.5, 37_500_000, 1_462_500_000],
    [3_000_000, 10, 300_000, 2_700_000],
    [250_000, 12.5, 31_250, 218_750],
    [999, 3.33, 33.27, 965.73],
    [1, 50, 0.5, 0.5],
    [1_000_000_000_000, 1, 10_000_000_000, 990_000_000_000],
  ])('transaksi %s, komisi %s%% → komisi %s, sisa %s', (sales, rate, commission, net) => {
    const r = calculateCommission(sales, rate)
    expect(r.commission).toBe(commission)
    expect(r.net).toBe(net)
  })

  it('nilai batas: komisi 0% dan 100%', () => {
    expect(calculateCommission(10_000_000, 0)).toEqual({ sales: 10_000_000, rate: 0, commission: 0, net: 10_000_000 })
    expect(calculateCommission(10_000_000, 100)).toEqual({ sales: 10_000_000, rate: 100, commission: 10_000_000, net: 0 })
  })

  it('komisi + sisa selalu sama dengan nilai transaksi', () => {
    for (const [s, r] of [[10_000_000, 5], [999, 3.33], [123_457, 7.77], [1, 0.01]]) {
      const res = calculateCommission(s, r)
      expect(Math.round((res.commission + res.net) * 100) / 100).toBe(s)
    }
  })

  it('tidak pernah menghasilkan NaN, Infinity, atau -0', () => {
    for (const [s, r] of [[1, 0], [1, 100], [1_000_000_000_000, 100], [3, 33.333], [1, 0.001]]) {
      const res = calculateCommission(s, r)
      for (const v of Object.values(res)) {
        expect(Number.isFinite(v)).toBe(true)
        expect(Object.is(v, -0)).toBe(false)
      }
    }
  })

  it('menolak transaksi nol/negatif dan persen di luar 0–100', () => {
    expect(() => calculateCommission(0, 5)).toThrow(RangeError)
    expect(() => calculateCommission(-1, 5)).toThrow(RangeError)
    expect(() => calculateCommission(100, -0.01)).toThrow(RangeError)
    expect(() => calculateCommission(100, 100.01)).toThrow(RangeError)
    expect(() => calculateCommission(Number.NaN, 5)).toThrow(RangeError)
    expect(() => calculateCommission(100, Number.NaN)).toThrow(RangeError)
    expect(() => calculateCommission(Number.POSITIVE_INFINITY, 5)).toThrow(RangeError)
  })
})

describe('validateCommissionInput', () => {
  it('menerima input sah, termasuk titik ribuan, koma desimal, 0% dan 100%', () => {
    expect(validateCommissionInput({ sales: '10.000.000', rate: '5' })).toEqual({ ok: true, sales: 10_000_000, rate: 5 })
    expect(validateCommissionInput({ sales: 'Rp 250.000', rate: '12,5' })).toEqual({ ok: true, sales: 250_000, rate: 12.5 })
    expect(validateCommissionInput({ sales: '1', rate: '0' })).toEqual({ ok: true, sales: 1, rate: 0 })
    expect(validateCommissionInput({ sales: '1', rate: '100' })).toEqual({ ok: true, sales: 1, rate: 100 })
  })

  it('menolak input kosong, null, dan undefined', () => {
    for (const input of [{ sales: '', rate: ' ' }, { sales: null, rate: null }, { sales: undefined, rate: undefined }, {}]) {
      const r = validateCommissionInput(input)
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.sales).toMatch(/transaksi/i)
        expect(r.errors.rate).toMatch(/komisi/i)
      }
    }
  })

  it('menolak teks yang bukan angka', () => {
    for (const [sales, rate] of [['abc', 'x'], ['1.2.3', '1,2,3'], ['15,5', '--5'], ['1e5', 'Infinity'], ['NaN', 'NaN']]) {
      const r = validateCommissionInput({ sales, rate })
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.sales).toBeDefined()
        expect(r.errors.rate).toBeDefined()
      }
    }
  })

  it('menolak transaksi nol, angka negatif, dan komisi di atas 100%', () => {
    const zero = validateCommissionInput({ sales: '0', rate: '5' })
    if (!zero.ok) {
      expect(zero.errors.sales).toMatch(/lebih dari Rp0/)
      expect(zero.errors.rate).toBeUndefined()
    } else throw new Error('transaksi 0 seharusnya ditolak')
    const neg = validateCommissionInput({ sales: '-10.000', rate: '-5' })
    if (!neg.ok) {
      expect(neg.errors.sales).toMatch(/negatif/)
      expect(neg.errors.rate).toMatch(/negatif/)
    } else throw new Error('angka negatif seharusnya ditolak')
    const over = validateCommissionInput({ sales: '10.000', rate: '100,01' })
    if (!over.ok) expect(over.errors.rate).toMatch(/maksimal 100%/)
    else throw new Error('komisi di atas 100% seharusnya ditolak')
  })

  it('menolak transaksi di atas Rp1 triliun', () => {
    const r = validateCommissionInput({ sales: '1.000.000.000.001', rate: '5' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.sales).toMatch(/terlalu besar/)
  })
})
