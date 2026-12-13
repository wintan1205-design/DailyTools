import { describe, expect, it } from 'vitest'
import { convertScore, validateScore } from './calc'

describe('convertScore: Skala Plus/Minus', () => {
  it('contoh di halaman: 82 → A-, 3,75, Sangat Baik', () => {
    expect(convertScore(82, 'plus-minus')).toMatchObject({
      letter: 'A-',
      weight: 3.75,
      predicate: 'Sangat Baik',
      status: 'Lulus',
      pass: true,
    })
  })

  it('setiap batas atas dan bawah', () => {
    const cases: [number, string, number][] = [
      [100, 'A', 4],
      [85, 'A', 4],
      [84.99, 'A-', 3.75],
      [80, 'A-', 3.75],
      [79.99, 'B+', 3.5],
      [75, 'B+', 3.5],
      [74.99, 'B', 3],
      [70, 'B', 3],
      [69.99, 'B-', 2.75],
      [65, 'B-', 2.75],
      [64.99, 'C+', 2.5],
      [60, 'C+', 2.5],
      [59.99, 'C', 2],
      [55, 'C', 2],
      [54.99, 'D', 1],
      [40, 'D', 1],
      [39.99, 'E', 0],
      [0, 'E', 0],
    ]
    for (const [score, letter, weight] of cases) {
      expect(convertScore(score, 'plus-minus'), String(score)).toMatchObject({ letter, weight })
    }
  })

  it('status: A sampai C lulus, D dan E mengulang/bersyarat', () => {
    expect(convertScore(55, 'plus-minus').status).toBe('Lulus')
    expect(convertScore(54.99, 'plus-minus')).toMatchObject({ status: 'Mengulang / Bersyarat', predicate: 'Kurang', pass: false })
    expect(convertScore(10, 'plus-minus')).toMatchObject({ status: 'Mengulang / Bersyarat', predicate: 'Gagal' })
  })
})

describe('convertScore: Skala Umum 5 Tingkat', () => {
  it('setiap batas', () => {
    const cases: [number, string, number, string][] = [
      [100, 'A', 4, 'Sangat Baik'],
      [85, 'A', 4, 'Sangat Baik'],
      [84.99, 'B', 3, 'Baik'],
      [70, 'B', 3, 'Baik'],
      [69.99, 'C', 2, 'Cukup'],
      [55, 'C', 2, 'Cukup'],
      [54.99, 'D', 1, 'Kurang'],
      [40, 'D', 1, 'Kurang'],
      [39.99, 'E', 0, 'Gagal'],
      [0, 'E', 0, 'Gagal'],
    ]
    for (const [score, letter, weight, predicate] of cases) {
      expect(convertScore(score, 'umum'), String(score)).toMatchObject({ letter, weight, predicate })
    }
  })

  it('82 pada skala umum → B', () => {
    expect(convertScore(82, 'umum').letter).toBe('B')
  })

  it('menolak nilai di luar 0–100 (pengaman)', () => {
    expect(() => convertScore(100.01, 'umum')).toThrow(RangeError)
    expect(() => convertScore(-1, 'plus-minus')).toThrow(RangeError)
    expect(() => convertScore(Number.NaN, 'plus-minus')).toThrow(RangeError)
    expect(() => convertScore(50, 'lain' as never)).toThrow(RangeError)
  })
})

describe('validateScore', () => {
  it('sah: batas 0, 100, dan desimal 2 angka', () => {
    expect(validateScore('0')).toEqual({ ok: true, score: 0 })
    expect(validateScore('100')).toEqual({ ok: true, score: 100 })
    expect(validateScore('84,99')).toEqual({ ok: true, score: 84.99 })
    expect(validateScore('85.00')).toEqual({ ok: true, score: 85 })
  })

  it('kosong, null, undefined, bukan angka', () => {
    for (const v of ['', ' ', null, undefined]) expect(validateScore(v)).toEqual({ ok: false, error: 'Masukkan Nilai angka.' })
    expect(validateScore('A')).toMatchObject({ ok: false, error: expect.stringMatching(/hanya boleh berisi angka/) })
  })

  it('di luar batas dan terlalu banyak desimal', () => {
    expect(validateScore('100,01')).toMatchObject({ ok: false, error: expect.stringMatching(/maksimal 100/) })
    expect(validateScore('-0,01')).toMatchObject({ ok: false, error: expect.stringMatching(/negatif/) })
    expect(validateScore('84,999')).toMatchObject({ ok: false, error: expect.stringMatching(/2 angka/) })
  })
})
