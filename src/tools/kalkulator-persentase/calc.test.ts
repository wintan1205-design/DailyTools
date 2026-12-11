import { describe, expect, it } from 'vitest'
import {
  calculateChange,
  calculatePercentOf,
  calculateShare,
  validateChangeInput,
  validatePercentOfInput,
  validateShareInput,
} from './calc'

describe('Mode 1: nilai dari persentase (nilai × persen / 100)', () => {
  it.each([
    // [persen, nilai, hasil]
    [20, 150_000, 30_000],
    [10, 350_000, 35_000],
    [12.5, 80_000, 10_000],
    [2.5, 4_000_000, 100_000],
    [150, 200_000, 300_000],
    [33, 99_999, 32_999.67],
    [0.01, 1_234_567, 123.46],
    [7.5, 1_000_000_000_000, 75_000_000_000],
  ])('%s%% dari %s = %s', (percent, value, result) => {
    expect(calculatePercentOf(percent, value).result).toBe(result)
  })

  it('menghitung nilai setelah ditambah dan dikurangi persentase', () => {
    expect(calculatePercentOf(20, 150_000)).toMatchObject({ increased: 180_000, decreased: 120_000 })
  })

  it('angka nol: 0% atau nilai 0 menghasilkan 0', () => {
    expect(calculatePercentOf(0, 150_000).result).toBe(0)
    expect(calculatePercentOf(20, 0).result).toBe(0)
  })

  it('tidak terkena kesalahan pembulatan desimal', () => {
    expect(calculatePercentOf(10, 30).result).toBe(3)
    expect(calculatePercentOf(0.1, 1_005).result).toBe(1.01)
  })
})

describe('Mode 2: persentase dari nilai (bagian / total × 100)', () => {
  it.each([
    // [bagian, total, persen]
    [30_000, 150_000, 20],
    [75_000, 300_000, 25],
    [1, 3, 33.33],
    [2, 3, 66.67],
    [150_000, 100_000, 150],
    [150_000, 150_000, 100],
    [1, 8, 12.5],
  ])('%s dari %s = %s%%', (part, total, percent) => {
    expect(calculateShare(part, total).percent).toBe(percent)
  })

  it('bagian nol menghasilkan 0%', () => {
    expect(calculateShare(0, 150_000)).toMatchObject({ percent: 0, remainder: 150_000 })
  })

  it('menghitung sisa dari total (negatif jika bagian lebih besar)', () => {
    expect(calculateShare(30_000, 150_000).remainder).toBe(120_000)
    expect(calculateShare(150_000, 100_000).remainder).toBe(-50_000)
  })

  it('menolak pembagian dengan nol', () => {
    expect(() => calculateShare(10, 0)).toThrow(RangeError)
  })
})

describe('Mode 3: perubahan persentase ((baru − awal) / awal × 100)', () => {
  it('kenaikan: 100.000 → 125.000 = naik 25%', () => {
    expect(calculateChange(100_000, 125_000)).toEqual({
      initial: 100_000,
      final: 125_000,
      difference: 25_000,
      percent: 25,
      direction: 'naik',
    })
  })

  it('penurunan: 125.000 → 100.000 = turun 20% (bukan 25%)', () => {
    expect(calculateChange(125_000, 100_000)).toMatchObject({ difference: -25_000, percent: -20, direction: 'turun' })
  })

  it('tidak berubah: nilai sama = tetap 0%', () => {
    expect(calculateChange(50_000, 50_000)).toMatchObject({ difference: 0, percent: 0, direction: 'tetap' })
  })

  it('nilai baru nol = turun 100%', () => {
    expect(calculateChange(80_000, 0)).toMatchObject({ percent: -100, direction: 'turun' })
  })

  it.each([
    // [awal, baru, persen]
    [3, 4, 33.33],
    [3, 2, -33.33],
    [100_000, 300_000, 200],
    [12_000, 12_345, 2.88],
    [999_999, 1_000_000, 0],
  ])('%s → %s = %s%% (dibulatkan 2 desimal)', (initial, final, percent) => {
    expect(calculateChange(initial, final).percent).toBe(percent)
  })

  it('perubahan sangat kecil tetap tercatat arahnya walau persen dibulatkan ke 0', () => {
    expect(calculateChange(999_999, 1_000_000).direction).toBe('naik')
  })

  it('arah tetap benar jika nilai awal negatif (dipakai di luar form)', () => {
    expect(calculateChange(-100, -50)).toMatchObject({ percent: 50, direction: 'naik' })
  })

  it('menolak nilai awal nol', () => {
    expect(() => calculateChange(0, 100)).toThrow(RangeError)
  })
})

describe('validasi mode 1', () => {
  it('menerima persen desimal (koma atau titik) dan nominal bertitik ribuan', () => {
    expect(validatePercentOfInput({ percent: '12,5', value: '1.500.000' })).toEqual({
      ok: true,
      values: { percent: 12.5, value: 1_500_000 },
    })
    expect(validatePercentOfInput({ percent: '7.5', value: 'Rp 99.000' })).toEqual({
      ok: true,
      values: { percent: 7.5, value: 99_000 },
    })
  })

  it('menerima angka nol dan persen di atas 100', () => {
    expect(validatePercentOfInput({ percent: '0', value: '0' }).ok).toBe(true)
    expect(validatePercentOfInput({ percent: '150', value: '200.000' }).ok).toBe(true)
  })

  it('menolak input kosong', () => {
    const r = validatePercentOfInput({ percent: ' ', value: '' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.percent).toMatch(/masukkan persentase/i)
      expect(r.errors.value).toMatch(/masukkan nilai/i)
    }
  })

  it('menolak teks yang bukan angka', () => {
    for (const [percent, value] of [['abc', 'x'], ['1,2,3', '1.2.3'], ['--5', '15,5'], ['Infinity', '1e5']]) {
      const r = validatePercentOfInput({ percent, value })
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.percent).toMatch(/angka/)
        expect(r.errors.value).toMatch(/angka/)
      }
    }
  })

  it('menolak angka negatif', () => {
    const r = validatePercentOfInput({ percent: '-10', value: '-50.000' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.percent).toMatch(/negatif/)
      expect(r.errors.value).toMatch(/negatif/)
    }
  })

  it('menolak angka yang terlalu besar', () => {
    const r = validatePercentOfInput({ percent: '1000001', value: '1.000.000.000.001' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.percent).toMatch(/terlalu besar/)
      expect(r.errors.value).toMatch(/terlalu besar/)
    }
  })

  it('hanya memberi error pada kolom yang salah', () => {
    const r = validatePercentOfInput({ percent: '20', value: '' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.percent).toBeUndefined()
      expect(r.errors.value).toBeDefined()
    }
  })
})

describe('validasi mode 2', () => {
  it('menerima input yang sah, termasuk bagian nol', () => {
    expect(validateShareInput({ part: '30.000', total: '150.000' })).toEqual({
      ok: true,
      values: { part: 30_000, total: 150_000 },
    })
    expect(validateShareInput({ part: '0', total: '150.000' }).ok).toBe(true)
  })

  it('menolak nilai total nol (pembagi nol)', () => {
    const r = validateShareInput({ part: '30.000', total: '0' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.total).toMatch(/tidak boleh nol/)
      expect(r.errors.part).toBeUndefined()
    }
  })

  it('menolak kosong, bukan angka, dan negatif', () => {
    const empty = validateShareInput({ part: '', total: '' })
    const text = validateShareInput({ part: 'tiga puluh', total: '1,5' })
    const negative = validateShareInput({ part: '-1', total: '-100' })
    for (const r of [empty, text, negative]) {
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.part).toBeDefined()
        expect(r.errors.total).toBeDefined()
      }
    }
  })
})

describe('validasi mode 3', () => {
  it('menerima input yang sah, termasuk nilai baru nol', () => {
    expect(validateChangeInput({ initial: '100.000', final: '125.000' })).toEqual({
      ok: true,
      values: { initial: 100_000, final: 125_000 },
    })
    expect(validateChangeInput({ initial: '100.000', final: '0' }).ok).toBe(true)
  })

  it('menolak nilai awal nol (pembagi nol)', () => {
    const r = validateChangeInput({ initial: '0', final: '125.000' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.initial).toMatch(/tidak boleh nol/)
      expect(r.errors.final).toBeUndefined()
    }
  })

  it('menolak kosong, bukan angka, dan negatif', () => {
    const empty = validateChangeInput({ initial: ' ', final: '' })
    const text = validateChangeInput({ initial: 'seratus', final: '12,5' })
    const negative = validateChangeInput({ initial: '-100.000', final: '-5' })
    for (const r of [empty, text, negative]) {
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.initial).toBeDefined()
        expect(r.errors.final).toBeDefined()
      }
    }
  })
})
