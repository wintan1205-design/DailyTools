import { checkDecimal } from '@/lib/fieldCheck'
import { findGrade } from '@/lib/grades'
import { formatNumber, parseDecimalInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Nilai Akhir (murni, tanpa tampilan) agar mudah diuji.
 *
 *   Kontribusi komponen = Nilai × (Bobot ÷ 100)
 *   Nilai Akhir         = Σ Kontribusi komponen
 *
 * Syarat: total bobot semua komponen = 100% (toleransi ±0,001 untuk galat komputer).
 * Nilai huruf memakai skala umum: A ≥ 85, B ≥ 70, C ≥ 55, D ≥ 40, E < 40 (referensi).
 */

export const MAX_COMPONENTS = 15
export const DEFAULT_COMPONENT_NAMES = ['Tugas', 'UTS', 'UAS'] as const
export const MAX_COMPONENT_NAME = 40
export const WEIGHT_TOLERANCE = 0.001

export interface ComponentEntry {
  name: string
  score: number
  weight: number
}

export interface ComponentLine extends ComponentEntry {
  /** Nilai × Bobot ÷ 100, 2 desimal. */
  contribution: number
}

export interface FinalScoreResult {
  /** Nilai akhir skala 100, 2 desimal. */
  finalScore: number
  letter: string
  weight: number
  predicate: string
  lines: ComponentLine[]
}

/** Menghitung nilai akhir dari komponen yang sudah pasti sah (total bobot 100%). */
export function calculateFinalScore(components: ComponentEntry[]): FinalScoreResult {
  if (components.length < 1 || components.length > MAX_COMPONENTS) {
    throw new RangeError(`Jumlah komponen harus 1–${MAX_COMPONENTS}.`)
  }
  let total = 0
  let weights = 0
  const lines = components.map((c, i) => {
    if (!(c.score >= 0 && c.score <= 100)) throw new RangeError(`Nilai komponen ${i + 1} harus 0–100.`)
    if (!(c.weight > 0 && c.weight <= 100)) throw new RangeError(`Bobot komponen ${i + 1} harus lebih dari 0 sampai 100.`)
    const contribution = (c.score * c.weight) / 100
    total += contribution
    weights += c.weight
    return { ...c, contribution: roundTo(contribution, 2) }
  })
  if (Math.abs(roundTo(weights, 6) - 100) > WEIGHT_TOLERANCE + 1e-9) throw new RangeError('Total bobot harus 100%.')
  // Total bobot boleh 99,999–100,001 sehingga hasil bisa sedikit di atas 100: dibatasi 0–100.
  const finalScore = Math.min(100, Math.max(0, roundTo(total, 2)))
  const grade = findGrade(finalScore, 'umum')
  return { finalScore, letter: grade.letter, weight: grade.weight, predicate: grade.predicate, lines }
}

/**
 * Total bobot dari isian saat ini, untuk indikator "Total bobot saat ini".
 * Kolom kosong atau tidak sah dihitung 0. Hasil 3 desimal.
 */
export function sumWeights(rows: ({ weight?: string | null } | null | undefined)[] | null | undefined): number {
  let sum = 0
  for (const r of rows ?? []) {
    const p = parseDecimalInput(r?.weight ?? '')
    if (p.status === 'ok' && Number.isFinite(p.value)) sum += p.value
  }
  return roundTo(sum, 3)
}

/** Kalimat status total bobot: "pas 100%", "kurang 10%", atau "lebih 5%". */
export function weightStatus(total: number): { ok: boolean; text: string } {
  const diff = roundTo(total - 100, 3)
  if (Math.abs(diff) <= WEIGHT_TOLERANCE + 1e-9) return { ok: true, text: 'sudah 100%' }
  const amount = `${formatNumber(Math.abs(diff), 3)}%`
  return { ok: false, text: diff < 0 ? `kurang ${amount} dari 100%` : `lebih ${amount} dari 100%` }
}

// ── Validasi input form ─────────────────────────────────────

export interface ComponentRowInput {
  name?: string | null
  score?: string | null
  weight?: string | null
}
export interface ComponentRowErrors {
  name?: string
  score?: string
  weight?: string
}

export type ComponentValidation =
  | { ok: true; components: ComponentEntry[] }
  | { ok: false; rowErrors: ComponentRowErrors[]; formError?: string }

/** Memeriksa daftar komponen dari form. Input boleh null/undefined (dianggap kosong). */
export function validateComponentRows(rows: ComponentRowInput[] | null | undefined): ComponentValidation {
  const list = rows ?? []
  if (list.length < 1) return { ok: false, rowErrors: [], formError: 'Tambahkan minimal 1 komponen penilaian.' }
  if (list.length > MAX_COMPONENTS) {
    return { ok: false, rowErrors: [], formError: `Maksimal ${MAX_COMPONENTS} komponen penilaian.` }
  }
  const components: ComponentEntry[] = []
  const rowErrors: ComponentRowErrors[] = []
  let failed = false
  list.forEach((row, i) => {
    const n = i + 1
    const name = (row?.name ?? '').trim()
    const label = name ? `"${name}"` : `komponen ${n}`
    const errors: ComponentRowErrors = {}
    if (name.length > MAX_COMPONENT_NAME) errors.name = `Nama komponen maksimal ${MAX_COMPONENT_NAME} karakter.`
    const score = checkDecimal(row?.score, { label: `Nilai ${label}`, min: 0, max: 100, maxDecimals: 2, example: '85,5' })
    const weight = checkDecimal(row?.weight, {
      label: `Bobot ${label}`,
      min: 0,
      minExclusive: true,
      max: 100,
      maxDecimals: 3,
      example: '30',
      suffix: '%',
    })
    if (score.error) errors.score = score.error
    if (weight.error) errors.weight = weight.error
    rowErrors.push(errors)
    if (Object.keys(errors).length > 0 || score.value === undefined || weight.value === undefined) failed = true
    else components.push({ name, score: score.value, weight: weight.value })
  })
  if (failed) return { ok: false, rowErrors }

  const status = weightStatus(sumWeights(list))
  if (!status.ok) {
    return {
      ok: false,
      rowErrors,
      formError: `Total bobot harus tepat 100%. Saat ini ${formatNumber(sumWeights(list), 3)}%, ${status.text}.`,
    }
  }
  return { ok: true, components }
}
