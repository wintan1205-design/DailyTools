import { describe, expect, it } from 'vitest'
import { cleanFloat, convertLinear, formatUnitNumber, formatWithUnit, parseUnitInput, validateNonNegativeUnitValue } from './units'

describe('parseUnitInput', () => {
  it('koma dan titik sebagai desimal', () => {
    expect(parseUnitInput('2,5')).toEqual({ status: 'ok', value: 2.5 })
    expect(parseUnitInput('2.5')).toEqual({ status: 'ok', value: 2.5 })
    expect(parseUnitInput('0.500')).toEqual({ status: 'ok', value: 0.5 })
    expect(parseUnitInput(',5')).toEqual({ status: 'ok', value: 0.5 })
    expect(parseUnitInput('.5')).toEqual({ status: 'ok', value: 0.5 })
    expect(parseUnitInput('5,')).toEqual({ status: 'ok', value: 5 })
    expect(parseUnitInput('1.25')).toEqual({ status: 'ok', value: 1.25 })
  })

  it('titik ribuan gaya Indonesia', () => {
    expect(parseUnitInput('1.000')).toEqual({ status: 'ok', value: 1000 })
    expect(parseUnitInput('1.000.000')).toEqual({ status: 'ok', value: 1_000_000 })
    expect(parseUnitInput('1.250,5')).toEqual({ status: 'ok', value: 1250.5 })
    expect(parseUnitInput(' 12 500 ')).toEqual({ status: 'ok', value: 12500 })
  })

  it('negatif dikenali (untuk suhu / ditolak validasi), -0 menjadi 0', () => {
    expect(parseUnitInput('-10')).toEqual({ status: 'ok', value: -10 })
    expect(parseUnitInput('-36,5')).toEqual({ status: 'ok', value: -36.5 })
    const zero = parseUnitInput('-0')
    expect(zero.status === 'ok' && Object.is(zero.value, 0)).toBe(true)
  })

  it('kosong dan bukan angka', () => {
    expect(parseUnitInput('')).toEqual({ status: 'empty' })
    expect(parseUnitInput('   ')).toEqual({ status: 'empty' })
    for (const bad of ['abc', '1,2,3', '1..2', '-', ',', '.', '1e5', 'Infinity', 'NaN', '5km', '1.2.3', '--5', '1,000.5']) {
      expect(parseUnitInput(bad), bad).toEqual({ status: 'invalid' })
    }
  })
})

describe('cleanFloat dan convertLinear', () => {
  it('membuang galat floating-point', () => {
    expect(cleanFloat(25.400000000000002)).toBe(25.4)
    expect(cleanFloat(0.1 + 0.2)).toBe(0.3)
    expect(Object.is(cleanFloat(-0), 0)).toBe(true)
    expect(cleanFloat(Number.NaN)).toBe(0)
  })

  it('satuan sama mengembalikan nilai persis', () => {
    const u = { id: 'x', name: 'X', symbol: 'x', factor: 0.3048 }
    expect(convertLinear(0.1 + 0.2, u, u)).toBe(0.1 + 0.2)
  })
})

describe('formatUnitNumber', () => {
  it('gaya Indonesia tanpa nol berlebih', () => {
    expect(formatUnitNumber(5000)).toBe('5.000')
    expect(formatUnitNumber(25.4)).toBe('25,4')
    expect(formatUnitNumber(2.5000000000000004)).toBe('2,5')
    expect(formatUnitNumber(0)).toBe('0')
    expect(formatUnitNumber(-40)).toBe('-40')
    expect(formatUnitNumber(1 / 3)).toBe('0,33333333')
  })

  it('pecahan kecil tetap menampilkan angka penting', () => {
    expect(formatUnitNumber(0.000189393939)).toBe('0,000189394')
    expect(formatUnitNumber(1e-9)).toBe('0,000000001')
    expect(formatUnitNumber(1.5e-18)).toBe('1,5 × 10⁻¹⁸')
  })

  it('angka sangat besar', () => {
    expect(formatUnitNumber(1e21)).toBe('1.000.000.000.000.000.000.000')
  })

  it('tidak pernah NaN / Infinity', () => {
    expect(formatUnitNumber(Number.NaN)).toBe('-')
    expect(formatUnitNumber(Number.POSITIVE_INFINITY)).toBe('-')
    expect(formatWithUnit(5000, { id: 'm', name: 'Meter', symbol: 'm' })).toBe('5.000 m')
  })
})

describe('validateNonNegativeUnitValue', () => {
  it('null, undefined, kosong, bukan angka, negatif, terlalu besar', () => {
    expect(validateNonNegativeUnitValue(null, 'panjang', '5').ok).toBe(false)
    expect(validateNonNegativeUnitValue(undefined, 'panjang', '5').ok).toBe(false)
    expect(validateNonNegativeUnitValue('', 'panjang', '5')).toEqual({ ok: false, error: 'Masukkan nilai panjang yang ingin dikonversi.' })
    expect(validateNonNegativeUnitValue('x', 'panjang', '5').ok).toBe(false)
    expect(validateNonNegativeUnitValue('-1', 'panjang', '5')).toEqual({ ok: false, error: 'Nilai panjang tidak boleh negatif.' })
    expect(validateNonNegativeUnitValue('1.000.000.000.001', 'panjang', '5').ok).toBe(false)
    expect(validateNonNegativeUnitValue('1.000.000.000.000', 'panjang', '5')).toEqual({ ok: true, value: 1e12 })
    expect(validateNonNegativeUnitValue('0', 'panjang', '5')).toEqual({ ok: true, value: 0 })
  })
})
