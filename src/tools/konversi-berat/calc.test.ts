import { describe, expect, it } from 'vitest'
import { WEIGHT_UNITS, convertWeight, validateWeight } from './calc'
import { formatUnitNumber } from '@/lib/units'

const IDS = WEIGHT_UNITS.map((u) => u.id)

describe('convertWeight: contoh halaman dan faktor', () => {
  it('2,5 kg → 2.500 g', () => expect(convertWeight(2.5, 'kg', 'g')).toBe(2500))
  it('5 ons Indonesia → 500 g', () => expect(convertWeight(5, 'ons', 'g')).toBe(500))
  it('12 kuintal → 1,2 ton', () => expect(convertWeight(12, 'kw', 't')).toBe(1.2))
  it('ons Indonesia ≠ ounce internasional', () => {
    expect(convertWeight(1, 'ons', 'g')).toBe(100)
    expect(convertWeight(1, 'oz', 'g')).toBe(28.349523125)
    expect(convertWeight(1, 'kg', 'ons')).toBe(10)
  })
  it('faktor resmi', () => {
    expect(convertWeight(1, 'lb', 'kg')).toBe(0.45359237)
    expect(convertWeight(1, 'lb', 'oz')).toBe(16)
    expect(convertWeight(1, 't', 'kw')).toBe(10)
    expect(convertWeight(1, 'g', 'mg')).toBe(1000)
    expect(convertWeight(1, 'kg', 'mg')).toBe(1_000_000)
  })
})

describe('convertWeight: bolak-balik, satuan sama, nol', () => {
  const samples = [0, 1, 2.5, 0.001, 123.456, 1_000_000, 1e12]
  it('A → B → A kembali ke nilai awal (semua pasangan satuan)', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of samples) {
          const mid = convertWeight(v, a, b)
          // Hasil antara di atas 1 triliun tidak bisa dimasukkan lagi sebagai input (batas validasi).
          if (mid > 1e12) continue
          const back = convertWeight(mid, b, a)
          expect(back, `${v} ${a}→${b}→${a}`).toBeCloseTo(v, Math.max(0, 9 - Math.ceil(Math.log10(v + 1))))
        }
  })

  it('satuan asal = tujuan menghasilkan nilai yang persis sama', () => {
    for (const id of IDS) for (const v of [0, 0.1 + 0.2, 2.5, 1e12]) expect(convertWeight(v, id, id)).toBe(v)
  })

  it('nol tetap nol di semua satuan (bukan -0)', () => {
    for (const a of IDS)
      for (const b of IDS) {
        const r = convertWeight(0, a, b)
        expect(r).toBe(0)
        expect(Object.is(r, -0)).toBe(false)
      }
  })

  it('tidak pernah menghasilkan NaN atau Infinity, termasuk nilai maksimum', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of [0, 1e-9, 1, 1e12]) {
          const r = convertWeight(v, a, b)
          expect(Number.isFinite(r), `${v} ${a}→${b}`).toBe(true)
          expect(formatUnitNumber(r)).not.toMatch(/NaN|∞|Infinity/)
        }
  })

  it('menolak angka di luar batas dan satuan tidak dikenal', () => {
    expect(() => convertWeight(-1, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertWeight(Number.NaN, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertWeight(Number.POSITIVE_INFINITY, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertWeight(1e12 + 1, IDS[0], IDS[1])).toThrow(RangeError)
    // @ts-expect-error satuan tidak dikenal
    expect(() => convertWeight(1, 'xx', IDS[1])).toThrow(RangeError)
  })
})

describe('validateWeight', () => {
  const from = IDS[0]
  it('angka sah, koma dan titik desimal, titik ribuan', () => {
    expect(validateWeight('2,5', from)).toEqual({ ok: true, value: 2.5 })
    expect(validateWeight('2.5', from)).toEqual({ ok: true, value: 2.5 })
    expect(validateWeight('1.000', from)).toEqual({ ok: true, value: 1000 })
    expect(validateWeight('0', from)).toEqual({ ok: true, value: 0 })
    expect(validateWeight('1.000.000.000.000', from)).toEqual({ ok: true, value: 1e12 })
  })

  it('kosong, null, undefined', () => {
    for (const raw of ['', '   ', null, undefined]) {
      expect(validateWeight(raw, from)).toEqual({ ok: false, error: 'Masukkan nilai berat yang ingin dikonversi.' })
    }
  })

  it('bukan angka', () => {
    for (const raw of ['abc', '1,2,3', '5x', '-', 'NaN', 'Infinity', '1e3']) {
      const r = validateWeight(raw, from)
      expect(r.ok, raw).toBe(false)
      if (!r.ok) expect(r.error).toMatch(/hanya boleh berisi angka/)
    }
  })

  it('negatif ditolak', () => {
    for (const raw of ['-1', '-0,5', '-1.000']) {
      expect(validateWeight(raw, from)).toEqual({ ok: false, error: 'Nilai berat tidak boleh negatif.' })
    }
  })

  it('melebihi 1 triliun ditolak', () => {
    const r = validateWeight('1.000.000.000.001', from)
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toMatch(/Maksimal 1 triliun/)
    expect(validateWeight('99999999999999999999', from).ok).toBe(false)
  })
})
