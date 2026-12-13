import { checkTextInput, countCharacters, LINE_BREAK, type TextInputCheck } from '@/lib/text'

/**
 * Logika Remove Extra Spaces (murni, tanpa tampilan) agar mudah diuji.
 *
 *   Rapikan Spasi & Baris (bawaan):
 *     1. Spasi/tab di awal dan akhir setiap baris dihapus.
 *     2. Spasi/tab berurutan di tengah kalimat menjadi satu spasi.
 *     3. Baris kosong beruntun menjadi maksimal 1 baris kosong antar paragraf.
 *     4. Baris kosong di awal dan akhir teks dihapus.
 *   Hapus Semua Spasi:
 *     Semua spasi, tab, Enter, dan whitespace lain dihapus (teks menjadi rapat).
 *
 *   Karakter dihapus = Karakter awal − Karakter akhir
 */

export type SpaceMode = 'tidy' | 'remove-all'

export const SPACE_MODES: SpaceMode[] = ['tidy', 'remove-all']

export interface SpaceResult {
  text: string
  originalCharacters: number
  finalCharacters: number
  removedCharacters: number
}

// Whitespace selain Enter: spasi, tab, spasi tak terputus (NBSP), dan sejenisnya.
const INLINE_SPACE = /[^\S\r\n]+/g

export function tidySpaces(text: string): string {
  return text
    .split(LINE_BREAK)
    .map((line) => line.replace(INLINE_SPACE, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/^\n+|\n+$/g, '')
}

export function removeAllSpaces(text: string): string {
  return text.replace(/\s+/gu, '')
}

export function cleanSpaces(raw: string | null | undefined, mode: SpaceMode): SpaceResult {
  const text = raw ?? ''
  const cleaned = mode === 'remove-all' ? removeAllSpaces(text) : tidySpaces(text)
  const originalCharacters = countCharacters(text)
  const finalCharacters = countCharacters(cleaned)
  return {
    text: cleaned,
    originalCharacters,
    finalCharacters,
    removedCharacters: originalCharacters - finalCharacters,
  }
}

/** Teks wajib diisi (bukan hanya spasi), maksimal 200.000 karakter. */
export function validateSpaceInput(raw: string | null | undefined): TextInputCheck {
  return checkTextInput(raw, { required: true })
}
