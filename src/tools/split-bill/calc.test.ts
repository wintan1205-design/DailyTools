import { describe, expect, it } from 'vitest'
import { calculateSplitBill, roundUpToThousand, validateSplitBillInput, type SplitBillResult } from './calc'

function expectFinite(r: SplitBillResult) {
  for (const v of Object.values(r)) {
    expect(Number.isFinite(v)).toBe(true)
    expect(Object.is(v, -0)).toBe(false)
  }
}

describe('calculateSplitBill', () => {
  it('contoh di halaman: Rp200.000, pajak 10%, service 5%, 4 orang', () => {
    const r = calculateSplitBill(200_000, 10, 5, 4)
    expect(r.tax).toBe(20_000)
    expect(r.service).toBe(10_000)
    expect(r.total).toBe(230_000)
    expect(r.perPerson).toBe(57_500)
    expect(r.perPersonRounded).toBe(58_000)
    expect(r.roundedCollected).toBe(232_000)
    expect(r.roundingSurplus).toBe(2_000)
  })

  it('pajak & service 0%: total = subtotal', () => {
    const r = calculateSplitBill(100_000, 0, 0, 3)
    expect(r.tax).toBe(0)
    expect(r.service).toBe(0)
    expect(r.total).toBe(100_000)
    expect(r.perPerson).toBe(33_333.33)
    expect(r.perPersonRounded).toBe(34_000)
    expectFinite(r)
  })

  it('hanya pajak atau hanya service', () => {
    expect(calculateSplitBill(150_000, 10, 0, 2)).toMatchObject({ tax: 15_000, service: 0, total: 165_000, perPerson: 82_500 })
    expect(calculateSplitBill(150_000, 0, 5, 2)).toMatchObject({ tax: 0, service: 7_500, total: 157_500, perPerson: 78_750 })
  })

  it('persentase desimal', () => {
    const r = calculateSplitBill(99_999, 5.5, 2.5, 7)
    expect(r.tax).toBe(5_499.95)
    expect(r.service).toBe(2_499.98)
    expect(r.total).toBe(107_998.92)
    expect(r.perPerson).toBe(15_428.42)
    expect(r.perPersonRounded).toBe(16_000)
  })

  it('patungan sudah kelipatan Rp1.000 tidak dibulatkan lagi', () => {
    const r = calculateSplitBill(240_000, 0, 0, 4)
    expect(r.perPerson).toBe(60_000)
    expect(r.perPersonRounded).toBe(60_000)
    expect(r.roundingSurplus).toBe(0)
  })

  it('nilai ekstrem tetap angka terhingga', () => {
    for (const [s, t, sv, n] of [
      [1, 0, 0, 2],
      [1, 100, 100, 1000],
      [1_000_000_000_000, 100, 100, 2],
      [1_000_000_000_000, 0, 0, 1000],
      [7, 33.33, 66.67, 3],
    ]) {
      expectFinite(calculateSplitBill(s, t, sv, n))
    }
  })

  it('menolak angka tidak sah', () => {
    expect(() => calculateSplitBill(0, 10, 5, 4)).toThrow(RangeError)
    expect(() => calculateSplitBill(-1, 10, 5, 4)).toThrow(RangeError)
    expect(() => calculateSplitBill(Number.NaN, 10, 5, 4)).toThrow(RangeError)
    expect(() => calculateSplitBill(Number.POSITIVE_INFINITY, 10, 5, 4)).toThrow(RangeError)
    expect(() => calculateSplitBill(100, -1, 5, 4)).toThrow(RangeError)
    expect(() => calculateSplitBill(100, 10, 101, 4)).toThrow(RangeError)
    expect(() => calculateSplitBill(100, 10, 5, 1)).toThrow(RangeError)
    expect(() => calculateSplitBill(100, 10, 5, 2.5)).toThrow(RangeError)
    expect(() => calculateSplitBill(100, 10, 5, 1001)).toThrow(RangeError)
  })
})

describe('roundUpToThousand', () => {
  it.each([
    [57_500, 58_000],
    [57_000, 57_000],
    [57_000.01, 58_000],
    [1, 1_000],
    [999.99, 1_000],
    [1_000, 1_000],
    [33_333.333333, 34_000],
    // Galat biner kecil tidak boleh membuat pembulatan naik Rp1.000.
    [57_000.0000000001, 57_000],
  ])('%s → %s', (v, expected) => {
    expect(roundUpToThousand(v)).toBe(expected)
  })
})

describe('validateSplitBillInput', () => {
  const ok = { subtotal: '200.000', tax: '10', service: '5', people: '4' }

  it('menerima input sah; pajak & service boleh kosong (0%)', () => {
    expect(validateSplitBillInput(ok)).toEqual({ ok: true, subtotal: 200_000, tax: 10, service: 5, people: 4 })
    expect(validateSplitBillInput({ ...ok, tax: '', service: '' })).toMatchObject({ ok: true, tax: 0, service: 0 })
    expect(validateSplitBillInput({ ...ok, tax: null, service: undefined })).toMatchObject({ ok: true, tax: 0, service: 0 })
    expect(validateSplitBillInput({ ...ok, tax: '0', service: '0' })).toMatchObject({ ok: true, tax: 0, service: 0 })
    expect(validateSplitBillInput({ ...ok, tax: '100', service: '100' })).toMatchObject({ ok: true })
    expect(validateSplitBillInput({ ...ok, tax: '5,5' })).toMatchObject({ ok: true, tax: 5.5 })
    expect(validateSplitBillInput({ ...ok, people: '2' })).toMatchObject({ ok: true, people: 2 })
    expect(validateSplitBillInput({ ...ok, people: '1000' })).toMatchObject({ ok: true, people: 1000 })
  })

  it('kosong, null, undefined pada kolom wajib', () => {
    for (const v of ['', null, undefined]) {
      const r = validateSplitBillInput({ subtotal: v, tax: v, service: v, people: v })
      expect(r.ok).toBe(false)
      if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['people', 'subtotal'])
    }
  })

  it('bukan angka', () => {
    const r = validateSplitBillInput({ subtotal: 'abc', tax: 'x', service: 'y', people: 'empat' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(Object.keys(r.errors).sort()).toEqual(['people', 'service', 'subtotal', 'tax'])
      for (const m of Object.values(r.errors)) expect(m).toMatch(/angka/)
    }
  })

  it.each([
    ['subtotal', '0', /lebih dari Rp0/],
    ['subtotal', '-200.000', /negatif/],
    ['subtotal', '1.000.000.000.001', /Maksimal Rp1 triliun/],
    ['tax', '-1', /negatif/],
    ['tax', '100,5', /maksimal 100%/],
    ['service', '-5', /negatif/],
    ['service', '101', /maksimal 100%/],
    ['people', '1', /minimal 2/],
    ['people', '0', /minimal 2/],
    ['people', '-3', /negatif/],
    ['people', '1001', /maksimal 1000/],
    ['people', '2,5', /bilangan bulat/],
    ['people', '3.5', /bilangan bulat/],
  ] as const)('%s = %s ditolak', (field, value, message) => {
    const r = validateSplitBillInput({ ...ok, [field]: value })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors[field]).toMatch(message)
  })
})
