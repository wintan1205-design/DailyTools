import { decimalPlaces, type FieldCheck } from '@/lib/fieldCheck'
import { formatNumber, roundTo, type ParsedNumber } from '@/lib/format'

/**
 * Logika Kalkulator Persentase Nilai (murni, tanpa tampilan) agar mudah diuji.
 *
 * Mode "persentase": Persentase  = Skor diperoleh ÷ Skor maksimal × 100
 * Mode "target":     Skor minimal = Skor maksimal × Target persentase ÷ 100
 */

export const MAX_SCORE = 1_000_000
export const SCORE_DECIMALS = 2

export type ScoreMode = 'persentase' | 'target'

export const MODE_LABEL: Record<ScoreMode, string> = {
  persentase: 'Hitung Persentase Nilai',
  target: 'Target Skor Minimal',
}

export interface PercentageResult {
  mode: 'persentase'
  obtained: number
  max: number
  /** Persentase nilai, 2 desimal. */
  percent: number
  /** Selisih poin ke nilai sempurna (skor maksimal − skor diperoleh). */
  gapToPerfect: number
}

export interface TargetResult {
  mode: 'target'
  max: number
  target: number
  /** Skor minimal eksak, 2 desimal. */
  minimumScore: number
  /** Saran skor bulat (dibulatkan ke atas). Null jika pembulatan melewati skor maksimal. */
  roundedUp: number | null
  /** Skor maksimal − skor minimal eksak. */
  gapFromMax: number
}

function assertMax(max: number) {
  if (!(max > 0 && max <= MAX_SCORE)) throw new RangeError('Skor maksimal harus lebih dari 0 dan maksimal 1.000.000.')
}

/** Mode A: persentase dari skor yang sudah pasti sah (0 ≤ diperoleh ≤ maksimal). */
export function calculateScorePercentage(obtained: number, max: number): PercentageResult {
  assertMax(max)
  if (!(obtained >= 0 && obtained <= max)) throw new RangeError('Skor diperoleh harus 0 sampai skor maksimal.')
  return {
    mode: 'persentase',
    obtained,
    max,
    percent: roundTo((obtained / max) * 100, 2),
    gapToPerfect: roundTo(max - obtained, 2),
  }
}

/** Mode B: skor minimal untuk mencapai target persentase (0 < target ≤ 100). */
export function calculateMinimumScore(max: number, target: number): TargetResult {
  assertMax(max)
  if (!(target > 0 && target <= 100)) throw new RangeError('Target persentase harus lebih dari 0% sampai 100%.')
  // Dibulatkan 6 desimal dulu agar galat komputer (misalnya 35,000000000000004) tidak membuat pembulatan ke atas salah.
  const exact = roundTo((max * target) / 100, 6)
  const up = Math.ceil(exact)
  return {
    mode: 'target',
    max,
    target,
    minimumScore: roundTo(exact, 2),
    roundedUp: up <= max ? up : null,
    gapFromMax: roundTo(max - exact, 2),
  }
}

/**
 * Membaca skor yang boleh desimal dan boleh memakai titik ribuan.
 * - Koma = desimal: "42,5", "1.250,5".
 * - Titik dengan kelompok 3 angka = ribuan: "1.000" → 1000.
 * - Titik lain dianggap desimal (gaya keyboard HP): "42.5" → 42,5.
 */
export function parseScoreInput(raw: string): ParsedNumber {
  const text = raw.replace(/\s+/g, '').replace(/%$/, '')
  if (text === '') return { status: 'empty' }
  let normalized: string | null = null
  if (text.includes(',')) {
    if (/^-?(\d{1,3}(\.\d{3})+|\d+)?,\d+$/.test(text)) normalized = text.replace(/\./g, '').replace(',', '.')
  } else if (/^-?\d{1,3}(\.\d{3})+$/.test(text)) {
    normalized = text.replace(/\./g, '')
  } else if (/^-?(\d+(\.\d+)?|\.\d+)$/.test(text)) {
    normalized = text
  }
  if (normalized === null) return { status: 'invalid' }
  const value = Number(normalized)
  if (!Number.isFinite(value)) return { status: 'invalid' }
  return { status: 'ok', value: Object.is(value, -0) ? 0 : value }
}

/** Jumlah desimal pada skor (titik ribuan tidak dihitung). */
function scoreDecimals(raw: string): number {
  const text = raw.replace(/\s+/g, '')
  if (text.includes(',')) return text.length - text.indexOf(',') - 1
  if (/^-?\d{1,3}(\.\d{3})+$/.test(text)) return 0
  return decimalPlaces(text)
}

function checkScore(raw: string | null | undefined, label: string, allowZero: boolean): FieldCheck {
  const text = raw ?? ''
  const p = parseScoreInput(text)
  if (p.status === 'empty') return { error: `Masukkan ${label.toLowerCase()}.` }
  if (p.status === 'invalid') return { error: `${label} hanya boleh berisi angka, contoh: 42 atau 42,5.` }
  if (p.value < 0) return { error: `${label} tidak boleh negatif.` }
  if (p.value === 0 && !allowZero) return { error: `${label} harus lebih dari 0.` }
  if (p.value > MAX_SCORE) return { error: `${label} terlalu besar. Maksimal 1.000.000.` }
  if (scoreDecimals(text) > SCORE_DECIMALS) return { error: `${label} maksimal 2 angka di belakang koma.` }
  return { value: p.value }
}

function checkTarget(raw: string | null | undefined): FieldCheck {
  const text = raw ?? ''
  const p = parseScoreInput(text)
  const label = 'Target persentase'
  if (p.status === 'empty') return { error: 'Masukkan target persentase, contoh: 75.' }
  if (p.status === 'invalid') return { error: `${label} hanya boleh berisi angka, contoh: 75 atau 62,5.` }
  if (p.value < 0) return { error: `${label} tidak boleh negatif.` }
  if (p.value === 0) return { error: `${label} harus lebih dari 0%.` }
  if (p.value > 100) return { error: `${label} maksimal 100%.` }
  if (scoreDecimals(text) > 2) return { error: `${label} maksimal 2 angka di belakang koma.` }
  return { value: p.value }
}

export interface ScoreInput {
  obtained: string
  max: string
  target: string
}
export type ScoreRawInput = { [K in keyof ScoreInput]?: string | null }
export type ScoreErrors = Partial<Record<keyof ScoreInput, string>>

export type ScoreValidation =
  | { ok: true; mode: 'persentase'; obtained: number; max: number }
  | { ok: true; mode: 'target'; max: number; target: number }
  | { ok: false; errors: ScoreErrors }

/** Memeriksa input sesuai mode. Kolom mode lain diabaikan. Input boleh null/undefined. */
export function validateScoreInput(input: ScoreRawInput | null | undefined, mode: ScoreMode): ScoreValidation {
  const i = input ?? {}
  const max = checkScore(i.max, 'Skor maksimal', false)
  const errors: ScoreErrors = {}
  if (max.error) errors.max = max.error

  if (mode === 'persentase') {
    const obtained = checkScore(i.obtained, 'Skor diperoleh', true)
    if (obtained.error) errors.obtained = obtained.error
    if (obtained.value === undefined || max.value === undefined) return { ok: false, errors }
    if (obtained.value > max.value) {
      return {
        ok: false,
        errors: {
          obtained: `Skor diperoleh (${formatNumber(obtained.value, 2)}) tidak boleh melebihi skor maksimal (${formatNumber(max.value, 2)}).`,
        },
      }
    }
    return { ok: true, mode, obtained: obtained.value, max: max.value }
  }

  const target = checkTarget(i.target)
  if (target.error) errors.target = target.error
  if (target.value === undefined || max.value === undefined) return { ok: false, errors }
  return { ok: true, mode, max: max.value, target: target.value }
}
