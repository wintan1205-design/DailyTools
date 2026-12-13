import { describe, expect, it } from 'vitest'
import { calculateTip, validateTipInput, type TipResult } from './calc'

function expectFinite(r: TipResult) {
  for (const v of Object.values(r)) {
    expect(Number.isFinite(v)).toBe(true)
    expect(Object.is(v, -0)).toBe(false)
  }
}

describe('calculateTip', () => {
  it('contoh di halaman: Rp200.000, tip 10%, 2 orang', () => {
    expect(calculateTip(200_000, 10, 2)).toEqual({
      bill: 200_000,
      rate: 10,
      people: 2,
      tip: 20_000,
      total: 220_000,
      tipPerPerson: 10_000,
      totalPerPerson: 110_000,
    })
  })

  it('1 orang: per orang sama dengan total', () => {
    const r = calculateTip(85_000, 15, 1)
    expect(r).toMatchObject({ tip: 12_750, total: 97_750, tipPerPerson: 12_750, totalPerPerson: 97_750 })
  })

  it('banyak orang', () => {
    expect(calculateTip(1_200_000, 5, 6)).toMatchObject({ tip: 60_000, total: 1_260_000, tipPerPerson: 10_000, totalPerPerson: 210_000 })
  })

  it('pembagian tidak rata dibulatkan sampai sen', () => {
    const r = calculateTip(100_000, 10, 3)
    expect(r.tip).toBe(10_000)
    expect(r.total).toBe(110_000)
    expect(r.tipPerPerson).toBe(3_333.33)
    expect(r.totalPerPerson).toBe(36_666.67)
  })

  it('tip 0%: total = tagihan', () => {
    const r = calculateTip(150_000, 0, 3)
    expect(r).toMatchObject({ tip: 0, total: 150_000, tipPerPerson: 0, totalPerPerson: 50_000 })
    expectFinite(r)
  })

  it('tip desimal dan tip 100%', () => {
    expect(calculateTip(80_000, 7.5, 1)).toMatchObject({ tip: 6_000, total: 86_000 })
    expect(calculateTip(80_000, 100, 4)).toMatchObject({ tip: 80_000, total: 160_000, totalPerPerson: 40_000 })
  })

  it('nilai ekstrem tetap angka terhingga', () => {
    for (const [b, r, n] of [
      [1, 0, 1],
      [1, 100, 1000],
      [1_000_000_000_000, 100, 1],
      [1_000_000_000_000, 0, 1000],
      [7, 33.33, 3],
    ]) {
      expectFinite(calculateTip(b, r, n))
    }
  })

  it('menolak angka tidak sah', () => {
    expect(() => calculateTip(0, 10, 1)).toThrow(RangeError)
    expect(() => calculateTip(-1, 10, 1)).toThrow(RangeError)
    expect(() => calculateTip(Number.NaN, 10, 1)).toThrow(RangeError)
    expect(() => calculateTip(Number.POSITIVE_INFINITY, 10, 1)).toThrow(RangeError)
    expect(() => calculateTip(100, -1, 1)).toThrow(RangeError)
    expect(() => calculateTip(100, 101, 1)).toThrow(RangeError)
    expect(() => calculateTip(100, 10, 0)).toThrow(RangeError)
    expect(() => calculateTip(100, 10, 2.5)).toThrow(RangeError)
    expect(() => calculateTip(100, 10, 1001)).toThrow(RangeError)
    expect(() => calculateTip(100, 10, Number.NaN)).toThrow(RangeError)
  })
})

describe('validateTipInput', () => {
  it('input sah', () => {
    expect(validateTipInput({ bill: '200.000', rate: '10', people: '2' })).toEqual({ ok: true, bill: 200_000, rate: 10, people: 2 })
    expect(validateTipInput({ bill: 'Rp85.000', rate: '7,5', people: '1' })).toEqual({ ok: true, bill: 85_000, rate: 7.5, people: 1 })
    expect(validateTipInput({ bill: '1', rate: '0', people: '1000' }).ok).toBe(true)
  })

  it('kosong, null, dan undefined', () => {
    for (const v of ['', '  ', null, undefined]) {
      const r = validateTipInput({ bill: v, rate: v, people: v })
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.bill).toMatch(/Masukkan/)
        expect(r.errors.rate).toMatch(/Masukkan/)
        expect(r.errors.people).toMatch(/Masukkan/)
      }
    }
    expect(validateTipInput({}).ok).toBe(false)
  })

  it('bukan angka', () => {
    const r = validateTipInput({ bill: 'dua ratus', rate: 'x', people: 'dua' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.bill).toMatch(/hanya boleh berisi angka/)
      expect(r.errors.rate).toMatch(/hanya boleh berisi angka/)
      expect(r.errors.people).toMatch(/hanya boleh berisi angka/)
    }
  })

  it('jumlah orang desimal ditolak dengan pesan jelas', () => {
    for (const people of ['2,5', '2.5', '1,0']) {
      const r = validateTipInput({ bill: '100.000', rate: '10', people })
      expect(r.ok).toBe(false)
      if (!r.ok) expect(r.errors.people).toMatch(/bilangan bulat/)
    }
  })

  it('nol, negatif, dan melebihi batas', () => {
    const zero = validateTipInput({ bill: '0', rate: '10', people: '0' })
    expect(!zero.ok && zero.errors.bill).toMatch(/lebih dari Rp0/)
    expect(!zero.ok && zero.errors.people).toMatch(/minimal 1/)
    const neg = validateTipInput({ bill: '-100', rate: '-5', people: '-2' })
    expect(!neg.ok && neg.errors.bill).toMatch(/negatif/)
    expect(!neg.ok && neg.errors.rate).toMatch(/negatif/)
    expect(!neg.ok && neg.errors.people).toMatch(/negatif/)
    const big = validateTipInput({ bill: '1.000.000.000.001', rate: '101', people: '1001' })
    expect(!big.ok && big.errors.bill).toMatch(/Maksimal Rp1 triliun/)
    expect(!big.ok && big.errors.rate).toMatch(/maksimal 100%/)
    expect(!big.ok && big.errors.people).toMatch(/maksimal 1.000/)
  })

  it('input sah selalu menghasilkan angka terhingga', () => {
    for (const [bill, rate, people] of [
      ['1', '0', '1'],
      ['1', '100', '1000'],
      ['1.000.000.000.000', '100', '1'],
      ['3', '33,33', '7'],
    ]) {
      const v = validateTipInput({ bill, rate, people })
      expect(v.ok).toBe(true)
      if (v.ok) expectFinite(calculateTip(v.bill, v.rate, v.people))
    }
  })
})
