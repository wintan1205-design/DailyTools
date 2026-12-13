import { formatNumber } from './format'
import { countCharacters } from './text'

/** Fungsi bersama untuk URL Encoder dan Base64 Converter. */

export const MAX_CODEC_CHARACTERS = 100_000

export type CodecInputCheck = { ok: true; text: string } | { ok: false; error: string }

/** Isian wajib diisi (bukan hanya spasi) dan maksimal 100.000 karakter. */
export function checkCodecInput(raw: string | null | undefined, max = MAX_CODEC_CHARACTERS): CodecInputCheck {
  const text = typeof raw === 'string' ? raw : ''
  if (text.length > max) {
    const chars = countCharacters(text)
    if (chars > max)
      return {
        ok: false,
        error: `Teks terlalu panjang: ${formatNumber(chars, 0)} karakter. Maksimal ${formatNumber(max, 0)} karakter agar tetap ringan di HP.`,
      }
  }
  if (text === '') return { ok: false, error: 'Kolom masih kosong. Ketik atau tempel teks terlebih dahulu.' }
  if (text.trim() === '') return { ok: false, error: 'Isian hanya berisi spasi atau baris kosong. Masukkan teks yang ingin diproses.' }
  return { ok: true, text }
}

export type CodecResult = { ok: true; output: string } | { ok: false; error: string }
