import { describe, expect, it } from 'vitest'
import { AREA_UNITS, convertArea, validateArea } from './calc'
import { formatUnitNumber } from '@/lib/units'

const IDS = AREA_UNITS.map((u) => u.id)

describe('convertArea: contoh halaman dan faktor', () => {
  it('2 ha → 20.000 m²', () => expect(convertArea(2, 'ha', 'm2')).toBe(20000))
  it('500 m² → 5 are', () => expect(convertArea(500, 'm2', 'a')).toBe(5))
  it('1.500 ft² → 139,35456 m²', () => expect(convertArea(1500, 'ft2', 'm2')).toBe(139.35456))
  it('hubungan satuan lahan: 1 ha = 100 are = 10.000 m², 1 km² = 100 ha', () => {
    expect(convertArea(1, 'ha', 'a')).toBe(100)
    expect(convertArea(1, 'ha', 'm2')).toBe(10000)
    expect(convertArea(1, 'km2', 'ha')).toBe(100)
    expect(convertArea(1, 'm2', 'cm2')).toBe(10000)
  })
  it('faktor imperial resmi', () => {
    expect(convertArea(1, 'mi2', 'm2')).toBe(2_589_988.110336)
    expect(convertArea(1, 'ac', 'm2')).toBe(4046.8564224)
    expect(convertArea(1, 'mi2', 'ac')).toBe(640)
    expect(convertArea(1, 'ac', 'ft2')).toBe(43560)
  })
})

describe('convertArea: bolak-balik, satuan sama, nol', () => {
  const samples = [0, 1, 2.5, 0.001, 123.456, 1_000_000, 1e12]
  it('A → B → A kembali ke nilai awal (semua pasangan satuan)', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of samples) {
          const mid = convertArea(v, a, b)
          // Hasil antara di atas 1 triliun tidak bisa dimasukkan lagi sebagai input (batas validasi).
          if (mid > 1e12) continue
          const back = convertArea(mid, b, a)
          expect(back, `${v} ${a}→${b}→${a}`).toBeCloseTo(v, Math.max(0, 9 - Math.ceil(Math.log10(v + 1))))
        }
  })

  it('satuan asal = tujuan menghasilkan nilai yang persis sama', () => {
    for (const id of IDS) for (const v of [0, 0.1 + 0.2, 2.5, 1e12]) expect(convertArea(v, id, id)).toBe(v)
  })

  it('nol tetap nol di semua satuan (bukan -0)', () => {
    for (const a of IDS)
      for (const b of IDS) {
        const r = convertArea(0, a, b)
        expect(r).toBe(0)
        expect(Object.is(r, -0)).toBe(false)
      }
  })

  it('tidak pernah menghasilkan NaN atau Infinity, termasuk nilai maksimum', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of [0, 1e-9, 1, 1e12]) {
          const r = convertArea(v, a, b)
          expect(Number.isFinite(r), `${v} ${a}→${b}`).toBe(true)
          expect(formatUnitNumber(r)).not.toMatch(/NaN|∞|Infinity/)
        }
  })

  it('menolak angka di luar batas dan satuan tidak dikenal', () => {
    expect(() => convertArea(-1, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertArea(Number.NaN, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertArea(Number.POSITIVE_INFINITY, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertArea(1e12 + 1, IDS[0], IDS[1])).toThrow(RangeError)
    // @ts-expect-error satuan tidak dikenal
    expect(() => convertArea(1, 'xx', IDS[1])).toThrow(RangeError)
  })
})

describe('validateArea', () => {
  const from = IDS[0]
  it('angka sah, koma dan titik desimal, titik ribuan', () => {
    expect(validateArea('2,5', from)).toEqual({ ok: true, value: 2.5 })
    expect(validateArea('2.5', from)).toEqual({ ok: true, value: 2.5 })
    expect(validateArea('1.000', from)).toEqual({ ok: true, value: 1000 })
    expect(validateArea('0', from)).toEqual({ ok: true, value: 0 })
    expect(validateArea('1.000.000.000.000', from)).toEqual({ ok: true, value: 1e12 })
  })

  it('kosong, null, undefined', () => {
    for (const raw of ['', '   ', null, undefined]) {
      expect(validateArea(raw, from)).toEqual({ ok: false, error: 'Masukkan nilai luas yang ingin dikonversi.' })
    }
  })

  it('bukan angka', () => {
    for (const raw of ['abc', '1,2,3', '5x', '-', 'NaN', 'Infinity', '1e3']) {
      const r = validateArea(raw, from)
      expect(r.ok, raw).toBe(false)
      if (!r.ok) expect(r.error).toMatch(/hanya boleh berisi angka/)
    }
  })

  it('negatif ditolak', () => {
    for (const raw of ['-1', '-0,5', '-1.000']) {
      expect(validateArea(raw, from)).toEqual({ ok: false, error: 'Nilai luas tidak boleh negatif.' })
    }
  })

  it('melebihi 1 triliun ditolak', () => {
    const r = validateArea('1.000.000.000.001', from)
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toMatch(/Maksimal 1 triliun/)
    expect(validateArea('99999999999999999999', from).ok).toBe(false)
  })
})
