import { describe, expect, it } from 'vitest'
import { calculateSemesterGpa, MANUAL, MAX_COURSES, validateCourseRows } from './calc'

describe('calculateSemesterGpa', () => {
  it('contoh di halaman: 3 SKS A, 3 SKS B+, 2 SKS B → IPS 3,56', () => {
    const r = calculateSemesterGpa([
      { name: 'MK 1', sks: 3, weight: 4, letter: 'A' },
      { name: 'MK 2', sks: 3, weight: 3.5, letter: 'B+' },
      { name: 'MK 3', sks: 2, weight: 3, letter: 'B' },
    ])
    expect(r).toMatchObject({ ips: 3.56, totalSks: 8, totalPoints: 28.5, courseCount: 3 })
    expect(r.lines.map((l) => l.points)).toEqual([12, 10.5, 6])
  })

  it('contoh bobot manual: 4 SKS A- + 2 SKS bobot 3,25 → 3,58', () => {
    const r = calculateSemesterGpa([
      { name: '', sks: 4, weight: 3.75, letter: 'A-' },
      { name: '', sks: 2, weight: 3.25, letter: null },
    ])
    expect(r).toMatchObject({ ips: 3.58, totalSks: 6, totalPoints: 21.5, courseCount: 2 })
  })

  it('nilai E tetap dihitung SKS-nya', () => {
    expect(calculateSemesterGpa([
      { name: '', sks: 3, weight: 4, letter: 'A' },
      { name: '', sks: 3, weight: 0, letter: 'E' },
    ]).ips).toBe(2)
  })

  it('20 mata kuliah 12 SKS (batas maksimal) tetap terhingga', () => {
    const r = calculateSemesterGpa(Array.from({ length: MAX_COURSES }, () => ({ name: '', sks: 12, weight: 4, letter: 'A' as const })))
    expect(r).toMatchObject({ ips: 4, totalSks: 240, totalPoints: 960, courseCount: 20 })
  })

  it('menolak angka tidak sah (pengaman)', () => {
    expect(() => calculateSemesterGpa([])).toThrow(RangeError)
    expect(() => calculateSemesterGpa([{ name: '', sks: 0, weight: 3, letter: null }])).toThrow(RangeError)
    expect(() => calculateSemesterGpa([{ name: '', sks: 13, weight: 3, letter: null }])).toThrow(RangeError)
    expect(() => calculateSemesterGpa([{ name: '', sks: 3, weight: 4.5, letter: null }])).toThrow(RangeError)
    expect(() => calculateSemesterGpa([{ name: '', sks: 3, weight: Number.NaN, letter: null }])).toThrow(RangeError)
  })
})

describe('validateCourseRows', () => {
  it('preset huruf: semua huruf dikenali dengan bobot yang benar', () => {
    const letters = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'D', 'E']
    const r = validateCourseRows(letters.map((grade) => ({ sks: '2', grade })))
    expect(r.ok).toBe(true)
    if (r.ok) expect(r.courses.map((c) => c.weight)).toEqual([4, 3.75, 3.5, 3, 2.75, 2.5, 2, 1, 0])
  })

  it('bobot manual dipakai hanya jika memilih "manual"', () => {
    const r = validateCourseRows([
      { name: ' Kalkulus ', sks: '3', grade: MANUAL, manualWeight: '3,25' },
      { sks: '2', grade: 'A', manualWeight: 'abc' },
    ])
    expect(r).toEqual({
      ok: true,
      courses: [
        { name: 'Kalkulus', sks: 3, weight: 3.25, letter: null },
        { name: '', sks: 2, weight: 4, letter: 'A' },
      ],
    })
  })

  it('bobot manual tidak sah', () => {
    const r = validateCourseRows([
      { sks: '3', grade: MANUAL, manualWeight: '' },
      { sks: '3', grade: MANUAL, manualWeight: '4,5' },
      { sks: '3', grade: MANUAL, manualWeight: '-1' },
      { sks: '3', grade: MANUAL, manualWeight: '3,255' },
    ])
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.rowErrors[0].manualWeight).toMatch(/Masukkan/)
      expect(r.rowErrors[1].manualWeight).toMatch(/maksimal 4/)
      expect(r.rowErrors[2].manualWeight).toMatch(/negatif/)
      expect(r.rowErrors[3].manualWeight).toMatch(/2 angka/)
    }
  })

  it('kosong, null, undefined, nilai tak dikenal', () => {
    for (const v of [null, undefined, []]) {
      const r = validateCourseRows(v)
      expect(r.ok).toBe(false)
      if (!r.ok) expect(r.formError).toMatch(/minimal 1/)
    }
    const r = validateCourseRows([{}, { sks: null, grade: null }, { sks: '3', grade: 'Z' }])
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.rowErrors[0]).toEqual({ sks: expect.stringMatching(/Masukkan SKS/), grade: expect.stringMatching(/Pilih nilai/) })
      expect(r.rowErrors[1].grade).toMatch(/Pilih nilai/)
      expect(r.rowErrors[2].grade).toMatch(/tidak dikenali/)
    }
  })

  it('SKS 0, desimal, negatif, lebih dari 12, bukan angka', () => {
    const r = validateCourseRows(['0', '2,5', '-1', '13', 'tiga'].map((sks) => ({ sks, grade: 'A' })))
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.rowErrors.map((e) => e.sks)).toEqual([
        expect.stringMatching(/minimal 1/),
        expect.stringMatching(/bilangan bulat/),
        expect.stringMatching(/negatif/),
        expect.stringMatching(/maksimal 12/),
        expect.stringMatching(/angka bulat/),
      ])
    }
  })

  it('nama terlalu panjang dan lebih dari 20 mata kuliah', () => {
    const long = validateCourseRows([{ name: 'x'.repeat(61), sks: '3', grade: 'A' }])
    expect(long.ok).toBe(false)
    if (!long.ok) expect(long.rowErrors[0].name).toMatch(/60 karakter/)
    const many = validateCourseRows(Array.from({ length: 21 }, () => ({ sks: '3', grade: 'A' })))
    expect(many.ok).toBe(false)
    if (!many.ok) expect(many.formError).toMatch(/Maksimal 20/)
  })

  it('"constructor" atau "toString" bukan nilai huruf', () => {
    const r = validateCourseRows([{ sks: '3', grade: 'constructor' }, { sks: '3', grade: 'toString' }])
    expect(r.ok).toBe(false)
  })
})
