import { describe, expect, it } from 'vitest'
import { formatUnitNumber } from '@/lib/units'
import { ABSOLUTE_ZERO, convertTemperature, TEMPERATURE_UNITS, validateTemperature, type TemperatureUnitId } from './calc'

const IDS = TEMPERATURE_UNITS.map((u) => u.id)

describe('convertTemperature: contoh halaman', () => {
  it('100 °C → 212 °F | 373,15 K | 80 °R', () => {
    expect(convertTemperature(100, 'c', 'f')).toBe(212)
    expect(convertTemperature(100, 'c', 'k')).toBe(373.15)
    expect(convertTemperature(100, 'c', 'r')).toBe(80)
  })

  it('0 °C → 32 °F | 273,15 K | 0 °R', () => {
    expect(convertTemperature(0, 'c', 'f')).toBe(32)
    expect(convertTemperature(0, 'c', 'k')).toBe(273.15)
    expect(convertTemperature(0, 'c', 'r')).toBe(0)
  })

  it('98,6 °F → 37 °C dan suhu tubuh di skala lain', () => {
    expect(convertTemperature(98.6, 'f', 'c')).toBe(37)
    expect(convertTemperature(37, 'c', 'k')).toBe(310.15)
    expect(convertTemperature(37, 'c', 'r')).toBe(29.6)
  })

  it('rumus ke Celsius', () => {
    expect(convertTemperature(212, 'f', 'c')).toBe(100)
    expect(convertTemperature(373.15, 'k', 'c')).toBe(100)
    expect(convertTemperature(80, 'r', 'c')).toBe(100)
    expect(convertTemperature(32, 'f', 'k')).toBe(273.15)
    expect(convertTemperature(80, 'r', 'f')).toBe(212)
  })
})

describe('convertTemperature: negatif dan nol mutlak', () => {
  it('-40 °C = -40 °F (dan sebaliknya)', () => {
    expect(convertTemperature(-40, 'c', 'f')).toBe(-40)
    expect(convertTemperature(-40, 'f', 'c')).toBe(-40)
  })

  it('-10 °C ke skala lain', () => {
    expect(convertTemperature(-10, 'c', 'f')).toBe(14)
    expect(convertTemperature(-10, 'c', 'k')).toBe(263.15)
    expect(convertTemperature(-10, 'c', 'r')).toBe(-8)
  })

  it('nol mutlak setara di keempat skala', () => {
    for (const a of IDS) for (const b of IDS) expect(convertTemperature(ABSOLUTE_ZERO[a], a, b), `${a}→${b}`).toBe(ABSOLUTE_ZERO[b])
  })

  it('hasil tidak pernah di bawah nol mutlak (termasuk tepat di batas)', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of [ABSOLUTE_ZERO[a], ABSOLUTE_ZERO[a] + 0.001, ABSOLUTE_ZERO[a] + 0.01]) {
          expect(convertTemperature(v, a, b)).toBeGreaterThanOrEqual(ABSOLUTE_ZERO[b])
        }
  })

  it('menolak di bawah nol mutlak, di atas 1 miliar, NaN, Infinity, satuan tidak dikenal', () => {
    expect(() => convertTemperature(-300, 'c', 'f')).toThrow(RangeError)
    expect(() => convertTemperature(-1, 'k', 'c')).toThrow(RangeError)
    expect(() => convertTemperature(-460, 'f', 'c')).toThrow(RangeError)
    expect(() => convertTemperature(-219, 'r', 'c')).toThrow(RangeError)
    expect(() => convertTemperature(1e9 + 1, 'c', 'f')).toThrow(RangeError)
    expect(() => convertTemperature(Number.NaN, 'c', 'f')).toThrow(RangeError)
    expect(() => convertTemperature(Number.POSITIVE_INFINITY, 'c', 'f')).toThrow(RangeError)
    expect(() => convertTemperature(Number.NEGATIVE_INFINITY, 'c', 'f')).toThrow(RangeError)
    expect(() => convertTemperature(1, 'x' as TemperatureUnitId, 'c')).toThrow(RangeError)
  })
})

describe('convertTemperature: bolak-balik, satuan sama, nol', () => {
  it('A → B → A kembali ke nilai awal', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of [ABSOLUTE_ZERO[a], -40, -10, 0, 0.5, 25, 36.6, 100, 1234.5678, 1e6, 1e9]) {
          if (v < ABSOLUTE_ZERO[a]) continue
          const mid = convertTemperature(v, a, b)
          if (mid > 1e9) continue
          expect(convertTemperature(mid, b, a), `${v} ${a}→${b}→${a}`).toBeCloseTo(v, v >= 1e6 ? 2 : 9)
        }
  })

  it('satuan asal = tujuan menghasilkan nilai yang persis sama', () => {
    for (const id of IDS) for (const v of [0, -40, 0.1 + 0.2, 1e9]) if (v >= ABSOLUTE_ZERO[id]) expect(convertTemperature(v, id, id)).toBe(v)
  })

  it('nilai nol di semua skala', () => {
    expect(convertTemperature(0, 'c', 'c')).toBe(0)
    expect(convertTemperature(0, 'f', 'c')).toBeCloseTo(-17.7777777778, 9)
    expect(convertTemperature(0, 'k', 'c')).toBe(-273.15)
    expect(convertTemperature(0, 'r', 'c')).toBe(0)
    expect(Object.is(convertTemperature(0, 'r', 'c'), -0)).toBe(false)
    expect(Object.is(convertTemperature(-0, 'c', 'c'), -0)).toBe(false)
  })

  it('tidak pernah NaN atau Infinity', () => {
    for (const a of IDS)
      for (const b of IDS)
        for (const v of [ABSOLUTE_ZERO[a], 0, 1e9]) {
          if (v < ABSOLUTE_ZERO[a]) continue
          const r = convertTemperature(v, a, b)
          expect(Number.isFinite(r)).toBe(true)
          expect(formatUnitNumber(r)).not.toMatch(/NaN|∞|Infinity/)
        }
  })

  it('tampilan tanpa galat floating-point', () => {
    expect(formatUnitNumber(convertTemperature(0, 'f', 'c'))).toBe('-17,77777778')
    expect(formatUnitNumber(convertTemperature(36.6, 'c', 'f'))).toBe('97,88')
    expect(formatUnitNumber(convertTemperature(-459.67, 'f', 'k'))).toBe('0')
  })
})

describe('validateTemperature', () => {
  it('angka sah termasuk negatif dan desimal', () => {
    expect(validateTemperature('100', 'c')).toEqual({ ok: true, value: 100 })
    expect(validateTemperature('-10', 'c')).toEqual({ ok: true, value: -10 })
    expect(validateTemperature('36,5', 'c')).toEqual({ ok: true, value: 36.5 })
    expect(validateTemperature('36.5', 'c')).toEqual({ ok: true, value: 36.5 })
    expect(validateTemperature('-273,15', 'c')).toEqual({ ok: true, value: -273.15 })
    expect(validateTemperature('-459,67', 'f')).toEqual({ ok: true, value: -459.67 })
    expect(validateTemperature('0', 'k')).toEqual({ ok: true, value: 0 })
    expect(validateTemperature('-218,52', 'r')).toEqual({ ok: true, value: -218.52 })
    expect(validateTemperature('1.000.000.000', 'c')).toEqual({ ok: true, value: 1e9 })
  })

  it('di bawah nol mutlak ditolak dengan pesan jelas', () => {
    const cases: [string, TemperatureUnitId, string][] = [
      ['-300', 'c', '-273,15 °C'],
      ['-273,16', 'c', '-273,15 °C'],
      ['-1', 'k', '0 K'],
      ['-0,001', 'k', '0 K'],
      ['-500', 'f', '-459,67 °F'],
      ['-218,53', 'r', '-218,52 °R'],
    ]
    for (const [raw, unit, min] of cases) {
      expect(validateTemperature(raw, unit), `${raw} ${unit}`).toEqual({
        ok: false,
        error: `Suhu ini berada di bawah nol mutlak. Suhu terendah yang mungkin adalah ${min}.`,
      })
    }
  })

  it('kosong, null, undefined', () => {
    for (const raw of ['', '  ', null, undefined]) {
      expect(validateTemperature(raw, 'c')).toEqual({ ok: false, error: 'Masukkan nilai suhu yang ingin dikonversi.' })
    }
  })

  it('bukan angka', () => {
    for (const raw of ['abc', '1,2,3', '37°', '-', 'NaN', 'Infinity', '1e3']) {
      const r = validateTemperature(raw, 'c')
      expect(r.ok, raw).toBe(false)
      if (!r.ok) expect(r.error).toMatch(/hanya boleh berisi angka/)
    }
  })

  it('melebihi batas atas 1 miliar', () => {
    expect(validateTemperature('1.000.000.001', 'c')).toEqual({ ok: false, error: 'Nilai suhu terlalu besar. Maksimal 1.000.000.000.' })
    expect(validateTemperature('99999999999999999999', 'k').ok).toBe(false)
  })

  it('satuan asal tidak dikenal', () => {
    expect(validateTemperature('10', 'x' as TemperatureUnitId)).toEqual({ ok: false, error: 'Pilih satuan suhu asal.' })
  })
})
