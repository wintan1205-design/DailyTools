import { describe, expect, it } from 'vitest'
import { checkDecimal, checkInteger, decimalPlaces } from './fieldCheck'

const gpa = { label: 'IPS', min: 0, max: 4, maxDecimals: 2, example: '3,75' }
const sks = { label: 'SKS', min: 1, max: 40, unit: 'SKS' }

describe('fieldCheck', () => {
  it('decimalPlaces', () => {
    expect(decimalPlaces('3,75')).toBe(2)
    expect(decimalPlaces('3.755')).toBe(3)
    expect(decimalPlaces('4')).toBe(0)
    expect(decimalPlaces('12,5%')).toBe(1)
  })

  it('checkDecimal: angka sah dengan koma atau titik', () => {
    expect(checkDecimal('3,75', gpa)).toEqual({ value: 3.75 })
    expect(checkDecimal('3.5', gpa)).toEqual({ value: 3.5 })
    expect(checkDecimal(' 4 ', gpa)).toEqual({ value: 4 })
    expect(checkDecimal('0', gpa)).toEqual({ value: 0 })
  })

  it('checkDecimal: kosong, null, undefined, bukan angka', () => {
    for (const raw of ['', '   ', null, undefined]) expect(checkDecimal(raw, gpa).error).toMatch(/Masukkan/)
    for (const raw of ['abc', '3,7,5', '1e3', 'NaN', 'Infinity']) expect(checkDecimal(raw, gpa).error).toMatch(/hanya boleh berisi angka/)
  })

  it('checkDecimal: batas, negatif, dan jumlah desimal', () => {
    expect(checkDecimal('4,01', gpa).error).toMatch(/maksimal 4/)
    expect(checkDecimal('-1', gpa).error).toMatch(/negatif/)
    expect(checkDecimal('3,755', gpa).error).toMatch(/2 angka di belakang koma/)
    expect(checkDecimal('0', { ...gpa, minExclusive: true }).error).toMatch(/lebih dari 0/)
  })

  it('checkInteger: sah, desimal, negatif, batas', () => {
    expect(checkInteger('20', sks)).toEqual({ value: 20 })
    expect(checkInteger('', sks).error).toMatch(/Masukkan/)
    expect(checkInteger(null, sks).error).toMatch(/Masukkan/)
    expect(checkInteger('2,5', sks).error).toMatch(/bilangan bulat/)
    expect(checkInteger('abc', sks).error).toMatch(/angka bulat/)
    expect(checkInteger('-3', sks).error).toMatch(/negatif/)
    expect(checkInteger('0', sks).error).toMatch(/minimal 1/)
    expect(checkInteger('41', sks).error).toMatch(/maksimal 40/)
  })
})
