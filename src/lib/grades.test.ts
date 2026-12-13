import { describe, expect, it } from 'vitest'
import { CONVERSION_SCALES, findGrade, formatGpa, gpaPredicate, LETTER_WEIGHT_MAP } from './grades'

describe('grades', () => {
  it('bobot huruf standar', () => {
    expect(LETTER_WEIGHT_MAP).toEqual({ A: 4, 'A-': 3.75, 'B+': 3.5, B: 3, 'B-': 2.75, 'C+': 2.5, C: 2, D: 1, E: 0 })
  })

  it('skala tersusun dari batas tertinggi dan berakhir di 0', () => {
    for (const bands of Object.values(CONVERSION_SCALES)) {
      for (let i = 1; i < bands.length; i++) expect(bands[i].min).toBeLessThan(bands[i - 1].min)
      expect(bands[bands.length - 1].min).toBe(0)
      // Batas atas tabel = batas bawah grade di atasnya − 0,01.
      for (let i = 1; i < bands.length; i++) expect(bands[i].maxLabel).toBeCloseTo(bands[i - 1].min - 0.01, 10)
    }
  })

  it('findGrade membulatkan ke 2 desimal sebelum mencocokkan', () => {
    expect(findGrade(84.99, 'plus-minus').letter).toBe('A-')
    expect(findGrade(84.995, 'plus-minus').letter).toBe('A')
    expect(findGrade(84.994, 'plus-minus').letter).toBe('A-')
  })

  it('findGrade menolak nilai di luar 0–100 dan NaN', () => {
    expect(() => findGrade(-0.01, 'umum')).toThrow(RangeError)
    expect(() => findGrade(100.01, 'umum')).toThrow(RangeError)
    expect(() => findGrade(Number.NaN, 'umum')).toThrow(RangeError)
  })

  it('predikat IPK di setiap batas', () => {
    expect(gpaPredicate(4)).toBe('Dengan Pujian (Cum Laude)')
    expect(gpaPredicate(3.51)).toBe('Dengan Pujian (Cum Laude)')
    expect(gpaPredicate(3.5)).toBe('Sangat Memuaskan')
    expect(gpaPredicate(3.01)).toBe('Sangat Memuaskan')
    expect(gpaPredicate(3)).toBe('Memuaskan')
    expect(gpaPredicate(2.76)).toBe('Memuaskan')
    expect(gpaPredicate(2.75)).toBe('Cukup')
    expect(gpaPredicate(2)).toBe('Cukup')
    expect(gpaPredicate(1.99)).toBe('Kurang')
    expect(gpaPredicate(0)).toBe('Kurang')
    // 3,505 tampil 3,51 → predikat mengikuti angka yang tampil.
    expect(gpaPredicate(3.505)).toBe('Dengan Pujian (Cum Laude)')
  })

  it('formatGpa selalu 2 desimal', () => {
    expect(formatGpa(4)).toBe('4,00')
    expect(formatGpa(3.657142)).toBe('3,66')
    expect(formatGpa(3.5625)).toBe('3,56')
    expect(formatGpa(0)).toBe('0,00')
  })
})
