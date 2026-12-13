import { describe, expect, it } from 'vitest'
import {
  analyzeText,
  countParagraphs,
  countSentences,
  countWords,
  EMPTY_STATS,
  formatDuration,
  MAX_CHARACTERS,
  validateText,
  type TextStats,
} from './calc'

function expectFinite(s: TextStats) {
  for (const v of Object.values(s)) {
    expect(Number.isFinite(v)).toBe(true)
    expect(v).toBeGreaterThanOrEqual(0)
  }
}

describe('analyzeText', () => {
  it('contoh di halaman (hasil sesuai rumus: 90 dan 80 karakter)', () => {
    const text = 'Belajar setiap hari membuat pemahaman semakin kuat. Konsistensi adalah kunci keberhasilan.'
    expect(analyzeText(text)).toEqual({
      words: 11,
      characters: 90,
      charactersNoSpaces: 80,
      sentences: 2,
      paragraphs: 1,
      readingSeconds: 4,
      speakingSeconds: 6,
    })
  })

  it('kosong, hanya spasi, null, undefined → semua 0 (karakter dengan spasi tetap dihitung)', () => {
    expect(analyzeText('')).toEqual(EMPTY_STATS)
    expect(analyzeText(null)).toEqual(EMPTY_STATS)
    expect(analyzeText(undefined)).toEqual(EMPTY_STATS)
    const spaces = analyzeText('   \n\t ')
    expect(spaces).toEqual({ ...EMPTY_STATS, characters: 6 })
    expectFinite(spaces)
  })

  it('multi-paragraf', () => {
    const text = 'Paragraf pertama. Masih pertama!\n\nParagraf kedua?\n   \nParagraf ketiga tanpa titik'
    const s = analyzeText(text)
    expect(s.paragraphs).toBe(3)
    expect(s.sentences).toBe(4)
    expect(s.words).toBe(10)
  })

  it('baris Windows (\\r\\n) dihitung benar', () => {
    expect(analyzeText('Satu.\r\nDua.\r\n').paragraphs).toBe(2)
  })

  it('teks di batas 200.000 karakter tetap dihitung, lebih dari itu ditolak', () => {
    const max = 'a '.repeat(MAX_CHARACTERS / 2)
    const s = analyzeText(max)
    expect(s.characters).toBe(MAX_CHARACTERS)
    expect(s.words).toBe(100_000)
    expectFinite(s)
    expect(() => analyzeText(max + 'b')).toThrow(RangeError)
  })
})

describe('penghitung kata, kalimat, paragraf', () => {
  it('kata dipisah spasi, tab, Enter; tanda hubung tetap satu kata', () => {
    expect(countWords('  anak-anak  bermain\tdi\ntaman  ')).toBe(4)
    expect(countWords('')).toBe(0)
    expect(countWords(' \n ')).toBe(0)
  })

  it('kalimat: . ! ? beruntun dihitung sekali, titik desimal bukan akhir kalimat', () => {
    expect(countSentences('Halo!!! Apa kabar?? Baik...')).toBe(3)
    expect(countSentences('Nilainya 3.5 dari 4. Bagus.')).toBe(2)
    expect(countSentences('Versi 1.2.3 rilis')).toBe(1)
    expect(countSentences('...')).toBe(0)
    expect(countSentences('Tanpa tanda baca')).toBe(1)
    expect(countSentences('')).toBe(0)
  })

  it('paragraf = baris tidak kosong', () => {
    expect(countParagraphs('a\n\n\nb\n c ')).toBe(3)
    expect(countParagraphs('\n\n')).toBe(0)
  })
})

describe('waktu baca dan bicara', () => {
  it('200 dan 130 kata per menit, dibulatkan ke atas per detik', () => {
    const words = (n: number) => Array.from({ length: n }, () => 'kata').join(' ')
    expect(analyzeText(words(650))).toMatchObject({ readingSeconds: 195, speakingSeconds: 300 })
    expect(analyzeText(words(1))).toMatchObject({ readingSeconds: 1, speakingSeconds: 1 })
    expect(analyzeText(words(200))).toMatchObject({ readingSeconds: 60 })
  })

  it('formatDuration', () => {
    expect(formatDuration(0)).toBe('0 detik')
    expect(formatDuration(15)).toBe('15 detik')
    expect(formatDuration(60)).toBe('1 menit')
    expect(formatDuration(90)).toBe('1 menit 30 detik')
    expect(formatDuration(195)).toBe('3 menit 15 detik')
    expect(formatDuration(Number.NaN)).toBe('0 detik')
    expect(formatDuration(-5)).toBe('0 detik')
    expect(formatDuration(Number.POSITIVE_INFINITY)).toBe('0 detik')
  })
})

describe('validateText', () => {
  it('kosong dan null tetap sah', () => {
    expect(validateText('')).toEqual({ ok: true, text: '' })
    expect(validateText(null)).toEqual({ ok: true, text: '' })
    expect(validateText(undefined)).toEqual({ ok: true, text: '' })
  })

  it('lebih dari 200.000 karakter ditolak dengan pesan jelas', () => {
    const r = validateText('x'.repeat(MAX_CHARACTERS + 1))
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toMatch(/200.001 karakter. Maksimal 200.000/)
    expect(validateText('x'.repeat(MAX_CHARACTERS)).ok).toBe(true)
  })
})
