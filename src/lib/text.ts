import { formatNumber } from './format'

/**
 * Fungsi bersama untuk tools teks (kategori Text Tools).
 * Semua murni (tanpa tampilan) agar mudah diuji.
 *
 * "Karakter" di sini dihitung per code point Unicode (Array.from),
 * jadi emoji seperti 😀 dihitung 1 karakter, bukan 2.
 */

export const MAX_TEXT_CHARACTERS = 200_000

/** Pemisah baris: Windows (\r\n), Mac lama (\r), dan Linux/iPhone/Android (\n). */
export const LINE_BREAK = /\r\n|\r|\n/

/** Jumlah karakter (code point). null/undefined = 0. */
export function countCharacters(text: string | null | undefined): number {
  if (!text) return 0
  // Sama dengan Array.from(text).length, tetapi tanpa membuat array (lebih ringan untuk teks panjang).
  let n = 0
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i)
    if (c >= 0xd800 && c <= 0xdbff && i + 1 < text.length) {
      const d = text.charCodeAt(i + 1)
      if (d >= 0xdc00 && d <= 0xdfff) i++
    }
    n++
  }
  return n
}

/** Jumlah kata: potongan teks yang dipisah spasi, tab, atau Enter. */
export function countWords(text: string | null | undefined): number {
  const t = (text ?? '').trim()
  return t === '' ? 0 : t.split(/\s+/).length
}

/** Memecah teks menjadi baris. Teks kosong = tidak ada baris. */
export function splitLines(text: string | null | undefined): string[] {
  if (!text) return []
  return text.split(LINE_BREAK)
}

/** Jumlah baris. Teks kosong = 0. */
export function countLines(text: string | null | undefined): number {
  return splitLines(text).length
}

export type TextInputCheck = { ok: true; text: string } | { ok: false; error: string }

/** Pesan jika teks melebihi batas. */
export function tooLongMessage(length: number): string {
  return `Teks terlalu panjang: ${formatNumber(length, 0)} karakter. Maksimal ${formatNumber(MAX_TEXT_CHARACTERS, 0)} karakter agar tetap ringan di HP. Hapus sebagian teks.`
}

/**
 * Memeriksa isian teks.
 * - required: teks kosong atau hanya berisi spasi/Enter ditolak (untuk tools yang mengubah teks).
 * - tanpa required: kosong tetap sah (untuk penghitung, hasilnya 0).
 */
export function checkTextInput(raw: string | null | undefined, options: { required?: boolean } = {}): TextInputCheck {
  const text = typeof raw === 'string' ? raw : ''
  // Cek cepat dulu: jika jumlah unit UTF-16 di bawah batas, jumlah karakter pasti di bawah batas juga.
  if (text.length > MAX_TEXT_CHARACTERS) {
    const chars = countCharacters(text)
    if (chars > MAX_TEXT_CHARACTERS) return { ok: false, error: tooLongMessage(chars) }
  }
  if (options.required) {
    if (text === '') return { ok: false, error: 'Teks masih kosong. Ketik atau tempel teks terlebih dahulu.' }
    if (text.trim() === '') return { ok: false, error: 'Teks hanya berisi spasi atau baris kosong. Masukkan teks yang berisi huruf, angka, atau simbol.' }
  }
  return { ok: true, text }
}
