import { describe, expect, it } from 'vitest'
import { VOLUME_UNITS, convertVolume, validateVolume } from './calc'
import { formatUnitNumber } from '@/lib/units'

const IDS = VOLUME_UNITS.map((u) => u.id)

describe('convertVolume: contoh halaman dan faktor', () => {
  it('2,5 L → 2.500 mL', () => expect(convertVolume(2.5, 'l', 'ml')).toBe(2500))
  it('1 m³ → 1.000 L', () => expect(convertVolume(1, 'm3', 'l')).toBe(1000))
  it('3 sdm → 45 mL', () => expect(convertVolume(3, 'sdm', 'ml')).toBe(45))
  it('1 mL = 1 cc dan takaran dapur', () => {
    expect(convertVolume(1, 'ml', 'cc')).toBe(1)
    expect(convertVolume(150, 'cc', 'ml')).toBe(150)
    expect(convertVolume(1, 'cup', 'ml')).toBe(250)
    expect(convertVolume(1, 'sdm', 'sdt')).toBe(3)
    expect(convertVolume(1, 'l', 'cup')).toBe(4)
  })
  it('galon AS dan Inggris', () => {
    expect(convertVolume(1, 'galus', 'l')).toBe(3.785411784)
    expect(convertVolume(1, 'galuk', 'l')).toBe(4.54609)
    expect(convertVolume(1, 'm3', 'ml')).toBe(1_000_000)
  })
})

describe('convertVolume: bolak-balik, satuan sama, nol', () => {
  const samples = [0, 1, 2.5, 0.001, 123.456, 1_000_000, 1e12]
  it('A → B → A kembali ke nilai awal (semua pasangan satuan)', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of samples) {
          const mid = convertVolume(v, a, b)
          // Hasil antara di atas 1 triliun tidak bisa dimasukkan lagi sebagai input (batas validasi).
          if (mid > 1e12) continue
          const back = convertVolume(mid, b, a)
          expect(back, `${v} ${a}→${b}→${a}`).toBeCloseTo(v, Math.max(0, 9 - Math.ceil(Math.log10(v + 1))))
        }
  })

  it('satuan asal = tujuan menghasilkan nilai yang persis sama', () => {
    for (const id of IDS) for (const v of [0, 0.1 + 0.2, 2.5, 1e12]) expect(convertVolume(v, id, id)).toBe(v)
  })

  it('nol tetap nol di semua satuan (bukan -0)', () => {
    for (const a of IDS)
      for (const b of IDS) {
        const r = convertVolume(0, a, b)
        expect(r).toBe(0)
        expect(Object.is(r, -0)).toBe(false)
      }
  })

  it('tidak pernah menghasilkan NaN atau Infinity, termasuk nilai maksimum', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of [0, 1e-9, 1, 1e12]) {
          const r = convertVolume(v, a, b)
          expect(Number.isFinite(r), `${v} ${a}→${b}`).toBe(true)
          expect(formatUnitNumber(r)).not.toMatch(/NaN|∞|Infinity/)
        }
  })

  it('menolak angka di luar batas dan satuan tidak dikenal', () => {
    expect(() => convertVolume(-1, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertVolume(Number.NaN, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertVolume(Number.POSITIVE_INFINITY, IDS[0], IDS[1])).toThrow(RangeError)
    expect(() => convertVolume(1e12 + 1, IDS[0], IDS[1])).toThrow(RangeError)
    // @ts-expect-error satuan tidak dikenal
    expect(() => convertVolume(1, 'xx', IDS[1])).toThrow(RangeError)
  })
})

describe('validateVolume', () => {
  const from = IDS[0]
  it('angka sah, koma dan titik desimal, titik ribuan', () => {
    expect(validateVolume('2,5', from)).toEqual({ ok: true, value: 2.5 })
    expect(validateVolume('2.5', from)).toEqual({ ok: true, value: 2.5 })
    expect(validateVolume('1.000', from)).toEqual({ ok: true, value: 1000 })
    expect(validateVolume('0', from)).toEqual({ ok: true, value: 0 })
    expect(validateVolume('1.000.000.000.000', from)).toEqual({ ok: true, value: 1e12 })
  })

  it('kosong, null, undefined', () => {
    for (const raw of ['', '   ', null, undefined]) {
      expect(validateVolume(raw, from)).toEqual({ ok: false, error: 'Masukkan nilai volume yang ingin dikonversi.' })
    }
  })

  it('bukan angka', () => {
    for (const raw of ['abc', '1,2,3', '5x', '-', 'NaN', 'Infinity', '1e3']) {
      const r = validateVolume(raw, from)
      expect(r.ok, raw).toBe(false)
      if (!r.ok) expect(r.error).toMatch(/hanya boleh berisi angka/)
    }
  })

  it('negatif ditolak', () => {
    for (const raw of ['-1', '-0,5', '-1.000']) {
      expect(validateVolume(raw, from)).toEqual({ ok: false, error: 'Nilai volume tidak boleh negatif.' })
    }
  })

  it('melebihi 1 triliun ditolak', () => {
    const r = validateVolume('1.000.000.000.001', from)
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toMatch(/Maksimal 1 triliun/)
    expect(validateVolume('99999999999999999999', from).ok).toBe(false)
  })
})
