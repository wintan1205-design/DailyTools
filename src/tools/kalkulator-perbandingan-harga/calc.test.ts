import { describe, expect, it } from 'vitest'
import {
  comparePrices,
  formatUnitPrice,
  parseQuantityInput,
  validatePriceComparisonInput,
  type PriceComparisonResult,
} from './calc'

function expectFinite(r: PriceComparisonResult) {
  for (const v of [r.unitA, r.unitB, r.difference, r.savingsPercent]) {
    expect(Number.isFinite(v)).toBe(true)
    expect(Object.is(v, -0)).toBe(false)
  }
}

describe('comparePrices', () => {
  it('contoh di halaman: Rp10.000/200 vs Rp20.000/500 → Produk B lebih hemat 20%', () => {
    const r = comparePrices(10_000, 200, 20_000, 500)
    expect(r.unitA).toBe(50)
    expect(r.unitB).toBe(40)
    expect(r.cheaper).toBe('B')
    expect(r.difference).toBe(10)
    expect(r.savingsPercent).toBe(20)
  })

  it('Produk A lebih hemat', () => {
    const r = comparePrices(7_000, 1_500, 3_500, 600)
    expect(r.cheaper).toBe('A')
    expect(r.unitA).toBeCloseTo(4.666667, 6)
    expect(r.unitB).toBeCloseTo(5.833333, 6)
    expect(r.savingsPercent).toBe(20)
  })

  it('harga per satuan sama: selisih 0, hemat 0%', () => {
    const r = comparePrices(12_000, 10, 30_000, 25)
    expect(r.cheaper).toBe('sama')
    expect(r.difference).toBe(0)
    expect(r.savingsPercent).toBe(0)
  })

  it('sama walau ada galat floating-point kecil', () => {
    // 0,1 + 0,2 di komputer = 0,30000000000000004
    const r = comparePrices(3, 0.1 + 0.2, 10, 1)
    expect(r.cheaper).toBe('sama')
    expect(comparePrices(100, 3, 200, 6).cheaper).toBe('sama')
  })

  it('isi desimal', () => {
    const r = comparePrices(8_000, 0.5, 15_000, 1.5)
    expect(r.unitA).toBe(16_000)
    expect(r.unitB).toBe(10_000)
    expect(r.cheaper).toBe('B')
    expect(r.difference).toBe(6_000)
    expect(r.savingsPercent).toBe(37.5)
  })

  it('harga per satuan desimal kecil tetap terbaca (Rp40,50 per gram)', () => {
    const r = comparePrices(8_100, 200, 9_000, 200)
    expect(r.unitA).toBe(40.5)
    expect(formatUnitPrice(r.unitA)).toBe('Rp40,50')
  })

  it('nilai ekstrem tetap angka terhingga', () => {
    for (const [pa, qa, pb, qb] of [
      [1, 1_000_000, 1, 0.001],
      [1_000_000_000_000, 1, 1, 1_000_000],
      [1_000_000_000, 0.001, 1, 0.000001],
      [1_000_000_000_000, 1_000_000, 1_000_000_000_000, 1_000_000],
      [7, 3, 11, 0.7],
    ]) {
      expectFinite(comparePrices(pa, qa, pb, qb))
    }
  })

  it('menolak angka tidak sah', () => {
    expect(() => comparePrices(0, 1, 1, 1)).toThrow(RangeError)
    expect(() => comparePrices(1, 0, 1, 1)).toThrow(RangeError)
    expect(() => comparePrices(1, 1, -1, 1)).toThrow(RangeError)
    expect(() => comparePrices(1, 1, 1, -1)).toThrow(RangeError)
    expect(() => comparePrices(Number.NaN, 1, 1, 1)).toThrow(RangeError)
    expect(() => comparePrices(1, Number.NaN, 1, 1)).toThrow(RangeError)
    expect(() => comparePrices(1, Number.POSITIVE_INFINITY, 1, 1)).toThrow(RangeError)
    expect(() => comparePrices(1, 1, 1, 1_000_001)).toThrow(RangeError)
    expect(() => comparePrices(1_000_000_000_000, 0.5, 1, 1)).toThrow(RangeError)
  })
})

describe('formatUnitPrice', () => {
  it('Rp1 ke atas seperti Rupiah biasa', () => {
    expect(formatUnitPrice(50)).toBe('Rp50')
    expect(formatUnitPrice(4.666667)).toBe('Rp4,67')
    expect(formatUnitPrice(1_200)).toBe('Rp1.200')
    expect(formatUnitPrice(0)).toBe('Rp0')
  })

  it('di bawah Rp1 tidak dibulatkan menjadi Rp0', () => {
    expect(formatUnitPrice(0.0125)).toBe('Rp0,0125')
    expect(formatUnitPrice(0.333333)).toBe('Rp0,333')
    expect(formatUnitPrice(0.000001)).toBe('Rp0,000001')
  })
})

describe('parseQuantityInput', () => {
  it.each([
    ['200', 200],
    ['0,5', 0.5],
    ['1,5', 1.5],
    [',5', 0.5],
    ['1.5', 1.5],
    ['0.25', 0.25],
    ['1.000', 1_000],
    ['2.500', 2_500],
    ['1.000.000', 1_000_000],
    ['1.250,5', 1_250.5],
    [' 600 ', 600],
    ['-3', -3],
    ['0', 0],
  ])('%s → %s', (raw, expected) => {
    expect(parseQuantityInput(raw)).toEqual({ status: 'ok', value: expected })
  })

  it('kosong dan tidak sah', () => {
    expect(parseQuantityInput('')).toEqual({ status: 'empty' })
    expect(parseQuantityInput('   ')).toEqual({ status: 'empty' })
    for (const raw of ['abc', '1,2,3', '1.2.3', '1,', '1.', '12.34,5', '--1', '1e3']) {
      expect(parseQuantityInput(raw), raw).toEqual({ status: 'invalid' })
    }
  })
})

describe('validatePriceComparisonInput', () => {
  it('input sah, termasuk isi desimal', () => {
    expect(validatePriceComparisonInput({ priceA: '10.000', qtyA: '200', priceB: '20.000', qtyB: '500' })).toEqual({
      ok: true,
      priceA: 10_000,
      qtyA: 200,
      priceB: 20_000,
      qtyB: 500,
    })
    expect(validatePriceComparisonInput({ priceA: 'Rp8.000', qtyA: '0,5', priceB: '15.000', qtyB: '1,5' })).toMatchObject({
      ok: true,
      qtyA: 0.5,
      qtyB: 1.5,
    })
  })

  it('kosong, null, dan undefined', () => {
    for (const v of ['', ' ', null, undefined]) {
      const r = validatePriceComparisonInput({ priceA: v, qtyA: v, priceB: v, qtyB: v })
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.priceA).toMatch(/Masukkan harga Produk A/)
        expect(r.errors.qtyA).toMatch(/Masukkan isi/)
        expect(r.errors.priceB).toMatch(/Masukkan harga Produk B/)
        expect(r.errors.qtyB).toMatch(/Masukkan isi/)
      }
    }
    expect(validatePriceComparisonInput({}).ok).toBe(false)
  })

  it('bukan angka', () => {
    const r = validatePriceComparisonInput({ priceA: 'sepuluh', qtyA: 'dua', priceB: '1,5', qtyB: '1,2,3' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.priceA).toMatch(/hanya boleh berisi angka/)
      expect(r.errors.qtyA).toMatch(/hanya boleh berisi angka/)
      expect(r.errors.priceB).toMatch(/hanya boleh berisi angka/)
      expect(r.errors.qtyB).toMatch(/hanya boleh berisi angka/)
    }
  })

  it('nol, negatif, dan melebihi batas', () => {
    const zero = validatePriceComparisonInput({ priceA: '0', qtyA: '0', priceB: '0', qtyB: '0,0' })
    expect(!zero.ok && zero.errors.priceA).toMatch(/lebih dari Rp0/)
    expect(!zero.ok && zero.errors.qtyA).toMatch(/lebih dari 0/)
    expect(!zero.ok && zero.errors.qtyB).toMatch(/lebih dari 0/)
    const neg = validatePriceComparisonInput({ priceA: '-1', qtyA: '-1', priceB: '-1', qtyB: '-0,5' })
    expect(!neg.ok && neg.errors.priceA).toMatch(/negatif/)
    expect(!neg.ok && neg.errors.qtyA).toMatch(/negatif/)
    expect(!neg.ok && neg.errors.qtyB).toMatch(/negatif/)
    const big = validatePriceComparisonInput({
      priceA: '1.000.000.000.001',
      qtyA: '1.000.001',
      priceB: '1.000.000.000.000',
      qtyB: '1.000.000',
    })
    expect(!big.ok && big.errors.priceA).toMatch(/Maksimal Rp1 triliun/)
    expect(!big.ok && big.errors.qtyA).toMatch(/Maksimal 1.000.000/)
    expect(!big.ok && big.errors.priceB).toBeUndefined()
    expect(!big.ok && big.errors.qtyB).toBeUndefined()
  })

  it('isi lebih dari 6 angka di belakang koma ditolak', () => {
    const r = validatePriceComparisonInput({ priceA: '1.000', qtyA: '0,0000001', priceB: '1.000', qtyB: '1.0000001' })
    expect(!r.ok && r.errors.qtyA).toMatch(/6 angka di belakang koma/)
    expect(!r.ok && r.errors.qtyB).toMatch(/6 angka di belakang koma/)
    expect(validatePriceComparisonInput({ priceA: '1', qtyA: '0,000001', priceB: '1', qtyB: '1.000' }).ok).toBe(true)
  })

  it('harga per satuan di atas Rp1 triliun ditolak dengan pesan jelas', () => {
    const r = validatePriceComparisonInput({ priceA: '999.999.999.999', qtyA: '0,001', priceB: '1', qtyB: '1' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.qtyA).toMatch(/Rp1 triliun/)
      expect(r.errors.qtyB).toBeUndefined()
    }
    expect(validatePriceComparisonInput({ priceA: '1.000.000.000.000', qtyA: '1', priceB: '1', qtyB: '1' }).ok).toBe(true)
  })

  it('input sah selalu menghasilkan angka terhingga', () => {
    for (const [priceA, qtyA, priceB, qtyB] of [
      ['1', '1.000.000', '1.000.000.000', '0,001'],
      ['1.000.000.000.000', '1', '1', '0,000001'],
      ['7', '3', '11', '0,7'],
      ['10.000', '200', '20.000', '500'],
    ]) {
      const v = validatePriceComparisonInput({ priceA, qtyA, priceB, qtyB })
      expect(v.ok).toBe(true)
      if (v.ok) expectFinite(comparePrices(v.priceA, v.qtyA, v.priceB, v.qtyB))
    }
  })
})
