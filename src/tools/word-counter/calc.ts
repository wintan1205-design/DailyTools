import { formatNumber } from '@/lib/format'

/**
 * Logika Word Counter (murni, tanpa tampilan) agar mudah diuji.
 *
 *   Kata             = 0 jika teks kosong, selain itu jumlah potongan teks.trim().split(/\s+/)
 *   Karakter         = text.length
 *   Tanpa spasi      = text.replace(/\s/g, '').length
 *   Kalimat          = jumlah segmen berisi huruf/angka yang dipisah . ! ?
 *                      (titik di antara dua angka seperti 3.5 tidak dianggap akhir kalimat)
 *   Paragraf         = jumlah baris tidak kosong (dipisah Enter)
 *   Waktu baca       = ceil(kata ÷ 200 × 60) detik
 *   Waktu bicara     = ceil(kata ÷ 130 × 60) detik
 */

export const MAX_CHARACTERS = 200_000
export const READING_WPM = 200
export const SPEAKING_WPM = 130

export interface TextStats {
  words: number
  characters: number
  charactersNoSpaces: number
  sentences: number
  paragraphs: number
  /** Detik. */
  readingSeconds: number
  speakingSeconds: number
}

export const EMPTY_STATS: TextStats = {
  words: 0,
  characters: 0,
  charactersNoSpaces: 0,
  sentences: 0,
  paragraphs: 0,
  readingSeconds: 0,
  speakingSeconds: 0,
}

// Tanpa lookbehind (?<!) agar tetap jalan di Safari iPhone versi lama.
const DECIMAL_DOT = /(\d)\.(?=\d)/g
const SENTENCE_END = /[.!?]+/
const HAS_CONTENT = /[\p{L}\p{N}]/u

export function countWords(text: string): number {
  const t = text.trim()
  return t === '' ? 0 : t.split(/\s+/).length
}

export function countSentences(text: string): number {
  if (text.trim() === '') return 0
  return text
    .replace(DECIMAL_DOT, '$1_')
    .split(SENTENCE_END).filter((s) => HAS_CONTENT.test(s)).length
}

export function countParagraphs(text: string): number {
  if (text.trim() === '') return 0
  return text.split(/\r?\n/).filter((line) => line.trim() !== '').length
}

const secondsFor = (words: number, wpm: number) => Math.ceil((words / wpm) * 60)

/** Menghitung statistik teks. Teks kosong/null/undefined memberi nol semua. */
export function analyzeText(raw: string | null | undefined): TextStats {
  const text = raw ?? ''
  if (text.length > MAX_CHARACTERS) throw new RangeError('Teks melebihi 200.000 karakter.')
  if (text.trim() === '') return { ...EMPTY_STATS, characters: text.length }
  const words = countWords(text)
  return {
    words,
    characters: text.length,
    charactersNoSpaces: text.replace(/\s/g, '').length,
    sentences: countSentences(text),
    paragraphs: countParagraphs(text),
    readingSeconds: secondsFor(words, READING_WPM),
    speakingSeconds: secondsFor(words, SPEAKING_WPM),
  }
}

export type TextValidation = { ok: true; text: string } | { ok: false; error: string }

/** Memeriksa panjang teks. Kosong tetap sah (hasilnya nol). */
export function validateText(raw: string | null | undefined): TextValidation {
  const text = raw ?? ''
  if (text.length > MAX_CHARACTERS) {
    return {
      ok: false,
      error: `Teks terlalu panjang: ${formatNumber(text.length, 0)} karakter. Maksimal ${formatNumber(MAX_CHARACTERS, 0)} karakter agar tetap ringan di HP. Hapus sebagian teks.`,
    }
  }
  return { ok: true, text }
}

/** Format durasi: 0 → "0 detik", 15 → "15 detik", 90 → "1 menit 30 detik", 120 → "2 menit". */
export function formatDuration(totalSeconds: number): string {
  const s = Number.isFinite(totalSeconds) && totalSeconds > 0 ? Math.ceil(totalSeconds) : 0
  const minutes = Math.floor(s / 60)
  const seconds = s % 60
  if (minutes === 0) return `${seconds} detik`
  const m = `${formatNumber(minutes, 0)} menit`
  return seconds === 0 ? m : `${m} ${seconds} detik`
}
