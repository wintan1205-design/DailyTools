import { checkTextInput, countCharacters, countLines, countWords, type TextInputCheck } from '@/lib/text'

/**
 * Logika Character Counter (murni, tanpa tampilan) agar mudah diuji.
 *
 *   Total karakter     = Array.from(teks).length (emoji 😀 = 1 karakter)
 *   Tanpa spasi        = total karakter setelah semua whitespace (\s) dihapus
 *   Huruf              = karakter /\p{L}/u (a–z, A–Z, dan huruf Unicode seperti é, ñ, あ)
 *   Angka              = karakter /\p{N}/u (0–9 dan angka Unicode lain)
 *   Spasi & whitespace = karakter /\s/u (spasi, tab, Enter)
 *   Kata               = potongan teks yang dipisah whitespace
 *   Baris              = jumlah baris (0 jika teks kosong)
 */

export interface CharacterStats {
  characters: number
  charactersNoSpaces: number
  letters: number
  digits: number
  whitespace: number
  words: number
  lines: number
}

export const EMPTY_CHARACTER_STATS: CharacterStats = {
  characters: 0,
  charactersNoSpaces: 0,
  letters: 0,
  digits: 0,
  whitespace: 0,
  words: 0,
  lines: 0,
}

const count = (text: string, re: RegExp) => text.match(re)?.length ?? 0

/** Menghitung rincian karakter. Teks kosong/null/undefined = nol semua. Lebih dari 200.000 karakter = RangeError. */
export function analyzeCharacters(raw: string | null | undefined): CharacterStats {
  const check = validateCharacterText(raw)
  if (!check.ok) throw new RangeError(check.error)
  const text = check.text
  if (text === '') return { ...EMPTY_CHARACTER_STATS }
  const whitespace = count(text, /\s/gu)
  const characters = countCharacters(text)
  return {
    characters,
    charactersNoSpaces: characters - whitespace,
    letters: count(text, /\p{L}/gu),
    digits: count(text, /\p{N}/gu),
    whitespace,
    words: countWords(text),
    lines: countLines(text),
  }
}

/** Kosong tetap sah (hasilnya 0). Hanya panjang teks yang diperiksa. */
export function validateCharacterText(raw: string | null | undefined): TextInputCheck {
  return checkTextInput(raw)
}
