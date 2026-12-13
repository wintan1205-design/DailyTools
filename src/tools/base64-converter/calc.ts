import { checkCodecInput, type CodecResult } from '@/lib/codec'

/**
 * Logika Base64 Converter (murni, tanpa tampilan) agar mudah diuji.
 *
 *   Encode = teks → byte UTF-8 (TextEncoder) → Base64 (btoa).
 *   Decode = Base64 → byte (atob) → teks UTF-8 (TextDecoder).
 * Karena memakai UTF-8, huruf beraksen dan emoji aman (btoa saja akan error untuk karakter di luar Latin-1).
 */

export type Base64Mode = 'encode' | 'decode'

/** Diproses per potongan agar teks panjang tidak membuat browser HP kehabisan memori. */
const CHUNK = 0x8000

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = ''
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK))
  }
  return btoa(binary)
}

export function encodeBase64(text: string): CodecResult {
  // TextEncoder mengganti karakter Unicode yang rusak (setengah emoji) dengan �; tolak agar tidak diam-diam berubah.
  if (/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/.test(text)) {
    return { ok: false, error: 'Teks berisi karakter yang rusak (misalnya emoji yang terpotong). Hapus karakter tersebut lalu coba lagi.' }
  }
  return { ok: true, output: bytesToBase64(new TextEncoder().encode(text)) }
}

/**
 * Merapikan Base64 sebelum di-decode:
 * - spasi/Enter di awal, akhir, dan di tengah dibuang (Base64 dari email sering dipotong per 76 karakter);
 * - varian URL-safe (- dan _) diubah ke + dan /;
 * - tanda = di akhir yang hilang ditambahkan.
 * Mengembalikan null jika formatnya tidak sah.
 */
export function normalizeBase64(raw: string): string | null {
  let s = raw.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/')
  if (s === '' || !/^[A-Za-z0-9+/]*={0,2}$/.test(s)) return null
  const body = s.replace(/=+$/, '')
  if (body.length % 4 === 1) return null
  s = body + '='.repeat((4 - (body.length % 4)) % 4)
  // Jumlah = yang ditulis tidak boleh melebihi yang seharusnya (misalnya "QQ===").
  const written = raw.replace(/\s+/g, '').length - raw.replace(/\s+/g, '').replace(/=+$/, '').length
  if (written > 0 && body.length + written !== s.length) return null
  return s
}

export function decodeBase64(raw: string): CodecResult {
  const normalized = normalizeBase64(raw)
  if (normalized === null) {
    return {
      ok: false,
      error:
        'Teks bukan Base64 yang sah. Base64 hanya berisi huruf A–Z, a–z, angka 0–9, tanda + dan /, serta tanda = di bagian akhir. Periksa apakah ada karakter yang terpotong atau salah ketik.',
    }
  }
  let binary: string
  try {
    binary = atob(normalized)
  } catch {
    return { ok: false, error: 'Teks bukan Base64 yang sah. Periksa kembali teks yang ditempel.' }
  }
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
  try {
    return { ok: true, output: new TextDecoder('utf-8', { fatal: true }).decode(bytes) }
  } catch {
    return {
      ok: false,
      error:
        'Base64 ini sah, tetapi isinya bukan teks (kemungkinan gambar atau file lain). Tools ini hanya bisa menampilkan hasil decode berupa teks UTF-8.',
    }
  }
}

export function convertBase64(raw: string | null | undefined, mode: Base64Mode): CodecResult {
  const check = checkCodecInput(raw)
  if (!check.ok) return check
  return mode === 'encode' ? encodeBase64(check.text) : decodeBase64(check.text)
}
