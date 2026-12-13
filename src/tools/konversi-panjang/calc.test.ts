import { describe, expect, it } from 'vitest'
import { LENGTH_UNITS, convertLength, validateLength } from './calc'
import { formatUnitNumber } from '@/lib/units'

const IDS = LENGTH_UNITS.map((u) => u.id)

describe('convertLength: contoh halaman dan faktor', () => {
  it('5 km → 5.000 m', () => expect(convertLength(5, 'km', 'm')).toBe(5000))
  it('10 in → 25,4 cm (tanpa galat 25,400000000000002)', () => expect(convertLength(10, 'in', 'cm')).toBe(25.4))
  it('6 ft → 182,88 cm', () => expect(convertLength(6, 'ft', 'cm')).toBe(182.88))
  it('faktor resmi', () => {
    expect(convertLength(1, 'mi', 'm')).toBe(1609.344)
    expect(convertLength(1, 'yd', 'm')).toBe(0.9144)
    expect(convertLength(1, 'ft', 'in')).toBe(12)
    expect(convertLength(1, 'yd', 'ft')).toBe(3)
    expect(convertLength(1, 'mi', 'yd')).toBe(1760)
    expect(convertLength(1, 'm', 'um')).toBe(1_000_000)
    expect(convertLength(1, 'cm', 'mm')).toBe(10)
    expect(convertLength(1, 'um', 'km')).toBe(1e-9)
    expect(convertLength(1e12, 'km', 'um')).toBe(1e21)
  })
})

describe('convertLength: bolak-balik, satuan sama, nol', () => {
  const samples = [0, 1, 2.5, 0.001, 123.456, 1_000_000, 1e12]
  it('A → B → A kembali ke nilai awal (semua pasangan satuan)', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of samples) {
          const mid = convertLength(v, a, b)
          // Hasil antara di atas 1 triliun tidak bisa dimasukkan lagi sebagai input (batas validasi).
          if (mid > 1e12) continue
          const back = convertLength(mid, b, a)
          expect(back, `${v} ${a}→${b}→${a}`).toBeCloseTo(v, Math.max(0, 9 - Math.ceil(Math.log10(v + 1))))
        }
  })

  it('satuan asal = tujuan menghasilkan nilai yang persis sama', () => {
    for (const id of IDS) for (const v of [0, 0.1 + 0.2, 2.5, 1e12]) expect(convertLength(v, id, id)).toBe(v)
  })

  it('nol tetap nol di semua satuan (bukan -0)', () => {
    for (const a of IDS)
      for (const b of IDS) {
        const r = convertLength(0, a, b)
        expect(r).toBe(0)
        expect(Object.is(r, -0)).toBe(false)
      }
  })

  it('tidak pernah menghasilkan NaN atau Infinity, termasuk nilai maksimum', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of [0, 1e-9, 1, 1e12]) {
          const r = convertLength(v, a, b)
          expect(Number.isFinite(r), `${v} ${a}→${b}`).toBe(true)
          expect(formatUnitNumber(r)).not.toMatch(/NaN|∞|Infinity/)
        }
  })

  it('menolak angka di luar batas dan satuan tidak dikenal', () => {
    expect(() => convertLength(-1, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertLength(Number.NaN, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertLength(Number.POSITIVE_INFINITY, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertLength(1e12 + 1, IDS[0], IDS[1])).toThrow(RangeError)
    // @ts-expect-error satuan tidak dikenal
    expect(() => convertLength(1, 'xx', IDS[1])).toThrow(RangeError)
  })
})

describe('validateLength', () => {
  const from = IDS[0]
  it('angka sah, koma dan titik desimal, titik ribuan', () => {
    expect(validateLength('2,5', from)).toEqual({ ok: true, value: 2.5 })
    expect(validateLength('2.5', from)).toEqual({ ok: true, value: 2.5 })
    expect(validateLength('1.000', from)).toEqual({ ok: true, value: 1000 })
    expect(validateLength('0', from)).toEqual({ ok: true, value: 0 })
    expect(validateLength('1.000.000.000.000', from)).toEqual({ ok: true, value: 1e12 })
  })

  it('kosong, null, undefined', () => {
    for (const raw of ['', '   ', null, undefined]) {
      expect(validateLength(raw, from)).toEqual({ ok: false, error: 'Masukkan nilai panjang yang ingin dikonversi.' })
    }
  })

  it('bukan angka', () => {
    for (const raw of ['abc', '1,2,3', '5x', '-', 'NaN', 'Infinity', '1e3']) {
      const r = validateLength(raw, from)
      expect(r.ok, raw).toBe(false)
      if (!r.ok) expect(r.error).toMatch(/hanya boleh berisi angka/)
    }
  })

  it('negatif ditolak', () => {
    for (const raw of ['-1', '-0,5', '-1.000']) {
      expect(validateLength(raw, from)).toEqual({ ok: false, error: 'Nilai panjang tidak boleh negatif.' })
    }
  })

  it('melebihi 1 triliun ditolak', () => {
    const r = validateLength('1.000.000.000.001', from)
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toMatch(/Maksimal 1 triliun/)
    expect(validateLength('99999999999999999999', from).ok).toBe(false)
  })
})
