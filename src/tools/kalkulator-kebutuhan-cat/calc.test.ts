import { describe, expect, it } from 'vitest'
import { calculatePaint, validatePaintInput } from './calc'

describe('calculatePaint', () => {
  it('contoh di halaman: 12 × 3 m, 2 lapis, 10 m²/L', () => {
    expect(calculatePaint(12, 3, 2, 10, 0)).toEqual({
      length: 12,
      height: 3,
      coats: 2,
      coverage: 10,
      openings: 0,
      grossArea: 36,
      netArea: 36,
      paintedArea: 72,
      liters: 7.2,
      cans: 3,
      pails: 1,
    })
  })
  it('kamar dengan pintu dan jendela', () => {
    const r = calculatePaint(14, 2.8, 2, 12, 3.3)
    expect(r.grossArea).toBe(39.2)
    expect(r.netArea).toBe(35.9)
    expect(r.paintedArea).toBe(71.8)
    expect(r.liters).toBeCloseTo(5.9833333, 6)
    expect(r.cans).toBe(3)
    expect(r.pails).toBe(1)
  })
  it('pembulatan kemasan tepat di kelipatan tidak naik', () => {
    // 75 m² × 1 lapis ÷ 10 = 7,5 L → tepat 3 kaleng
    expect(calculatePaint(25, 3, 1, 10, 0)).toMatchObject({ liters: 7.5, cans: 3, pails: 1 })
    // 20 L → tepat 1 pail, 8 kaleng
    expect(calculatePaint(50, 4, 1, 10, 0)).toMatchObject({ liters: 20, cans: 8, pails: 1 })
    // 20,1 L → 2 pail, 9 kaleng
    expect(calculatePaint(67, 3, 1, 10, 0)).toMatchObject({ liters: 20.1, cans: 9, pails: 2 })
  })
  it('menolak luas pintu/jendela >= luas dinding', () => {
    expect(() => calculatePaint(12, 3, 2, 10, 36)).toThrow(RangeError)
    expect(() => calculatePaint(12, 3, 2, 10, 40)).toThrow(RangeError)
    expect(() => calculatePaint(12, 3, 6, 10, 0)).toThrow(RangeError)
  })
})

describe('validatePaintInput', () => {
  it('input sah, pintu kosong = 0', () => {
    expect(validatePaintInput({ length: '12', height: '3', coats: '2', coverage: '10', openings: '' })).toEqual({
      ok: true,
      length: 12,
      height: 3,
      coats: 2,
      coverage: 10,
      openings: 0,
    })
  })
  it('luas pintu/jendela >= luas dinding ditolak dengan pesan jelas', () => {
    for (const openings of ['36', '50']) {
      const v = validatePaintInput({ length: '12', height: '3', coats: '2', coverage: '10', openings })
      expect(v.ok).toBe(false)
      if (!v.ok) expect(v.errors.openings).toBe('Luas pintu/jendela harus lebih kecil dari luas dinding (36 m²).')
    }
  })
  it('batas lapisan dan angka tidak sah', () => {
    const v = validatePaintInput({ length: '0', height: '-1', coats: '6', coverage: 'x', openings: '-2' })
    expect(v.ok).toBe(false)
    if (!v.ok) {
      expect(v.errors.length).toMatch(/lebih dari 0/)
      expect(v.errors.height).toMatch(/negatif/)
      expect(v.errors.coats).toMatch(/maksimal 5/)
      expect(v.errors.coverage).toMatch(/angka/)
      expect(v.errors.openings).toMatch(/negatif/)
    }
    const w = validatePaintInput({ length: '12', height: '3', coats: '1,5', coverage: '10', openings: '0' })
    expect(w.ok).toBe(false)
    if (!w.ok) expect(w.errors.coats).toMatch(/bulat/)
    expect(validatePaintInput({}).ok).toBe(false)
  })
})
