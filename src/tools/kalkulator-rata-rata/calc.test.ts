import { describe, expect, it } from 'vitest'
import { calculateStats, formatStat, MAX_COUNT, tokenize, validateNumberList, type StatsResult } from './calc'

function expectFinite(r: StatsResult) {
  for (const v of Object.values(r)) {
    expect(Number.isFinite(v)).toBe(true)
    expect(Object.is(v, -0)).toBe(false)
  }
}

const statsOf = (text: string) => {
  const v = validateNumberList(text)
  if (!v.ok) throw new Error(v.error)
  return calculateStats(v.values)
}

describe('calculateStats', () => {
  it('contoh di halaman: 80, 85, 90, 75, 95', () => {
    expect(statsOf('80, 85, 90, 75, 95')).toEqual({ count: 5, sum: 425, mean: 85, median: 85, max: 95, min: 75 })
  })

  it('jumlah data genap: median rata-rata dua angka tengah', () => {
    expect(statsOf('70,5; 82; 90; 64,5')).toEqual({ count: 4, sum: 307, mean: 76.75, median: 76.25, max: 90, min: 64.5 })
    expect(statsOf('1 2 3 4').median).toBe(2.5)
  })

  it('jumlah data ganjil: median elemen tengah setelah diurutkan', () => {
    expect(statsOf('9 1 5').median).toBe(5)
  })

  it('satu angka', () => {
    expect(statsOf('42')).toEqual({ count: 1, sum: 42, mean: 42, median: 42, max: 42, min: 42 })
  })

  it('negatif, nol, dan desimal', () => {
    const r = statsOf('-10\n0\n10,5\n-0,5')
    expect(r).toEqual({ count: 4, sum: 0, mean: 0, median: -0.25, max: 10.5, min: -10 })
    expectFinite(r)
  })

  it('rata-rata pecahan dibulatkan 4 desimal tanpa nol berlebih', () => {
    const r = statsOf('1 2 2')
    expect(r.mean).toBe(1.6667)
    expect(formatStat(r.mean)).toBe('1,6667')
    expect(formatStat(85)).toBe('85')
    expect(formatStat(0.1 + 0.2)).toBe('0,3')
  })

  it('1.000 angka dan batas ±1 triliun tetap terhingga', () => {
    const many = Array.from({ length: MAX_COUNT }, (_, i) => i + 1)
    expect(calculateStats(many)).toMatchObject({ count: 1000, sum: 500_500, mean: 500.5, median: 500.5 })
    expectFinite(calculateStats([1e12, 1e12, -1e12]))
  })

  it('menolak data tidak sah (pengaman)', () => {
    expect(() => calculateStats([])).toThrow(RangeError)
    expect(() => calculateStats([Number.NaN])).toThrow(RangeError)
    expect(() => calculateStats([Number.POSITIVE_INFINITY])).toThrow(RangeError)
    expect(() => calculateStats([1e12 + 1])).toThrow(RangeError)
    expect(() => calculateStats(Array.from({ length: 1001 }, () => 1))).toThrow(RangeError)
  })
})

describe('tokenize & validateNumberList', () => {
  it('pemisah: Enter, spasi, titik koma, koma + spasi', () => {
    expect(tokenize('80, 85;90\n75 \t95')).toEqual(['80', '85', '90', '75', '95'])
    expect(tokenize('80,\n85,')).toEqual(['80', '85'])
  })

  it('koma atau titik di antara digit adalah desimal', () => {
    const r = validateNumberList('85,5 85.5 ,5 .25')
    expect(r).toEqual({ ok: true, values: [85.5, 85.5, 0.5, 0.25] })
  })

  it('"80,85" dibaca satu angka desimal, bukan dua angka', () => {
    expect(validateNumberList('80,85')).toEqual({ ok: true, values: [80.85] })
  })

  it('kosong, null, undefined, hanya pemisah', () => {
    for (const v of ['', '   ', '\n\n', ';;', null, undefined]) {
      const r = validateNumberList(v)
      expect(r.ok).toBe(false)
      if (!r.ok) expect(r.error).toMatch(/minimal 1 angka/)
    }
  })

  it('token bukan angka disebutkan contohnya', () => {
    const r = validateNumberList('80, abc, 90, 1.000.000, 80,85,90, x, y')
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.invalidTokens).toEqual(['abc', '1.000.000', '80,85,90', 'x', 'y'])
      expect(r.error).toMatch(/"abc", "1.000.000", "80,85,90" dan 2 lainnya/)
    }
  })

  it('menolak NaN, Infinity, notasi eksponen', () => {
    for (const t of ['NaN', 'Infinity', '-Infinity', '1e5']) expect(validateNumberList(t).ok).toBe(false)
  })

  it('lebih dari 1.000 angka dan di luar ±1 triliun', () => {
    const many = validateNumberList(Array.from({ length: 1001 }, () => '1').join(' '))
    expect(many.ok).toBe(false)
    if (!many.ok) expect(many.error).toMatch(/Maksimal 1.000 angka/)
    const big = validateNumberList('1000000000001')
    expect(big.ok).toBe(false)
    if (!big.ok) expect(big.error).toMatch(/1 triliun/)
    expect(validateNumberList('-1000000000000').ok).toBe(true)
  })
})
