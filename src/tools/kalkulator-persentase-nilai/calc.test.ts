import { describe, expect, it } from 'vitest'
import { calculateMinimumScore, calculateScorePercentage, parseScoreInput, validateScoreInput } from './calc'

const finite = (o: object) => {
  for (const v of Object.values(o)) if (typeof v === 'number') expect(Number.isFinite(v)).toBe(true)
}

describe('calculateScorePercentage (mode A)', () => {
  it('contoh di halaman: 42 dari 50 → 84%, selisih 8 poin', () => {
    expect(calculateScorePercentage(42, 50)).toEqual({ mode: 'persentase', obtained: 42, max: 50, percent: 84, gapToPerfect: 8 })
  })

  it('skor 0, skor sempurna, dan desimal', () => {
    expect(calculateScorePercentage(0, 50)).toMatchObject({ percent: 0, gapToPerfect: 50 })
    expect(calculateScorePercentage(50, 50)).toMatchObject({ percent: 100, gapToPerfect: 0 })
    expect(calculateScorePercentage(2, 3)).toMatchObject({ percent: 66.67, gapToPerfect: 1 })
    expect(calculateScorePercentage(42.5, 60.25)).toMatchObject({ percent: 70.54, gapToPerfect: 17.75 })
  })

  it('batas ekstrem tetap terhingga', () => {
    finite(calculateScorePercentage(0.01, 1_000_000))
    finite(calculateScorePercentage(1_000_000, 1_000_000))
  })

  it('menolak angka tidak sah (pengaman)', () => {
    expect(() => calculateScorePercentage(51, 50)).toThrow(RangeError)
    expect(() => calculateScorePercentage(-1, 50)).toThrow(RangeError)
    expect(() => calculateScorePercentage(10, 0)).toThrow(RangeError)
    expect(() => calculateScorePercentage(10, 1_000_001)).toThrow(RangeError)
    expect(() => calculateScorePercentage(Number.NaN, 50)).toThrow(RangeError)
  })
})

describe('calculateMinimumScore (mode B)', () => {
  it('contoh di halaman: skor maksimal 45, target 70% → 31,5 (saran 32)', () => {
    expect(calculateMinimumScore(45, 70)).toEqual({
      mode: 'target',
      max: 45,
      target: 70,
      minimumScore: 31.5,
      roundedUp: 32,
      gapFromMax: 13.5,
    })
  })

  it('galat komputer tidak membuat pembulatan ke atas salah (50 × 70% = 35, bukan 36)', () => {
    expect(calculateMinimumScore(50, 70)).toMatchObject({ minimumScore: 35, roundedUp: 35 })
    expect(calculateMinimumScore(100, 75)).toMatchObject({ minimumScore: 75, roundedUp: 75, gapFromMax: 25 })
  })

  it('target 100% dan skor maksimal desimal', () => {
    expect(calculateMinimumScore(50, 100)).toMatchObject({ minimumScore: 50, roundedUp: 50, gapFromMax: 0 })
    // 7,5 dibulatkan ke atas menjadi 8 > skor maksimal 7,5 → tidak ada saran skor bulat.
    expect(calculateMinimumScore(7.5, 100)).toMatchObject({ minimumScore: 7.5, roundedUp: null })
  })

  it('target sangat kecil tetap terhingga', () => {
    const r = calculateMinimumScore(1_000_000, 0.01)
    expect(r).toMatchObject({ minimumScore: 100, roundedUp: 100 })
    finite(r)
  })

  it('menolak angka tidak sah (pengaman)', () => {
    expect(() => calculateMinimumScore(50, 0)).toThrow(RangeError)
    expect(() => calculateMinimumScore(50, 100.01)).toThrow(RangeError)
    expect(() => calculateMinimumScore(0, 50)).toThrow(RangeError)
  })
})

describe('parseScoreInput', () => {
  it('koma desimal, titik desimal, dan titik ribuan', () => {
    expect(parseScoreInput('42,5')).toEqual({ status: 'ok', value: 42.5 })
    expect(parseScoreInput('42.5')).toEqual({ status: 'ok', value: 42.5 })
    expect(parseScoreInput('1.000')).toEqual({ status: 'ok', value: 1000 })
    expect(parseScoreInput('1.250,5')).toEqual({ status: 'ok', value: 1250.5 })
    expect(parseScoreInput('75%')).toEqual({ status: 'ok', value: 75 })
  })

  it('kosong dan bukan angka', () => {
    expect(parseScoreInput('')).toEqual({ status: 'empty' })
    for (const t of ['abc', '1,2,3', '1..2', 'Infinity', '1e3']) expect(parseScoreInput(t).status).toBe('invalid')
  })
})

describe('validateScoreInput', () => {
  it('mode A sah (kolom target diabaikan)', () => {
    expect(validateScoreInput({ obtained: '42', max: '50', target: 'abc' }, 'persentase')).toEqual({
      ok: true,
      mode: 'persentase',
      obtained: 42,
      max: 50,
    })
  })

  it('mode B sah (kolom skor diperoleh diabaikan)', () => {
    expect(validateScoreInput({ obtained: 'abc', max: '45', target: '70' }, 'target')).toEqual({
      ok: true,
      mode: 'target',
      max: 45,
      target: 70,
    })
  })

  it('kosong, null, undefined', () => {
    for (const v of [null, undefined, {}, { obtained: null, max: undefined }]) {
      const a = validateScoreInput(v, 'persentase')
      expect(a.ok).toBe(false)
      if (!a.ok) expect(Object.keys(a.errors).sort()).toEqual(['max', 'obtained'])
      const b = validateScoreInput(v, 'target')
      expect(b.ok).toBe(false)
      if (!b.ok) expect(Object.keys(b.errors).sort()).toEqual(['max', 'target'])
    }
  })

  it('skor diperoleh melebihi skor maksimal', () => {
    const r = validateScoreInput({ obtained: '55', max: '50' }, 'persentase')
    expect(r).toEqual({ ok: false, errors: { obtained: 'Skor diperoleh (55) tidak boleh melebihi skor maksimal (50).' } })
  })

  it('negatif, nol, terlalu besar, terlalu banyak desimal', () => {
    const a = validateScoreInput({ obtained: '-1', max: '0' }, 'persentase')
    expect(a.ok).toBe(false)
    if (!a.ok) {
      expect(a.errors.obtained).toMatch(/negatif/)
      expect(a.errors.max).toMatch(/lebih dari 0/)
    }
    const b = validateScoreInput({ obtained: '1,555', max: '1.000.001' }, 'persentase')
    expect(b.ok).toBe(false)
    if (!b.ok) {
      expect(b.errors.obtained).toMatch(/2 angka/)
      expect(b.errors.max).toMatch(/1.000.000/)
    }
    expect(validateScoreInput({ obtained: '0', max: '50' }, 'persentase').ok).toBe(true)
  })

  it('target 0%, > 100%, negatif, bukan angka', () => {
    for (const [t, msg] of [
      ['0', /lebih dari 0%/],
      ['100,01', /maksimal 100%/],
      ['-5', /negatif/],
      ['tujuh', /hanya boleh berisi angka/],
      ['70,555', /2 angka/],
    ] as const) {
      const r = validateScoreInput({ max: '50', target: t }, 'target')
      expect(r.ok).toBe(false)
      if (!r.ok) expect(r.errors.target).toMatch(msg)
    }
  })
})
