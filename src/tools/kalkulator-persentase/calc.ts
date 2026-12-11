import { parseDecimalInput, parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Persentase (murni, tanpa tampilan) agar mudah diuji.
 *
 * Tiga mode:
 *   1. Nilai dari persentase   : Hasil = Nilai × Persentase / 100
 *   2. Persentase dari nilai   : Persentase = Nilai bagian / Nilai total × 100   (total ≠ 0)
 *   3. Perubahan persentase    : Perubahan = (Nilai baru − Nilai awal) / Nilai awal × 100   (awal ≠ 0)
 *
 * Nominal memakai Rupiah (bilangan bulat, tidak boleh negatif).
 * Hasil nominal dibulatkan ke 2 desimal (sen), hasil persen ke 2 desimal.
 */

/** Batas nominal yang diterima: Rp1 triliun (sama dengan Kalkulator Diskon). */
export const MAX_AMOUNT = 1_000_000_000_000
/** Batas persentase pada mode 1. Lebih dari 100% boleh (misalnya 150% dari nilai). */
export const MAX_PERCENT = 1_000_000

export type PercentMode = 'nilai-dari-persen' | 'persen-dari-nilai' | 'perubahan'

// ---------- Rumus ----------

export interface PercentOfResult {
  percent: number
  value: number
  /** Nilai × persentase / 100. */
  result: number
  /** Nilai setelah ditambah persentase tersebut. */
  increased: number
  /** Nilai setelah dikurangi persentase tersebut. */
  decreased: number
}

/** Mode 1: berapa X% dari sebuah nilai. Contoh: 20% dari 150.000 = 30.000. */
export function calculatePercentOf(percent: number, value: number): PercentOfResult {
  const result = roundTo((value * percent) / 100, 2)
  return {
    percent,
    value,
    result,
    increased: roundTo(value + result, 2),
    decreased: roundTo(value - result, 2),
  }
}

export interface ShareResult {
  part: number
  total: number
  /** Nilai bagian / nilai total × 100, dibulatkan 2 desimal. */
  percent: number
  /** Selisih total dengan bagian (bisa negatif jika bagian lebih besar dari total). */
  remainder: number
}

/** Mode 2: nilai bagian itu berapa persen dari nilai total. Contoh: 30.000 dari 150.000 = 20%. */
export function calculateShare(part: number, total: number): ShareResult {
  if (total === 0) throw new RangeError('Nilai total tidak boleh nol.')
  return {
    part,
    total,
    percent: roundTo((part / total) * 100, 2),
    remainder: roundTo(total - part, 2),
  }
}

export type ChangeDirection = 'naik' | 'turun' | 'tetap'

export interface ChangeResult {
  initial: number
  final: number
  /** Nilai baru − nilai awal (negatif berarti turun). */
  difference: number
  /** Perubahan dalam persen, bertanda: positif = naik, negatif = turun. */
  percent: number
  direction: ChangeDirection
}

/** Mode 3: perubahan persentase. Contoh: 100.000 → 125.000 = naik 25%. */
export function calculateChange(initial: number, final: number): ChangeResult {
  if (initial === 0) throw new RangeError('Nilai awal tidak boleh nol.')
  const difference = roundTo(final - initial, 2)
  // Dibagi dengan nilai mutlak agar arah tetap benar walau nilai awal negatif.
  const percent = roundTo((difference / Math.abs(initial)) * 100, 2)
  const direction: ChangeDirection = difference > 0 ? 'naik' : difference < 0 ? 'turun' : 'tetap'
  return { initial, final, difference, percent, direction }
}

// ---------- Validasi input form ----------

type Validation<F extends string, V> = { ok: true; values: V } | { ok: false; errors: Partial<Record<F, string>> }

interface MoneyRule {
  /** Nama kolom dalam kalimat, misalnya "nilai total". */
  name: string
  /** Contoh angka untuk pesan error. */
  example: string
  /** Jika false, angka 0 ditolak (dipakai untuk pembagi). */
  allowZero: boolean
  zeroMessage?: string
}

function checkMoney(raw: string, rule: MoneyRule): { error: string } | { value: number } {
  const parsed = parseRupiahInput(raw)
  if (parsed.status === 'empty') return { error: `Masukkan ${rule.name}.` }
  if (parsed.status === 'invalid')
    return { error: `${capitalize(rule.name)} hanya boleh berisi angka, contoh: ${rule.example}.` }
  if (parsed.value < 0) return { error: `${capitalize(rule.name)} tidak boleh negatif.` }
  if (parsed.value === 0 && !rule.allowZero)
    return { error: rule.zeroMessage ?? `${capitalize(rule.name)} tidak boleh nol.` }
  if (parsed.value > MAX_AMOUNT) return { error: `${capitalize(rule.name)} terlalu besar. Maksimal Rp1 triliun.` }
  return { value: parsed.value }
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** Menyusun hasil validasi dari pemeriksaan per kolom. */
function collect<F extends string>(checks: Record<F, { error: string } | { value: number }>) {
  const errors: Partial<Record<F, string>> = {}
  const values = {} as Record<F, number>
  for (const key of Object.keys(checks) as F[]) {
    const c = checks[key]
    if ('error' in c) errors[key] = c.error
    else values[key] = c.value
  }
  return Object.keys(errors).length > 0
    ? ({ ok: false, errors } as const)
    : ({ ok: true, values } as const)
}

// Mode 1
export interface PercentOfInput {
  percent: string
  value: string
}
export type PercentOfValidation = Validation<keyof PercentOfInput, Record<keyof PercentOfInput, number>>

export function validatePercentOfInput(input: PercentOfInput): PercentOfValidation {
  const p = parseDecimalInput(input.percent)
  const percent: { error: string } | { value: number } =
    p.status === 'empty'
      ? { error: 'Masukkan persentase.' }
      : p.status === 'invalid'
        ? { error: 'Persentase hanya boleh berisi angka, contoh: 20 atau 12,5.' }
        : p.value < 0
          ? { error: 'Persentase tidak boleh negatif.' }
          : p.value > MAX_PERCENT
            ? { error: 'Persentase terlalu besar. Maksimal 1.000.000%.' }
            : { value: p.value }
  return collect({
    percent,
    value: checkMoney(input.value, { name: 'nilai', example: '150.000', allowZero: true }),
  })
}

// Mode 2
export interface ShareInput {
  part: string
  total: string
}
export type ShareValidation = Validation<keyof ShareInput, Record<keyof ShareInput, number>>

export function validateShareInput(input: ShareInput): ShareValidation {
  return collect({
    part: checkMoney(input.part, { name: 'nilai bagian', example: '30.000', allowZero: true }),
    total: checkMoney(input.total, {
      name: 'nilai total',
      example: '150.000',
      allowZero: false,
      zeroMessage: 'Nilai total tidak boleh nol, karena angka tidak bisa dibagi nol.',
    }),
  })
}

// Mode 3
export interface ChangeInput {
  initial: string
  final: string
}
export type ChangeValidation = Validation<keyof ChangeInput, Record<keyof ChangeInput, number>>

export function validateChangeInput(input: ChangeInput): ChangeValidation {
  return collect({
    initial: checkMoney(input.initial, {
      name: 'nilai awal',
      example: '100.000',
      allowZero: false,
      zeroMessage: 'Nilai awal tidak boleh nol, karena perubahan persen dihitung dengan membagi nilai awal.',
    }),
    final: checkMoney(input.final, { name: 'nilai baru', example: '125.000', allowZero: true }),
  })
}
