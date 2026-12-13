import { roundTo } from './format'

/**
 * Skala nilai yang dipakai tools Education.
 * PENTING: semua skala di sini adalah REFERENSI UMUM. Setiap kampus/sekolah
 * bisa memakai batas dan bobot yang berbeda, dan halaman tools selalu menyebutkannya.
 */

/** Pilihan nilai huruf + bobot standar untuk Kalkulator IPS. */
export const LETTER_WEIGHTS = [
  { letter: 'A', weight: 4 },
  { letter: 'A-', weight: 3.75 },
  { letter: 'B+', weight: 3.5 },
  { letter: 'B', weight: 3 },
  { letter: 'B-', weight: 2.75 },
  { letter: 'C+', weight: 2.5 },
  { letter: 'C', weight: 2 },
  { letter: 'D', weight: 1 },
  { letter: 'E', weight: 0 },
] as const

export type Letter = (typeof LETTER_WEIGHTS)[number]['letter']

export const LETTER_WEIGHT_MAP: Record<Letter, number> = Object.fromEntries(
  LETTER_WEIGHTS.map((l) => [l.letter, l.weight]),
) as Record<Letter, number>

export interface GradeBand {
  /** Batas bawah nilai angka (inklusif), skala 0–100. */
  min: number
  /** Batas atas yang ditampilkan di tabel, misalnya 84,99. */
  maxLabel: number
  letter: string
  weight: number
  predicate: string
  /** true untuk A sampai C (lulus), false untuk D dan E. */
  pass: boolean
}

export type ConversionScale = 'plus-minus' | 'umum'

/** Skala konversi nilai angka → huruf, diurutkan dari batas tertinggi. */
export const CONVERSION_SCALES: Record<ConversionScale, GradeBand[]> = {
  'plus-minus': [
    { min: 85, maxLabel: 100, letter: 'A', weight: 4, predicate: 'Sangat Baik', pass: true },
    { min: 80, maxLabel: 84.99, letter: 'A-', weight: 3.75, predicate: 'Sangat Baik', pass: true },
    { min: 75, maxLabel: 79.99, letter: 'B+', weight: 3.5, predicate: 'Baik', pass: true },
    { min: 70, maxLabel: 74.99, letter: 'B', weight: 3, predicate: 'Baik', pass: true },
    { min: 65, maxLabel: 69.99, letter: 'B-', weight: 2.75, predicate: 'Cukup Baik', pass: true },
    { min: 60, maxLabel: 64.99, letter: 'C+', weight: 2.5, predicate: 'Cukup', pass: true },
    { min: 55, maxLabel: 59.99, letter: 'C', weight: 2, predicate: 'Cukup', pass: true },
    { min: 40, maxLabel: 54.99, letter: 'D', weight: 1, predicate: 'Kurang', pass: false },
    { min: 0, maxLabel: 39.99, letter: 'E', weight: 0, predicate: 'Gagal', pass: false },
  ],
  umum: [
    { min: 85, maxLabel: 100, letter: 'A', weight: 4, predicate: 'Sangat Baik', pass: true },
    { min: 70, maxLabel: 84.99, letter: 'B', weight: 3, predicate: 'Baik', pass: true },
    { min: 55, maxLabel: 69.99, letter: 'C', weight: 2, predicate: 'Cukup', pass: true },
    { min: 40, maxLabel: 54.99, letter: 'D', weight: 1, predicate: 'Kurang', pass: false },
    { min: 0, maxLabel: 39.99, letter: 'E', weight: 0, predicate: 'Gagal', pass: false },
  ],
}

/**
 * Mencari grade untuk nilai 0–100. Nilai dibulatkan dulu ke 2 desimal agar
 * grade selalu cocok dengan angka yang tampil (84,995 tampil 85,00 → A).
 */
export function findGrade(score: number, scale: ConversionScale): GradeBand {
  if (!(score >= 0 && score <= 100)) throw new RangeError('Nilai harus antara 0 dan 100.')
  const s = roundTo(score, 2)
  const bands = CONVERSION_SCALES[scale]
  return bands.find((b) => s >= b.min) ?? bands[bands.length - 1]
}

/** Predikat kelulusan umum berdasarkan IPK (referensi, aturan tiap kampus bisa berbeda). */
export const GPA_PREDICATES = [
  { min: 3.51, label: 'Dengan Pujian (Cum Laude)', range: '3,51–4,00' },
  { min: 3.01, label: 'Sangat Memuaskan', range: '3,01–3,50' },
  { min: 2.76, label: 'Memuaskan', range: '2,76–3,00' },
  { min: 2.0, label: 'Cukup', range: '2,00–2,75' },
  { min: 0, label: 'Kurang', range: '< 2,00' },
] as const

/** Predikat untuk IPK (sudah dibulatkan 2 desimal seperti yang tampil di layar). */
export function gpaPredicate(gpa: number): string {
  const g = roundTo(gpa, 2)
  return (GPA_PREDICATES.find((p) => g >= p.min) ?? GPA_PREDICATES[GPA_PREDICATES.length - 1]).label
}

/** Format IPK/IPS selalu 2 desimal: 3.6571 → "3,66", 4 → "4,00". */
export function formatGpa(value: number): string {
  return new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(roundTo(value, 2))
}

/** Format angka dengan tepat 2 desimal: 153.6 → "153,60". */
export const formatFixed2 = formatGpa
