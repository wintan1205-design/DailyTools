import { checkTextInput, type TextInputCheck } from '@/lib/text'

/**
 * Logika Case Converter (murni, tanpa tampilan) agar mudah diuji.
 *
 *   UPPERCASE     = semua huruf menjadi kapital
 *   lowercase     = semua huruf menjadi huruf kecil
 *   Title Case    = huruf pertama setiap kata kapital, sisanya kecil
 *                   (kata = potongan teks yang dipisah spasi/Enter; tanda kutip atau kurung
 *                   di depan kata dilewati, jadi "(halo" → "(Halo")
 *   Sentence case = semua huruf kecil, lalu huruf pertama di awal teks dan
 *                   setelah tanda . ! ? (yang diikuti spasi/Enter) menjadi kapital
 *
 * Tanpa lookbehind (?<=) agar tetap jalan di Safari iPhone versi lama.
 */

export type CaseMode = 'upper' | 'lower' | 'title' | 'sentence'

export const CASE_MODES: CaseMode[] = ['upper', 'lower', 'title', 'sentence']

// Awal kata: awal teks atau whitespace, lalu tanda baca pembuka (bukan huruf/angka/spasi), lalu huruf pertama.
const WORD_START = /(^|\s)([^\p{L}\p{N}\s]*)(\p{L})/gu
// Awal kalimat: awal teks, atau tanda . ! ? diikuti spasi/Enter; lalu karakter non-huruf/angka; lalu huruf pertama.
const SENTENCE_START = /(^|[.!?]\s+)([^\p{L}\p{N}]*)(\p{L})/gu

export function toTitleCase(text: string): string {
  return text.toLowerCase().replace(WORD_START, (_m, before: string, punct: string, letter: string) => before + punct + letter.toUpperCase())
}

export function toSentenceCase(text: string): string {
  return text.toLowerCase().replace(SENTENCE_START, (_m, before: string, punct: string, letter: string) => before + punct + letter.toUpperCase())
}

/** Mengubah format huruf sesuai mode. null/undefined dianggap teks kosong. */
export function convertCase(raw: string | null | undefined, mode: CaseMode): string {
  const text = raw ?? ''
  switch (mode) {
    case 'upper':
      return text.toUpperCase()
    case 'lower':
      return text.toLowerCase()
    case 'title':
      return toTitleCase(text)
    case 'sentence':
      return toSentenceCase(text)
    default:
      return text
  }
}

/** Teks wajib diisi (bukan hanya spasi), maksimal 200.000 karakter. */
export function validateCaseInput(raw: string | null | undefined): TextInputCheck {
  return checkTextInput(raw, { required: true })
}
