import { checkTextInput, LINE_BREAK, type TextInputCheck } from '@/lib/text'

/**
 * Logika Text Reverser (murni, tanpa tampilan) agar mudah diuji.
 *
 *   Balik Karakter     = urutan seluruh karakter dibalik ("Halo Dunia" → "ainuD olaH").
 *                        Dipecah per karakter utuh agar emoji tidak rusak: memakai Intl.Segmenter
 *                        (emoji gabungan seperti 👨‍👩‍👧 dan bendera 🇮🇩 tetap utuh) jika browser
 *                        mendukung, jika tidak memakai Array.from (per code point).
 *   Balik Urutan Kata  = urutan kata dibalik, spasi dan Enter tetap di posisinya
 *                        ("Halo Dunia" → "Dunia Halo"). Huruf di dalam kata tidak dibalik.
 *   Balik Urutan Baris = baris terakhir menjadi baris pertama, isi tiap baris tidak berubah.
 */

export type ReverseMode = 'characters' | 'words' | 'lines'

export const REVERSE_MODES: ReverseMode[] = ['characters', 'words', 'lines']

type SegmenterLike = { segment(text: string): Iterable<{ segment: string }> }

function graphemeSegmenter(): SegmenterLike | null {
  const Seg = (Intl as unknown as { Segmenter?: new (locale?: string, opts?: { granularity: string }) => SegmenterLike }).Segmenter
  return typeof Seg === 'function' ? new Seg(undefined, { granularity: 'grapheme' }) : null
}

/** Memecah teks per karakter utuh. useGraphemes=false memaksa cara cadangan (Array.from). */
export function splitCharacters(text: string, useGraphemes = true): string[] {
  const seg = useGraphemes ? graphemeSegmenter() : null
  if (seg) return Array.from(seg.segment(text), (s) => s.segment)
  return Array.from(text)
}

export function reverseCharacters(text: string, useGraphemes = true): string {
  // Enter gaya Windows (\r\n) disamakan dulu agar tidak terbalik menjadi \n\r.
  return splitCharacters(text.replace(/\r\n?/g, '\n'), useGraphemes).reverse().join('')
}

export function reverseWords(text: string): string {
  // Pecah menjadi potongan kata dan potongan spasi berselang-seling, lalu hanya urutan kata yang dibalik.
  const parts = text.split(/(\s+)/)
  const words = parts.filter((p, i) => i % 2 === 0 && p !== '').reverse()
  let w = 0
  return parts.map((p, i) => (i % 2 === 0 && p !== '' ? words[w++] : p)).join('')
}

export function reverseLines(text: string): string {
  return text.split(LINE_BREAK).reverse().join('\n')
}

/** Membalik teks sesuai mode. null/undefined dianggap teks kosong. */
export function reverseText(raw: string | null | undefined, mode: ReverseMode): string {
  const text = raw ?? ''
  if (text === '') return ''
  switch (mode) {
    case 'characters':
      return reverseCharacters(text)
    case 'words':
      return reverseWords(text)
    case 'lines':
      return reverseLines(text)
    default:
      return text
  }
}

/** Teks wajib diisi (bukan hanya spasi), maksimal 200.000 karakter. */
export function validateReverseInput(raw: string | null | undefined): TextInputCheck {
  return checkTextInput(raw, { required: true })
}
