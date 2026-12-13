import { describe, expect, it } from 'vitest'
import { SPEED_UNITS, convertSpeed, validateSpeed } from './calc'
import { formatUnitNumber } from '@/lib/units'

const IDS = SPEED_UNITS.map((u) => u.id)

describe('convertSpeed: contoh halaman dan faktor', () => {
  it('72 km/jam → 20 m/s', () => expect(convertSpeed(72, 'kmh', 'ms')).toBe(20))
  it('10 knot → 18,52 km/jam', () => expect(convertSpeed(10, 'kn', 'kmh')).toBe(18.52))
  it('60 mph → 96,56064 km/jam', () => expect(convertSpeed(60, 'mph', 'kmh')).toBe(96.56064))
  it('faktor resmi', () => {
    expect(convertSpeed(1, 'ms', 'kmh')).toBe(3.6)
    expect(convertSpeed(1, 'kn', 'kmh')).toBe(1.852)
    expect(convertSpeed(1, 'mph', 'ms')).toBe(0.44704)
    expect(convertSpeed(1, 'fts', 'ms')).toBe(0.3048)
    expect(convertSpeed(1, 'mph', 'kmh')).toBe(1.609344)
    expect(convertSpeed(36, 'kmh', 'ms')).toBe(10)
  })
})

describe('convertSpeed: bolak-balik, satuan sama, nol', () => {
  const samples = [0, 1, 2.5, 0.001, 123.456, 1_000_000, 1e12]
  it('A → B → A kembali ke nilai awal (semua pasangan satuan)', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of samples) {
          const mid = convertSpeed(v, a, b)
          // Hasil antara di atas 1 triliun tidak bisa dimasukkan lagi sebagai input (batas validasi).
          if (mid > 1e12) continue
          const back = convertSpeed(mid, b, a)
          expect(back, `${v} ${a}→${b}→${a}`).toBeCloseTo(v, Math.max(0, 9 - Math.ceil(Math.log10(v + 1))))
        }
  })

  it('satuan asal = tujuan menghasilkan nilai yang persis sama', () => {
    for (const id of IDS) for (const v of [0, 0.1 + 0.2, 2.5, 1e12]) expect(convertSpeed(v, id, id)).toBe(v)
  })

  it('nol tetap nol di semua satuan (bukan -0)', () => {
    for (const a of IDS)
      for (const b of IDS) {
        const r = convertSpeed(0, a, b)
        expect(r).toBe(0)
        expect(Object.is(r, -0)).toBe(false)
      }
  })

  it('tidak pernah menghasilkan NaN atau Infinity, termasuk nilai maksimum', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of [0, 1e-9, 1, 1e12]) {
          const r = convertSpeed(v, a, b)
          expect(Number.isFinite(r), `${v} ${a}→${b}`).toBe(true)
          expect(formatUnitNumber(r)).not.toMatch(/NaN|∞|Infinity/)
        }
  })

  it('menolak angka di luar batas dan satuan tidak dikenal', () => {
    expect(() => convertSpeed(-1, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertSpeed(Number.NaN, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertSpeed(Number.POSITIVE_INFINITY, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertSpeed(1e12 + 1, IDS[0], IDS[1])).toThrow(RangeError)
    // @ts-expect-error satuan tidak dikenal
    expect(() => convertSpeed(1, 'xx', IDS[1])).toThrow(RangeError)
  })
})

describe('validateSpeed', () => {
  const from = IDS[0]
  it('angka sah, koma dan titik desimal, titik ribuan', () => {
    expect(validateSpeed('2,5', from)).toEqual({ ok: true, value: 2.5 })
    expect(validateSpeed('2.5', from)).toEqual({ ok: true, value: 2.5 })
    expect(validateSpeed('1.000', from)).toEqual({ ok: true, value: 1000 })
    expect(validateSpeed('0', from)).toEqual({ ok: true, value: 0 })
    expect(validateSpeed('1.000.000.000.000', from)).toEqual({ ok: true, value: 1e12 })
  })

  it('kosong, null, undefined', () => {
    for (const raw of ['', '   ', null, undefined]) {
      expect(validateSpeed(raw, from)).toEqual({ ok: false, error: 'Masukkan nilai kecepatan yang ingin dikonversi.' })
    }
  })

  it('bukan angka', () => {
    for (const raw of ['abc', '1,2,3', '5x', '-', 'NaN', 'Infinity', '1e3']) {
      const r = validateSpeed(raw, from)
      expect(r.ok, raw).toBe(false)
      if (!r.ok) expect(r.error).toMatch(/hanya boleh berisi angka/)
    }
  })

  it('negatif ditolak', () => {
    for (const raw of ['-1', '-0,5', '-1.000']) {
      expect(validateSpeed(raw, from)).toEqual({ ok: false, error: 'Nilai kecepatan tidak boleh negatif.' })
    }
  })

  it('melebihi 1 triliun ditolak', () => {
    const r = validateSpeed('1.000.000.000.001', from)
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toMatch(/Maksimal 1 triliun/)
    expect(validateSpeed('99999999999999999999', from).ok).toBe(false)
  })
})
