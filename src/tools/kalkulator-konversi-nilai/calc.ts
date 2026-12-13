import { checkDecimal } from '@/lib/fieldCheck'
import { CONVERSION_SCALES, findGrade, type ConversionScale, type GradeBand } from '@/lib/grades'
import { roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Konversi Nilai (murni, tanpa tampilan) agar mudah diuji.
 * Nilai angka 0–100 dicocokkan ke tabel skala (batas bawah inklusif):
 * misalnya Skala Plus/Minus 85,00–100 = A, 80,00–84,99 = A-.
 * Skala di sini adalah referensi umum. Tiap institusi bisa punya batas sendiri.
 */

export { CONVERSION_SCALES, type ConversionScale }

export const SCALE_LABEL: Record<ConversionScale, string> = {
  'plus-minus': 'Skala Kampus Plus/Minus (A sampai E)',
  umum: 'Skala Umum 5 Tingkat (A, B, C, D, E)',
}

export interface ConversionResult {
  score: number
  scale: ConversionScale
  letter: string
  weight: number
  predicate: string
  /** "Lulus" untuk A sampai C, "Mengulang / Bersyarat" untuk D dan E. */
  status: string
  pass: boolean
  band: GradeBand
}

/** Mengonversi nilai 0–100 (sudah pasti sah) ke huruf, bobot, dan predikat. */
export function convertScore(score: number, scale: ConversionScale): ConversionResult {
  if (!(score >= 0 && score <= 100)) throw new RangeError('Nilai harus antara 0 dan 100.')
  if (!CONVERSION_SCALES[scale]) throw new RangeError('Skala tidak dikenali.')
  const band = findGrade(score, scale)
  return {
    score: roundTo(score, 2),
    scale,
    letter: band.letter,
    weight: band.weight,
    predicate: band.predicate,
    status: band.pass ? 'Lulus' : 'Mengulang / Bersyarat',
    pass: band.pass,
    band,
  }
}

export type ConversionValidation = { ok: true; score: number } | { ok: false; error: string }

/** Memeriksa nilai angka dari form. Input boleh null/undefined (dianggap kosong). */
export function validateScore(raw: string | null | undefined): ConversionValidation {
  const c = checkDecimal(raw, { label: 'Nilai angka', min: 0, max: 100, maxDecimals: 2, example: '82,5' })
  return c.value === undefined ? { ok: false, error: c.error ?? 'Masukkan nilai angka.' } : { ok: true, score: c.value }
}
