import { describe, expect, it } from 'vitest'
import { calculateTax, validateTaxInput, type TaxMode, type TaxResult } from './calc'

function expectFinite(r: TaxResult) {
  for (const v of [r.base, r.tax, r.total, r.rate]) {
    expect(Number.isFinite(v)).toBe(true)
    expect(Object.is(v, -0)).toBe(false)
  }
}

describe('calculateTax: Tambah Pajak', () => {
  it('contoh di halaman: Rp1.000.000, tarif 11%', () => {
    expect(calculateTax(1_000_000, 11, 'tambah')).toEqual({
      mode: 'tambah',
      rate: 11,
      base: 1_000_000,
      tax: 110_000,
      total: 1_110_000,
    })
  })

  it('tarif desimal 2,5%', () => {
    expect(calculateTax(4_000_000, 2.5, 'tambah')).toMatchObject({ tax: 100_000, total: 4_100_000 })
  })

  it('pajak sampai sen', () => {
    expect(calculateTax(999, 11, 'tambah')).toMatchObject({ tax: 109.89, total: 1_108.89 })
  })

  it('tarif 0%: pajak Rp0, total = harga dasar', () => {
    const r = calculateTax(500_000, 0, 'tambah')
    expect(r).toMatchObject({ base: 500_000, tax: 0, total: 500_000 })
    expectFinite(r)
  })

  it('tarif 100%: total dua kali lipat', () => {
    expect(calculateTax(250_000, 100, 'tambah')).toMatchObject({ tax: 250_000, total: 500_000 })
  })
})

describe('calculateTax: Pisahkan Pajak', () => {
  it('contoh di halaman: Rp1.110.000 termasuk pajak 11%', () => {
    expect(calculateTax(1_110_000, 11, 'pisahkan')).toEqual({
      mode: 'pisahkan',
      rate: 11,
      base: 1_000_000,
      tax: 110_000,
      total: 1_110_000,
    })
  })

  it('bebas galat floating-point pada berbagai tarif', () => {
    expect(calculateTax(1_120_000, 12, 'pisahkan')).toMatchObject({ base: 1_000_000, tax: 120_000 })
    expect(calculateTax(110, 10, 'pisahkan')).toMatchObject({ base: 100, tax: 10 })
    expect(calculateTax(1_025, 2.5, 'pisahkan')).toMatchObject({ base: 1_000, tax: 25 })
    expect(calculateTax(1_070, 7, 'pisahkan')).toMatchObject({ base: 1_000, tax: 70 })
  })

  it('hasil tidak bulat dibulatkan sampai sen, dasar + pajak = total', () => {
    const r = calculateTax(100_000, 11, 'pisahkan')
    expect(r.base).toBe(90_090.09)
    expect(r.tax).toBe(9_909.91)
    expect(r.base + r.tax).toBeCloseTo(r.total, 6)
  })

  it('tarif 0%: harga dasar = harga total, pajak Rp0', () => {
    const r = calculateTax(1_110_000, 0, 'pisahkan')
    expect(r).toMatchObject({ base: 1_110_000, tax: 0, total: 1_110_000 })
    expectFinite(r)
  })

  it('tarif 100%: harga dasar separuh', () => {
    expect(calculateTax(500_000, 100, 'pisahkan')).toMatchObject({ base: 250_000, tax: 250_000 })
  })

  it('kebalikan Tambah Pajak memberi harga dasar yang sama', () => {
    for (const [base, rate] of [
      [1_000_000, 11],
      [75_000, 12],
      [123_456, 2.5],
      [1_000_000_000_000, 11],
    ]) {
      const added = calculateTax(base, rate, 'tambah')
      expect(calculateTax(added.total, rate, 'pisahkan').base).toBeCloseTo(base, 2)
    }
  })
})

describe('calculateTax: batas dan nilai ekstrem', () => {
  it('nilai ekstrem tetap angka terhingga', () => {
    for (const mode of ['tambah', 'pisahkan'] as TaxMode[]) {
      for (const [a, r] of [
        [1, 0],
        [1, 100],
        [1, 0.01],
        [1_000_000_000_000, 100],
        [1_000_000_000_000, 0],
        [7, 33.33],
      ]) {
        expectFinite(calculateTax(a, r, mode))
      }
    }
  })

  it('menolak angka tidak sah', () => {
    expect(() => calculateTax(0, 11, 'tambah')).toThrow(RangeError)
    expect(() => calculateTax(-1, 11, 'tambah')).toThrow(RangeError)
    expect(() => calculateTax(Number.NaN, 11, 'pisahkan')).toThrow(RangeError)
    expect(() => calculateTax(Number.POSITIVE_INFINITY, 11, 'pisahkan')).toThrow(RangeError)
    expect(() => calculateTax(100, -1, 'tambah')).toThrow(RangeError)
    expect(() => calculateTax(100, 100.01, 'pisahkan')).toThrow(RangeError)
    expect(() => calculateTax(100, Number.NaN, 'tambah')).toThrow(RangeError)
  })
})

describe('validateTaxInput', () => {
  it('input sah, termasuk titik ribuan dan koma desimal', () => {
    expect(validateTaxInput({ amount: '1.000.000', rate: '11' }, 'tambah')).toEqual({ ok: true, amount: 1_000_000, rate: 11 })
    expect(validateTaxInput({ amount: 'Rp1.110.000', rate: '2,5' }, 'pisahkan')).toEqual({ ok: true, amount: 1_110_000, rate: 2.5 })
    expect(validateTaxInput({ amount: '1', rate: '0' }, 'tambah')).toEqual({ ok: true, amount: 1, rate: 0 })
    expect(validateTaxInput({ amount: '1.000.000.000.000', rate: '100' }, 'tambah').ok).toBe(true)
  })

  it('kosong, null, dan undefined', () => {
    for (const v of ['', '   ', null, undefined]) {
      const r = validateTaxInput({ amount: v, rate: v }, 'tambah')
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.amount).toMatch(/Masukkan/)
        expect(r.errors.rate).toMatch(/Masukkan/)
      }
    }
    expect(validateTaxInput({}, 'pisahkan').ok).toBe(false)
  })

  it('pesan harga menyesuaikan mode', () => {
    const a = validateTaxInput({ amount: '', rate: '11' }, 'tambah')
    const b = validateTaxInput({ amount: '', rate: '11' }, 'pisahkan')
    expect(!a.ok && a.errors.amount).toMatch(/sebelum pajak/)
    expect(!b.ok && b.errors.amount).toMatch(/termasuk pajak/)
  })

  it('bukan angka', () => {
    const r = validateTaxInput({ amount: 'abc', rate: 'sebelas' }, 'tambah')
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.amount).toMatch(/hanya boleh berisi angka/)
      expect(r.errors.rate).toMatch(/hanya boleh berisi angka/)
    }
  })

  it('nol, negatif, dan melebihi batas', () => {
    const zero = validateTaxInput({ amount: '0', rate: '11' }, 'tambah')
    expect(!zero.ok && zero.errors.amount).toMatch(/lebih dari Rp0/)
    const neg = validateTaxInput({ amount: '-5.000', rate: '-1' }, 'tambah')
    expect(!neg.ok && neg.errors.amount).toMatch(/negatif/)
    expect(!neg.ok && neg.errors.rate).toMatch(/negatif/)
    const big = validateTaxInput({ amount: '1.000.000.000.001', rate: '100,5' }, 'pisahkan')
    expect(!big.ok && big.errors.amount).toMatch(/Maksimal Rp1 triliun/)
    expect(!big.ok && big.errors.rate).toMatch(/maksimal 100%/)
  })

  it('input sah selalu menghasilkan angka terhingga di kedua mode', () => {
    for (const mode of ['tambah', 'pisahkan'] as TaxMode[]) {
      for (const [amount, rate] of [
        ['1', '0'],
        ['1', '100'],
        ['1.000.000.000.000', '0,01'],
        ['999.999', '12'],
      ]) {
        const v = validateTaxInput({ amount, rate }, mode)
        expect(v.ok).toBe(true)
        if (v.ok) expectFinite(calculateTax(v.amount, v.rate, mode))
      }
    }
  })
})
