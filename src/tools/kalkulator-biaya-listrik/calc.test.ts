import { describe, expect, it } from 'vitest'
import { calculateElectricity, resolveTariff, TARIFF_PRESETS, validateElectricityInput } from './calc'

describe('calculateElectricity', () => {
  it('contoh di halaman: 100 W, 10 jam, 1 unit, Rp1.444,70', () => {
    expect(calculateElectricity(100, 10, 1, 1444.7)).toEqual({
      watt: 100,
      hours: 10,
      units: 1,
      tariff: 1444.7,
      dailyKwh: 1,
      monthlyKwh: 30,
      yearlyKwh: 365,
      dailyCost: 1444.7,
      monthlyCost: 43_341,
      yearlyCost: 527_315.5,
    })
  })
  it('AC 350 W, 8 jam, tarif Rp1.699,53', () => {
    const r = calculateElectricity(350, 8, 1, 1699.53)
    expect(r.dailyKwh).toBe(2.8)
    expect(r.monthlyKwh).toBe(84)
    expect(r.dailyCost).toBe(4758.68)
    expect(r.monthlyCost).toBe(142_760.52)
    expect(r.yearlyCost).toBe(1_736_919.66)
  })
  it('banyak unit: 2 lampu 15 W, 12 jam, Rp1.352', () => {
    const r = calculateElectricity(15, 12, 2, 1352)
    expect(r.dailyKwh).toBe(0.36)
    expect(r.monthlyKwh).toBe(10.8)
    expect(r.yearlyKwh).toBe(131.4)
    expect(r.dailyCost).toBe(486.72)
    expect(r.monthlyCost).toBe(14_601.6)
    expect(r.yearlyCost).toBe(177_652.8)
  })
  it('jam desimal dan banyak unit', () => {
    const r = calculateElectricity(1000, 1.5, 10, 1000)
    expect(r.dailyKwh).toBe(15)
    expect(r.monthlyCost).toBe(450_000)
    expect(r.yearlyCost).toBe(5_475_000)
  })
  it('menolak nilai tidak sah', () => {
    expect(() => calculateElectricity(0, 1, 1, 1000)).toThrow(RangeError)
    expect(() => calculateElectricity(100, 25, 1, 1000)).toThrow(RangeError)
    expect(() => calculateElectricity(100, 1, 1.5, 1000)).toThrow(RangeError)
    expect(() => calculateElectricity(100, 1, 1, 0)).toThrow(RangeError)
  })
})

describe('tarif', () => {
  it('pilihan cepat', () => {
    expect(TARIFF_PRESETS.map((p) => p.value)).toEqual([1352, 1444.7, 1699.53])
    expect(resolveTariff('1444.70', '')).toEqual({ value: 1444.7 })
  })
  it('tarif manual', () => {
    expect(resolveTariff('manual', '1.444,70')).toEqual({ value: 1444.7 })
    expect(resolveTariff('manual', 'Rp 1.352')).toEqual({ value: 1352 })
    expect(resolveTariff('manual', '1500.5')).toEqual({ value: 1500.5 })
    expect(resolveTariff('manual', '').error).toMatch(/Masukkan/)
    expect(resolveTariff('manual', '0').error).toMatch(/lebih dari/)
    expect(resolveTariff('manual', '-1').error).toMatch(/negatif/)
    expect(resolveTariff('manual', '100.001').error).toMatch(/maksimal/)
    expect(resolveTariff('manual', '1444,705').error).toMatch(/2 angka/)
  })
})

describe('validateElectricityInput', () => {
  it('input sah', () => {
    expect(validateElectricityInput({ watt: '100', hours: '10', units: '1', tariff: '' }, '1444.70')).toEqual({
      ok: true,
      watt: 100,
      hours: 10,
      units: 1,
      tariff: 1444.7,
    })
  })
  it('batas dan pesan error', () => {
    const v = validateElectricityInput({ watt: '100001', hours: '24,5', units: '1001', tariff: '' }, 'manual')
    expect(v.ok).toBe(false)
    if (!v.ok) {
      expect(v.errors.watt).toMatch(/100.000/)
      expect(v.errors.hours).toMatch(/24 jam/)
      expect(v.errors.units).toMatch(/1.000/)
      expect(v.errors.tariff).toMatch(/Masukkan/)
    }
    const w = validateElectricityInput({ watt: '0', hours: '0', units: '2,5' }, '1352')
    expect(w.ok).toBe(false)
    if (!w.ok) {
      expect(w.errors.watt).toMatch(/lebih dari 0/)
      expect(w.errors.hours).toMatch(/lebih dari 0/)
      expect(w.errors.units).toMatch(/bulat/)
    }
    expect(validateElectricityInput({}, '1352').ok).toBe(false)
    expect(validateElectricityInput({ watt: '100.000', hours: '24', units: '1.000' }, '1352').ok).toBe(false) // "1.000" bukan bilangan bulat tanpa titik
    expect(validateElectricityInput({ watt: '100.000', hours: '24', units: '1000' }, '1352').ok).toBe(true)
  })
})
