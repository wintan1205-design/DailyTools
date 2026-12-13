import { describe, expect, it } from 'vitest'
import { MAX_TEXT_CHARACTERS } from '@/lib/text'
import { analyzeLines, EMPTY_LINE_STATS, validateLineText, type LineStats } from './calc'

function expectFinite(s: LineStats) {
  for (const v of Object.values(s)) {
    expect(Number.isFinite(v)).toBe(true)
    expect(v).toBeGreaterThanOrEqual(0)
  }
}

describe('analyzeLines', () => {
  it('contoh di halaman: "Baris satu", "", "Baris ketiga"', () => {
    expect(analyzeLines('Baris satu\n\nBaris ketiga')).toEqual({
      totalLines: 3,
      nonEmptyLines: 2,
      emptyLines: 1,
      longestLine: 12,
      longestLineNumber: 3,
      averageLength: 7.3, // (10 + 0 + 12) ÷ 3 = 7,33
      totalLength: 22,
    })
  })

  it('kosong, null, undefined → semua 0', () => {
    expect(analyzeLines('')).toEqual(EMPTY_LINE_STATS)
    expect(analyzeLines(null)).toEqual(EMPTY_LINE_STATS)
    expect(analyzeLines(undefined)).toEqual(EMPTY_LINE_STATS)
  })

  it('hanya spasi = 1 baris kosong (bukan error)', () => {
    const s = analyzeLines('   ')
    expect(s).toMatchObject({ totalLines: 1, nonEmptyLines: 0, emptyLines: 1, longestLine: 3, averageLength: 3 })
    expectFinite(s)
  })

  it('baris berisi spasi/tab dihitung sebagai baris kosong', () => {
    const s = analyzeLines('a\n \t \nb')
    expect(s.emptyLines).toBe(1)
    expect(s.nonEmptyLines).toBe(2)
  })

  it('Enter di akhir teks menambah satu baris kosong; \\r\\n dan \\r dikenali', () => {
    expect(analyzeLines('a\nb\n')).toMatchObject({ totalLines: 3, emptyLines: 1 })
    expect(analyzeLines('a\r\nb\rc')).toMatchObject({ totalLines: 3, emptyLines: 0, totalLength: 3, averageLength: 1 })
    expect(analyzeLines('\n')).toMatchObject({ totalLines: 2, emptyLines: 2, longestLine: 0, averageLength: 0 })
  })

  it('baris terpanjang: emoji = 1 karakter, baris pertama yang menang jika sama', () => {
    const s = analyzeLines('😀😀😀\nabc\nab')
    expect(s.longestLine).toBe(3)
    expect(s.longestLineNumber).toBe(1)
    expect(s.averageLength).toBe(2.7)
  })

  it('rata-rata dibulatkan 1 desimal', () => {
    expect(analyzeLines('a\nbb').averageLength).toBe(1.5)
    expect(analyzeLines('abcd\na\na').averageLength).toBe(2)
    expect(analyzeLines('ab\nab\na').averageLength).toBe(1.7)
  })

  it('batas 200.000 karakter', () => {
    const max = 'abcd\n'.repeat(MAX_TEXT_CHARACTERS / 5)
    const s = analyzeLines(max)
    expect(s.totalLines).toBe(40_001)
    expectFinite(s)
    expect(() => analyzeLines(max + 'x')).toThrow(RangeError)
    expect(validateLineText(max + 'x').ok).toBe(false)
    expect(validateLineText('')).toEqual({ ok: true, text: '' })
  })
})
