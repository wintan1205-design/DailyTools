import { describe, expect, it } from 'vitest'
import { calculateEfficiency, calculateTripCost, checkPrice, validateEfficiencyInput, validateTripInput } from './calc'

describe('calculateTripCost (mode biaya perjalanan)', () => {
  it('contoh di halaman: 150 km, 15 km/L, Rp10.000', () => {
    expect(calculateTripCost(150, 15, 10_000)).toEqual({
      distance: 150,
      efficiency: 15,
      price: 10_000,
      liters: 10,
      cost: 100_000,
      costPerKm: 666.67,
    })
  })
  it('desimal dan tanpa harga', () => {
    const r = calculateTripCost(12.5, 40, null)
    expect(r.liters).toBe(0.3125)
    expect(r.cost).toBeNull()
    expect(r.costPerKm).toBeNull()
  })
  it('harga 0 diterima', () => {
    expect(calculateTripCost(100, 10, 0)).toMatchObject({ liters: 10, cost: 0, costPerKm: 0 })
  })
  it('angka <= 0 ditolak', () => {
    expect(() => calculateTripCost(0, 10, 10_000)).toThrow(RangeError)
    expect(() => calculateTripCost(100, -1, 10_000)).toThrow(RangeError)
    expect(() => calculateTripCost(100, 10, -1)).toThrow(RangeError)
  })
})

describe('calculateEfficiency (mode rasio)', () => {
  it('320 km, 25 liter, Rp10.000', () => {
    const r = calculateEfficiency(320, 25, 10_000)
    expect(r.kmPerLiter).toBe(12.8)
    expect(r.litersPer100Km).toBe(7.8125)
    expect(r.cost).toBe(250_000)
  })
  it('tanpa harga', () => {
    expect(calculateEfficiency(100, 8, null)).toMatchObject({ kmPerLiter: 12.5, litersPer100Km: 8, cost: null })
  })
  it('angka <= 0 ditolak', () => {
    expect(() => calculateEfficiency(100, 0, null)).toThrow(RangeError)
    expect(() => calculateEfficiency(-5, 2, null)).toThrow(RangeError)
  })
})

describe('validasi BBM', () => {
  it('input sah, desimal koma dan titik ribuan', () => {
    expect(validateTripInput({ distance: '1.250,5', efficiency: '12,5', price: '10.000' })).toEqual({
      ok: true,
      distance: 1250.5,
      efficiency: 12.5,
      price: 10_000,
    })
    expect(validateEfficiencyInput({ distance: '320', fuel: '25', price: '' })).toEqual({ ok: true, distance: 320, fuel: 25, price: null })
  })
  it('menolak angka 0, negatif, kosong, huruf, dan > 1.000.000', () => {
    const cases: [string, RegExp][] = [
      ['0', /lebih dari 0/],
      ['-5', /negatif/],
      ['', /Masukkan/],
      ['abc', /angka/],
      ['1000001', /maksimal 1.000.000/],
    ]
    for (const [raw, msg] of cases) {
      const a = validateTripInput({ distance: raw, efficiency: raw, price: '' })
      expect(a.ok, raw).toBe(false)
      if (!a.ok) {
        expect(a.errors.distance).toMatch(msg)
        expect(a.errors.efficiency).toMatch(msg)
      }
      const b = validateEfficiencyInput({ distance: '100', fuel: raw })
      expect(b.ok, raw).toBe(false)
      if (!b.ok) expect(b.errors.fuel).toMatch(msg)
    }
    expect(validateTripInput({ distance: '1.000.000', efficiency: '1', price: '' }).ok).toBe(true)
  })
  it('harga BBM: opsional, tidak negatif, maksimal Rp1.000.000', () => {
    expect(checkPrice('')).toEqual({ value: null })
    expect(checkPrice(null)).toEqual({ value: null })
    expect(checkPrice('0')).toEqual({ value: 0 })
    expect(checkPrice('-1').error).toMatch(/negatif/)
    expect(checkPrice('1.000.001').error).toMatch(/maksimal/)
    expect(checkPrice('1.000.000')).toEqual({ value: 1_000_000 })
    expect(checkPrice('12,5').error).toMatch(/angka/)
  })
})
