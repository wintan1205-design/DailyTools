import { describe, expect, it } from 'vitest'
import { calculateBep, validateBepInput } from './calc'

const finite = (r: object) => {
  for (const v of Object.values(r)) {
    expect(Number.isFinite(v)).toBe(true)
    expect(Object.is(v, -0)).toBe(false)
  }
}

describe('calculateBep', () => {
  it('contoh di halaman: biaya tetap 1 juta, jual 50 ribu, variabel 30 ribu', () => {
    const r = calculateBep(1_000_000, 50_000, 30_000)
    expect(r.contribution).toBe(20_000)
    expect(r.bepUnits).toBe(50)
    expect(r.bepRevenue).toBe(2_500_000)
    expect(r.totalCostAtBep).toBe(2_500_000)
    expect(r.surplusAtBep).toBe(0)
    expect(r.bepUnitsExact).toBe(50)
    expect(r.bepRevenueExact).toBe(2_500_000)
  })

  it('membedakan BEP teoritis (pecahan) dan omzet pada unit minimum setelah dibulatkan ke atas', () => {
    const r = calculateBep(5_000_000, 25_000, 10_000)
    expect(r.bepUnitsExact).toBe(333.33)
    expect(r.bepRevenueExact).toBe(8_333_333.33)
    expect(r.bepUnits).toBe(334)
    expect(r.bepRevenue).toBe(8_350_000)
    expect(r.bepRevenue).toBeGreaterThan(r.bepRevenueExact)
    // Omzet BEP teoritis tepat sama dengan total biaya pada titik itu (pendapatan = biaya).
    expect(r.bepRevenueExact).toBeCloseTo(5_000_000 + (5_000_000 / 15_000) * 10_000, 1)
    for (const [f, p, v] of [[7, 10, 3], [123_457, 999, 1], [1_000_000, 50_000, 30_000]]) {
      const x = calculateBep(f, p, v)
      expect(x.bepUnits).toBeGreaterThanOrEqual(x.bepUnitsExact)
      expect(x.bepUnits - x.bepUnitsExact).toBeLessThan(1)
      expect(x.bepRevenue).toBeGreaterThanOrEqual(x.bepRevenueExact)
    }
  })

  it.each([
    // [biaya tetap, harga jual, biaya variabel, margin kontribusi, BEP unit, BEP Rupiah]
    [5_000_000, 25_000, 10_000, 15_000, 334, 8_350_000],
    [3_000_000, 15_000, 6_000, 9_000, 334, 5_010_000],
    [1_000_000, 50_000, 0, 50_000, 20, 1_000_000],
    [1, 2, 1, 1, 1, 2],
    [100, 1_000, 999, 1, 100, 100_000],
    [999_999, 1_000_000, 0, 1_000_000, 1, 1_000_000],
    [1_000_000_000_000, 1_000_000_000_000, 0, 1_000_000_000_000, 1, 1_000_000_000_000],
  ])('tetap %s, jual %s, variabel %s → kontribusi %s, BEP %s unit, %s', (fixed, price, variable, cm, units, revenue) => {
    const r = calculateBep(fixed, price, variable)
    expect(r.contribution).toBe(cm)
    expect(r.bepUnits).toBe(units)
    expect(r.bepRevenue).toBe(revenue)
  })

  it('BEP unit selalu dibulatkan ke atas (Math.ceil), tidak pernah pecahan', () => {
    // 5.000.000 / 15.000 = 333,33 → 334 unit
    expect(calculateBep(5_000_000, 25_000, 10_000).bepUnits).toBe(334)
    // 10 / 3 = 3,33 → 4 unit
    expect(calculateBep(10, 5, 2).bepUnits).toBe(4)
    // tepat bulat tetap bulat (tidak naik 1)
    expect(calculateBep(9, 5, 2).bepUnits).toBe(3)
    for (const [f, p, v] of [[7, 10, 3], [123_457, 999, 1], [1_000_001, 3, 1]]) {
      expect(Number.isInteger(calculateBep(f, p, v).bepUnits)).toBe(true)
    }
  })

  it('saat BEP unit terjual, omzet tidak pernah kurang dari total biaya', () => {
    for (const [f, p, v] of [[5_000_000, 25_000, 10_000], [10, 5, 2], [1_000_001, 3, 1], [777, 13, 12]]) {
      const r = calculateBep(f, p, v)
      expect(r.bepRevenue).toBeGreaterThanOrEqual(r.totalCostAtBep)
      expect(r.surplusAtBep).toBeGreaterThanOrEqual(0)
      // satu unit lebih sedikit masih rugi
      expect((r.bepUnits - 1) * p).toBeLessThan(f + (r.bepUnits - 1) * v)
    }
  })

  it('tidak pernah menghasilkan NaN, Infinity, atau -0', () => {
    for (const [f, p, v] of [[1, 2, 1], [1_000_000_000_000, 2, 1], [1_000_000_000_000, 1_000_000_000_000, 999_999_999_999], [3, 7, 0]]) {
      finite(calculateBep(f, p, v))
    }
  })

  it('menolak harga jual ≤ biaya variabel (margin kontribusi nol atau negatif)', () => {
    expect(() => calculateBep(1_000_000, 30_000, 30_000)).toThrow(RangeError)
    expect(() => calculateBep(1_000_000, 20_000, 30_000)).toThrow(RangeError)
  })

  it('menolak angka nol, negatif, NaN, dan Infinity', () => {
    expect(() => calculateBep(0, 50_000, 30_000)).toThrow(RangeError)
    expect(() => calculateBep(-1, 50_000, 30_000)).toThrow(RangeError)
    expect(() => calculateBep(1_000, 0, 0)).toThrow(RangeError)
    expect(() => calculateBep(1_000, 50_000, -1)).toThrow(RangeError)
    expect(() => calculateBep(Number.NaN, 50_000, 30_000)).toThrow(RangeError)
    expect(() => calculateBep(1_000, Number.POSITIVE_INFINITY, 30_000)).toThrow(RangeError)
    expect(() => calculateBep(1_000, 50_000, Number.NaN)).toThrow(RangeError)
  })
})

describe('validateBepInput', () => {
  it('menerima input sah, termasuk titik ribuan dan awalan Rp', () => {
    expect(validateBepInput({ fixedCost: '1.000.000', price: 'Rp50.000', variableCost: '30000' })).toEqual({
      ok: true,
      fixedCost: 1_000_000,
      price: 50_000,
      variableCost: 30_000,
    })
    expect(validateBepInput({ fixedCost: '1', price: '1', variableCost: '0' })).toEqual({
      ok: true,
      fixedCost: 1,
      price: 1,
      variableCost: 0,
    })
  })

  it('menolak input kosong, null, dan undefined', () => {
    for (const input of [
      { fixedCost: '', price: ' ', variableCost: '' },
      { fixedCost: null, price: null, variableCost: null },
      { fixedCost: undefined, price: undefined, variableCost: undefined },
      {},
    ]) {
      const r = validateBepInput(input)
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.fixedCost).toMatch(/biaya tetap/i)
        expect(r.errors.price).toMatch(/harga jual/i)
        expect(r.errors.variableCost).toMatch(/biaya variabel/i)
      }
    }
  })

  it('menolak teks yang bukan angka', () => {
    for (const v of ['abc', '1.2.3', '15,5', '1e5', 'Infinity', 'NaN', '--5']) {
      const r = validateBepInput({ fixedCost: v, price: v, variableCost: v })
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.fixedCost).toBeDefined()
        expect(r.errors.price).toBeDefined()
        expect(r.errors.variableCost).toBeDefined()
      }
    }
  })

  it('menolak angka negatif', () => {
    const r = validateBepInput({ fixedCost: '-1.000', price: '-50.000', variableCost: '-1' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.fixedCost).toMatch(/negatif/)
      expect(r.errors.price).toMatch(/negatif/)
      expect(r.errors.variableCost).toMatch(/negatif/)
    }
  })

  it('menolak biaya tetap nol dan harga jual nol, tetapi biaya variabel nol boleh', () => {
    const r = validateBepInput({ fixedCost: '0', price: '0', variableCost: '0' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.fixedCost).toMatch(/lebih dari Rp0/)
      expect(r.errors.price).toMatch(/lebih dari Rp0/)
      expect(r.errors.variableCost).toBeUndefined()
    }
  })

  it('memberi peringatan jelas saat harga jual sama dengan biaya variabel', () => {
    const r = validateBepInput({ fixedCost: '1.000.000', price: '30.000', variableCost: '30.000' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.variableCost).toMatch(/BEP tidak dapat dicapai/)
      expect(r.errors.variableCost).toMatch(/sama dengan harga jual/)
      expect(r.errors.fixedCost).toBeUndefined()
      expect(r.errors.price).toBeUndefined()
    }
  })

  it('memberi peringatan jelas saat harga jual lebih kecil dari biaya variabel', () => {
    const r = validateBepInput({ fixedCost: '1.000.000', price: '20.000', variableCost: '30.000' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.variableCost).toMatch(/BEP tidak dapat dicapai.*lebih besar dari harga jual/)
  })

  it('menolak nilai di atas Rp1 triliun', () => {
    const big = '1.000.000.000.001'
    const r = validateBepInput({ fixedCost: big, price: big, variableCost: big })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.fixedCost).toMatch(/terlalu besar/)
      expect(r.errors.price).toMatch(/terlalu besar/)
      expect(r.errors.variableCost).toMatch(/terlalu besar/)
    }
  })

  it('menolak kombinasi yang membuat omzet BEP di atas Rp10.000 triliun (agar tetap presisi)', () => {
    const r = validateBepInput({ fixedCost: '999.999.999.999', price: '1.000.000.000.000', variableCost: '999.999.999.998' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.variableCost).toMatch(/terlalu besar untuk dihitung akurat/)
    // tepat di batas masih diterima: 10 unit × Rp1 triliun = Rp10.000 triliun
    expect(validateBepInput({ fixedCost: '1.000.000.000.000', price: '1.000.000.000.000', variableCost: '900.000.000.000' }).ok).toBe(true)
    expect(validateBepInput({ fixedCost: '1.000.000.000.000', price: '1.000.000.000.000', variableCost: '900.000.000.001' }).ok).toBe(false)
  })

  it('setiap input yang lolos validasi menghasilkan angka terbatas (tanpa NaN/Infinity)', () => {
    const samples = ['', '0', '1', '-1', '30.000', '50.000', '1.000.000.000.000', 'abc', '999']
    for (const f of samples) for (const p of samples) for (const v of samples) {
      const r = validateBepInput({ fixedCost: f, price: p, variableCost: v })
      if (r.ok) finite(calculateBep(r.fixedCost, r.price, r.variableCost))
    }
  })
})
