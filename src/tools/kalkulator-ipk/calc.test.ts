import { describe, expect, it } from 'vitest'
import {
  calculateCombinedGpa,
  calculateGpaFromSemesters,
  MAX_SEMESTERS,
  validateCombinedInput,
  validateSemesterRows,
  type GpaResult,
} from './calc'

function expectFinite(r: GpaResult) {
  for (const v of [r.gpa, r.totalSks, r.totalPoints]) {
    expect(Number.isFinite(v)).toBe(true)
    expect(Object.is(v, -0)).toBe(false)
  }
}

describe('calculateGpaFromSemesters', () => {
  it('contoh di halaman: 20 SKS IPS 3,50 + 22 SKS IPS 3,80 → IPK 3,66', () => {
    const r = calculateGpaFromSemesters([
      { sks: 20, ips: 3.5 },
      { sks: 22, ips: 3.8 },
    ])
    expect(r).toEqual({ mode: 'semester', gpa: 3.66, totalSks: 42, totalPoints: 153.6, predicate: 'Dengan Pujian (Cum Laude)' })
  })

  it('satu semester: IPK = IPS', () => {
    expect(calculateGpaFromSemesters([{ sks: 18, ips: 3.25 }])).toMatchObject({ gpa: 3.25, totalSks: 18, totalPoints: 58.5 })
  })

  it('rata-rata berbobot, bukan rata-rata biasa', () => {
    const r = calculateGpaFromSemesters([
      { sks: 24, ips: 4 },
      { sks: 12, ips: 2 },
    ])
    expect(r.gpa).toBe(3.33)
    expect(r.predicate).toBe('Sangat Memuaskan')
  })

  it('14 semester (batas maksimal)', () => {
    const list = Array.from({ length: MAX_SEMESTERS }, () => ({ sks: 40, ips: 4 }))
    expect(calculateGpaFromSemesters(list)).toMatchObject({ gpa: 4, totalSks: 560, totalPoints: 2240 })
  })

  it('IPS 0 di semua semester → IPK 0, predikat Kurang', () => {
    const r = calculateGpaFromSemesters([{ sks: 20, ips: 0 }])
    expect(r).toMatchObject({ gpa: 0, totalPoints: 0, predicate: 'Kurang' })
    expectFinite(r)
  })

  it('menolak angka tidak sah (pengaman)', () => {
    expect(() => calculateGpaFromSemesters([])).toThrow(RangeError)
    expect(() => calculateGpaFromSemesters(Array.from({ length: 15 }, () => ({ sks: 20, ips: 3 })))).toThrow(RangeError)
    expect(() => calculateGpaFromSemesters([{ sks: 0, ips: 3 }])).toThrow(RangeError)
    expect(() => calculateGpaFromSemesters([{ sks: 20.5, ips: 3 }])).toThrow(RangeError)
    expect(() => calculateGpaFromSemesters([{ sks: 20, ips: 4.01 }])).toThrow(RangeError)
    expect(() => calculateGpaFromSemesters([{ sks: 20, ips: Number.NaN }])).toThrow(RangeError)
  })
})

describe('calculateCombinedGpa', () => {
  it('contoh di halaman: IPK 3,40 (84 SKS) + IPS 3,80 (21 SKS) → 3,48', () => {
    expect(calculateCombinedGpa(3.4, 84, 3.8, 21)).toEqual({
      mode: 'gabung',
      gpa: 3.48,
      totalSks: 105,
      totalPoints: 365.4,
      predicate: 'Sangat Memuaskan',
    })
  })

  it('sama dengan menghitung semester satu per satu', () => {
    const a = calculateGpaFromSemesters([
      { sks: 20, ips: 3.5 },
      { sks: 22, ips: 3.8 },
    ])
    const b = calculateCombinedGpa(3.5, 20, 3.8, 22)
    expect(b.gpa).toBe(a.gpa)
    expect(b.totalPoints).toBe(a.totalPoints)
  })

  it('batas ekstrem tetap terhingga', () => {
    expectFinite(calculateCombinedGpa(0, 1, 0, 1))
    expectFinite(calculateCombinedGpa(4, 300, 4, 40))
    expect(calculateCombinedGpa(4, 300, 4, 40).gpa).toBe(4)
  })

  it('menolak angka tidak sah (pengaman)', () => {
    expect(() => calculateCombinedGpa(4.5, 84, 3, 20)).toThrow(RangeError)
    expect(() => calculateCombinedGpa(3, 301, 3, 20)).toThrow(RangeError)
    expect(() => calculateCombinedGpa(3, 84, -1, 20)).toThrow(RangeError)
    expect(() => calculateCombinedGpa(3, 84, 3, 41)).toThrow(RangeError)
  })
})

describe('validateSemesterRows', () => {
  it('input sah dengan koma dan titik', () => {
    expect(validateSemesterRows([
      { sks: '20', ips: '3,50' },
      { sks: '22', ips: '3.8' },
    ])).toEqual({ ok: true, semesters: [{ sks: 20, ips: 3.5 }, { sks: 22, ips: 3.8 }] })
  })

  it('kosong, null, undefined', () => {
    for (const v of [null, undefined, []]) {
      const r = validateSemesterRows(v)
      expect(r.ok).toBe(false)
      if (!r.ok) expect(r.formError).toMatch(/minimal 1 semester/)
    }
    const r = validateSemesterRows([{ sks: '', ips: null }, {}])
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.rowErrors[0].sks).toMatch(/Masukkan SKS semester 1/)
      expect(r.rowErrors[0].ips).toMatch(/Masukkan IPS semester 1/)
      expect(r.rowErrors[1].sks).toMatch(/semester 2/)
    }
  })

  it('IPK > 4, SKS 0 / desimal / negatif, bukan angka', () => {
    const r = validateSemesterRows([
      { sks: '0', ips: '4,01' },
      { sks: '2,5', ips: 'abc' },
      { sks: '-3', ips: '3,755' },
      { sks: '41', ips: '-0,5' },
    ])
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.rowErrors[0]).toEqual({ sks: expect.stringMatching(/minimal 1/), ips: expect.stringMatching(/maksimal 4/) })
      expect(r.rowErrors[1].sks).toMatch(/bilangan bulat/)
      expect(r.rowErrors[1].ips).toMatch(/hanya boleh berisi angka/)
      expect(r.rowErrors[2].sks).toMatch(/negatif/)
      expect(r.rowErrors[2].ips).toMatch(/2 angka di belakang koma/)
      expect(r.rowErrors[3].sks).toMatch(/maksimal 40/)
      expect(r.rowErrors[3].ips).toMatch(/negatif/)
    }
  })

  it('lebih dari 14 semester ditolak', () => {
    const r = validateSemesterRows(Array.from({ length: 15 }, () => ({ sks: '20', ips: '3' })))
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.formError).toMatch(/Maksimal 14/)
  })
})

describe('validateCombinedInput', () => {
  it('input sah', () => {
    expect(validateCombinedInput({ prevGpa: '3,40', prevSks: '84', newIps: '3,8', newSks: '21' })).toEqual({
      ok: true,
      prevGpa: 3.4,
      prevSks: 84,
      newIps: 3.8,
      newSks: 21,
    })
  })

  it('kosong, null, undefined', () => {
    for (const v of [null, undefined, {}, { prevGpa: null, prevSks: undefined, newIps: '', newSks: ' ' }]) {
      const r = validateCombinedInput(v)
      expect(r.ok).toBe(false)
      if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['newIps', 'newSks', 'prevGpa', 'prevSks'])
    }
  })

  it('di luar batas', () => {
    const r = validateCombinedInput({ prevGpa: '4,5', prevSks: '301', newIps: 'x', newSks: '0' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.prevGpa).toMatch(/maksimal 4/)
      expect(r.errors.prevSks).toMatch(/maksimal 300/)
      expect(r.errors.newIps).toMatch(/hanya boleh berisi angka/)
      expect(r.errors.newSks).toMatch(/minimal 1/)
    }
  })

  it('SKS desimal ditolak', () => {
    const r = validateCombinedInput({ prevGpa: '3', prevSks: '84,5', newIps: '3', newSks: '20.5' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.prevSks).toMatch(/bilangan bulat/)
      expect(r.errors.newSks).toMatch(/bilangan bulat/)
    }
  })
})
