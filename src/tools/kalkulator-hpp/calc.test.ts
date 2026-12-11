import { describe, expect, it } from 'vitest'
import { calculateHpp, validateHppInput } from './calc'

describe('calculateHpp', () => {
  it.each([
    // [bahan baku, tenaga kerja, operasional, jumlah, total biaya, HPP per unit]
    [500_000, 200_000, 100_000, 100, 800_000, 8_000],
    [1_200_000, 450_000, 150_000, 120, 1_800_000, 15_000],
    [100_000, 0, 0, 3, 100_000, 33_333.33],
    [10_000, 0, 0, 6, 10_000, 1_666.67],
    [1, 0, 0, 3, 1, 0.33],
    [2_500_000, 1_000_000, 500_000, 1, 4_000_000, 4_000_000],
    [1_000_000_000_000, 1_000_000_000_000, 1_000_000_000_000, 7, 3_000_000_000_000, 428_571_428_571.43],
  ])('biaya %s + %s + %s untuk %s unit → total %s, HPP %s', (m, l, o, u, total, hpp) => {
    const r = calculateHpp(m, l, o, u)
    expect(r.totalCost).toBe(total)
    expect(r.hppPerUnit).toBe(hpp)
    expect(Number.isFinite(r.hppPerUnit)).toBe(true)
  })

  it('menghitung biaya per unit dan porsi setiap komponen', () => {
    const r = calculateHpp(500_000, 200_000, 100_000, 100)
    expect(r.perUnit).toEqual({ materials: 5_000, labor: 2_000, overhead: 1_000 })
    expect(r.share).toEqual({ materials: 62.5, labor: 25, overhead: 12.5 })
  })

  it('porsi komponen yang dibulatkan tetap mendekati 100%', () => {
    const r = calculateHpp(1, 1, 1, 1)
    expect(r.share.materials).toBe(33.33)
    expect(r.share.materials + r.share.labor + r.share.overhead).toBeCloseTo(100, 1)
  })

  it('HPP × jumlah produk kembali mendekati total biaya (selisih pembulatan maks. setengah sen per unit)', () => {
    for (const [m, l, o, u] of [[777_777, 0, 1, 9], [123_456, 7_890, 1_234, 37], [999_999, 1, 0, 1_000]]) {
      const r = calculateHpp(m, l, o, u)
      expect(Math.abs(r.hppPerUnit * u - r.totalCost)).toBeLessThanOrEqual(0.005 * u + 1e-6)
    }
  })

  it('tidak terkena kesalahan pembulatan desimal biner', () => {
    expect(calculateHpp(3, 0, 0, 10).hppPerUnit).toBe(0.3)
    expect(calculateHpp(1_005, 0, 0, 1_000).hppPerUnit).toBe(1.01)
  })
})

describe('validateHppInput', () => {
  const valid = { materials: '500.000', labor: '200.000', overhead: '100.000', units: '100' }

  it('menerima input sah, termasuk titik ribuan dan awalan Rp', () => {
    expect(validateHppInput(valid)).toEqual({ ok: true, materials: 500_000, labor: 200_000, overhead: 100_000, units: 100 })
    expect(validateHppInput({ materials: 'Rp 1.500.000', labor: '0', overhead: '0', units: '1.000' })).toEqual({
      ok: true,
      materials: 1_500_000,
      labor: 0,
      overhead: 0,
      units: 1_000,
    })
  })

  it('menolak input kosong dan menyarankan isi 0 untuk biaya', () => {
    const r = validateHppInput({ materials: '', labor: ' ', overhead: '', units: '' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.materials).toMatch(/isi 0/i)
      expect(r.errors.labor).toMatch(/tenaga kerja/i)
      expect(r.errors.overhead).toMatch(/operasional/i)
      expect(r.errors.units).toMatch(/jumlah produk/i)
    }
  })

  it('menolak angka negatif', () => {
    const r = validateHppInput({ materials: '-1', labor: '-500.000', overhead: '-0', units: '-5' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.materials).toMatch(/negatif/)
      expect(r.errors.labor).toMatch(/negatif/)
      expect(r.errors.units).toMatch(/negatif/)
    }
  })

  it('menolak jumlah produk nol (mencegah pembagian dengan nol)', () => {
    const r = validateHppInput({ ...valid, units: '0' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.units).toMatch(/minimal 1/)
  })

  it('menolak jumlah produk desimal', () => {
    for (const units of ['2,5', '2.5', '0.5']) {
      const r = validateHppInput({ ...valid, units })
      expect(r.ok, units).toBe(false)
      if (!r.ok) expect(r.errors.units).toMatch(/bulat/)
    }
  })

  it('menolak total biaya Rp0', () => {
    const r = validateHppInput({ materials: '0', labor: '0', overhead: '0', units: '10' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.materials).toMatch(/Rp0/)
  })

  it('menolak teks yang bukan angka', () => {
    for (const bad of ['abc', '1.2.3', '15,5', '1e5', 'Infinity', 'NaN']) {
      const r = validateHppInput({ materials: bad, labor: bad, overhead: bad, units: bad })
      expect(r.ok, bad).toBe(false)
      if (!r.ok) {
        expect(r.errors.materials).toBeDefined()
        expect(r.errors.labor).toBeDefined()
        expect(r.errors.overhead).toBeDefined()
        expect(r.errors.units).toBeDefined()
      }
    }
  })

  it('menolak nilai di atas batas', () => {
    const r = validateHppInput({ ...valid, overhead: '1.000.000.000.001', units: '1.000.000.001' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.overhead).toMatch(/terlalu besar/)
      expect(r.errors.units).toMatch(/terlalu besar/)
    }
  })

  it('hanya memberi error pada kolom yang salah', () => {
    const r = validateHppInput({ ...valid, labor: 'x' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(Object.keys(r.errors)).toEqual(['labor'])
  })
})
