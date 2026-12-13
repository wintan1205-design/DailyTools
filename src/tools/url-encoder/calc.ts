import { checkCodecInput, type CodecResult } from '@/lib/codec'

/**
 * Logika URL Encoder / Decoder (murni, tanpa tampilan) agar mudah diuji.
 *
 *   Encode = encodeURIComponent(teks): semua karakter selain A–Z a–z 0–9 - _ . ! ~ * ' ( )
 *            diubah menjadi %XX (byte UTF-8), misalnya spasi → %20, & → %26, é → %C3%A9.
 *   Decode = decodeURIComponent(teks): kebalikannya. Urutan % yang rusak (misalnya %ZZ atau
 *            %E0%A4%A) ditolak dengan pesan yang jelas, bukan membuat halaman error.
 */

export type UrlMode = 'encode' | 'decode'

export function encodeUrl(text: string): CodecResult {
  try {
    return { ok: true, output: encodeURIComponent(text) }
  } catch {
    // Hanya terjadi jika teks berisi karakter Unicode yang terpotong (setengah emoji).
    return { ok: false, error: 'Teks berisi karakter yang rusak (misalnya emoji yang terpotong) sehingga tidak bisa di-encode. Hapus karakter tersebut lalu coba lagi.' }
  }
}

/** Menunjukkan urutan % pertama yang rusak, untuk pesan error. */
export function findBrokenPercent(text: string): string | undefined {
  const m = /%(?![0-9A-Fa-f]{2})[^%]{0,2}/.exec(text)
  return m?.[0]
}

export function decodeUrl(text: string): CodecResult {
  try {
    return { ok: true, output: decodeURIComponent(text) }
  } catch {
    const bad = findBrokenPercent(text)
    return {
      ok: false,
      error: bad
        ? `Teks bukan URL encode yang sah: bagian "${bad}" tidak valid. Setelah tanda % harus ada 2 karakter heksadesimal (0–9, A–F), contoh %20.`
        : 'Teks bukan URL encode yang sah: urutan kode %XX tidak membentuk karakter yang utuh (kemungkinan terpotong). Periksa kembali teks yang ditempel.',
    }
  }
}

export function convertUrl(raw: string | null | undefined, mode: UrlMode): CodecResult {
  const check = checkCodecInput(raw)
  if (!check.ok) return check
  return mode === 'encode' ? encodeUrl(check.text) : decodeUrl(check.text)
}
