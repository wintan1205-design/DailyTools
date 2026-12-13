import { formatNumber, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Rata-rata (murni, tanpa tampilan) agar mudah diuji.
 *
 *   Mean   = (Σ x) ÷ n
 *   Median = data diurutkan; n ganjil → data ke-(n+1)/2,
 *            n genap → rata-rata data ke-(n/2) dan ke-(n/2 + 1)
 *
 * Aturan pemisah angka (ramah pengguna Indonesia):
 *   - Pemisah antar-angka: Enter, spasi, titik koma (;), atau koma yang diikuti spasi (", ").
 *   - Koma atau titik DI ANTARA angka tanpa spasi adalah desimal: "85,5" dan "85.5" = 85,5.
 */

export const MAX_COUNT = 1000
export const MAX_ABS_VALUE = 1_000_000_000_000
/** Angka hasil ditampilkan sampai 4 desimal. */
export const RESULT_DECIMALS = 4

export interface StatsResult {
  count: number
  sum: number
  mean: number
  median: number
  max: number
  min: number
}

/** Menghitung statistik dari daftar angka yang sudah pasti sah. */
export function calculateStats(values: number[]): StatsResult {
  if (values.length < 1 || values.length > MAX_COUNT) throw new RangeError(`Jumlah data harus 1–${MAX_COUNT}.`)
  for (const v of values) {
    if (!Number.isFinite(v) || Math.abs(v) > MAX_ABS_VALUE) throw new RangeError('Setiap angka harus antara -1 triliun dan 1 triliun.')
  }
  const sorted = [...values].sort((a, b) => a - b)
  const n = sorted.length
  const sum = sorted.reduce((s, v) => s + v, 0)
  const mid = Math.floor(n / 2)
  const median = n % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
  const r = (v: number) => roundTo(v, RESULT_DECIMALS)
  return { count: n, sum: r(sum), mean: r(sum / n), median: r(median), max: r(sorted[n - 1]), min: r(sorted[0]) }
}

/** Format hasil: sampai 4 desimal tanpa nol berlebih. 85 → "85", 85,125 → "85,125". */
export const formatStat = (v: number): string => formatNumber(v, RESULT_DECIMALS)

/** Memecah teks menjadi token angka sesuai aturan pemisah di atas. */
export function tokenize(raw: string): string[] {
  return raw
    .replace(/;/g, ' ')
    .replace(/,(?=\s|$)/g, ' ')
    .split(/\s+/)
    .filter((t) => t !== '')
}

const NUMBER_TOKEN = /^[-+]?(\d+([.,]\d+)?|[.,]\d+)$/

export type NumberListValidation =
  | { ok: true; values: number[] }
  | { ok: false; error: string; invalidTokens?: string[] }

const shorten = (t: string) => (t.length > 15 ? `${t.slice(0, 15)}…` : t)

/** Memeriksa isian daftar angka. Input boleh null/undefined (dianggap kosong). */
export function validateNumberList(raw: string | null | undefined): NumberListValidation {
  const tokens = tokenize(raw ?? '')
  if (tokens.length === 0) return { ok: false, error: 'Masukkan minimal 1 angka, contoh: 80, 85, 90.' }

  const invalid: string[] = []
  const values: number[] = []
  for (const t of tokens) {
    if (!NUMBER_TOKEN.test(t)) {
      if (!invalid.includes(t)) invalid.push(t)
      continue
    }
    const v = Number(t.replace(',', '.'))
    if (!Number.isFinite(v)) invalid.push(t)
    else values.push(Object.is(v, -0) ? 0 : v)
  }
  if (invalid.length > 0) {
    const sample = invalid.slice(0, 3).map((t) => `"${shorten(t)}"`).join(', ')
    const more = invalid.length > 3 ? ` dan ${invalid.length - 3} lainnya` : ''
    return {
      ok: false,
      invalidTokens: invalid,
      error: `Ada isian yang bukan angka: ${sample}${more}. Hapus atau perbaiki, lalu pisahkan angka dengan Enter, spasi, titik koma, atau koma + spasi.`,
    }
  }
  if (values.length > MAX_COUNT) {
    return { ok: false, error: `Terlalu banyak angka (${formatNumber(values.length, 0)}). Maksimal ${formatNumber(MAX_COUNT, 0)} angka.` }
  }
  const outOfRange = values.find((v) => Math.abs(v) > MAX_ABS_VALUE)
  if (outOfRange !== undefined) {
    return { ok: false, error: 'Ada angka di luar batas. Setiap angka harus antara -1 triliun dan 1 triliun.' }
  }
  return { ok: true, values }
}
