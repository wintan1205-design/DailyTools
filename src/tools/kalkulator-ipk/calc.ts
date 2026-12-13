import { checkDecimal, checkInteger } from '@/lib/fieldCheck'
import { gpaPredicate } from '@/lib/grades'
import { roundTo } from '@/lib/format'

/**
 * Logika Kalkulator IPK (murni, tanpa tampilan) agar mudah diuji.
 *
 * Mode "semester" (dari daftar IPS tiap semester):
 *   Total Mutu = Σ (IPS_i × SKS_i)
 *   Total SKS  = Σ SKS_i
 *   IPK        = Total Mutu ÷ Total SKS
 *
 * Mode "gabung" (IPK lama + semester baru):
 *   Total Mutu = (IPK lama × SKS lama) + (IPS baru × SKS baru)
 *   Total SKS  = SKS lama + SKS baru
 *   IPK        = Total Mutu ÷ Total SKS
 */

export const MAX_SEMESTERS = 14
export const DEFAULT_SEMESTERS = 2
export const MAX_SKS_PER_SEMESTER = 40
export const MAX_PREVIOUS_SKS = 300
export const MAX_GPA = 4

export type GpaMode = 'semester' | 'gabung'

export const MODE_LABEL: Record<GpaMode, string> = {
  semester: 'Dari Daftar Semester',
  gabung: 'Gabung IPK Sebelumnya',
}

export interface GpaResult {
  mode: GpaMode
  /** IPK dibulatkan 2 desimal. */
  gpa: number
  totalSks: number
  /** Total bobot mutu, 2 desimal. */
  totalPoints: number
  /** Predikat kelulusan umum (referensi). */
  predicate: string
}

function finish(mode: GpaMode, points: number, sks: number): GpaResult {
  const gpa = roundTo(points / sks, 2)
  return { mode, gpa, totalSks: sks, totalPoints: roundTo(points, 2), predicate: gpaPredicate(gpa) }
}

function assertGpa(v: number, name: string) {
  if (!(v >= 0 && v <= MAX_GPA)) throw new RangeError(`${name} harus antara 0,00 dan 4,00.`)
}
function assertSks(v: number, max: number, name: string) {
  if (!Number.isInteger(v) || v < 1 || v > max) throw new RangeError(`${name} harus bilangan bulat 1–${max}.`)
}

export interface SemesterEntry {
  sks: number
  ips: number
}

/** IPK dari daftar semester yang sudah pasti sah. */
export function calculateGpaFromSemesters(semesters: SemesterEntry[]): GpaResult {
  if (semesters.length < 1 || semesters.length > MAX_SEMESTERS) {
    throw new RangeError(`Jumlah semester harus 1–${MAX_SEMESTERS}.`)
  }
  let points = 0
  let sks = 0
  semesters.forEach((s, i) => {
    assertSks(s.sks, MAX_SKS_PER_SEMESTER, `SKS semester ${i + 1}`)
    assertGpa(s.ips, `IPS semester ${i + 1}`)
    points += s.ips * s.sks
    sks += s.sks
  })
  return finish('semester', points, sks)
}

/** IPK baru dari IPK lama + satu semester baru (angka sudah pasti sah). */
export function calculateCombinedGpa(prevGpa: number, prevSks: number, newIps: number, newSks: number): GpaResult {
  assertGpa(prevGpa, 'IPK sebelumnya')
  assertSks(prevSks, MAX_PREVIOUS_SKS, 'Total SKS sebelumnya')
  assertGpa(newIps, 'IPS semester baru')
  assertSks(newSks, MAX_SKS_PER_SEMESTER, 'SKS semester baru')
  return finish('gabung', prevGpa * prevSks + newIps * newSks, prevSks + newSks)
}

// ── Validasi input form ─────────────────────────────────────

const gpaRule = (label: string) => ({ label, min: 0, max: MAX_GPA, maxDecimals: 2, example: '3,75' })

export interface SemesterRowInput {
  sks?: string | null
  ips?: string | null
}
export interface SemesterRowErrors {
  sks?: string
  ips?: string
}

export type SemesterValidation =
  | { ok: true; semesters: SemesterEntry[] }
  | { ok: false; rowErrors: SemesterRowErrors[]; formError?: string }

/** Memeriksa daftar semester dari form. Input boleh null/undefined (dianggap kosong). */
export function validateSemesterRows(rows: SemesterRowInput[] | null | undefined): SemesterValidation {
  const list = rows ?? []
  if (list.length < 1) return { ok: false, rowErrors: [], formError: 'Tambahkan minimal 1 semester.' }
  if (list.length > MAX_SEMESTERS) {
    return { ok: false, rowErrors: [], formError: `Maksimal ${MAX_SEMESTERS} semester.` }
  }
  const semesters: SemesterEntry[] = []
  const rowErrors: SemesterRowErrors[] = []
  let failed = false
  list.forEach((row, i) => {
    const n = i + 1
    const sks = checkInteger(row?.sks, { label: `SKS semester ${n}`, min: 1, max: MAX_SKS_PER_SEMESTER, unit: 'SKS' })
    const ips = checkDecimal(row?.ips, gpaRule(`IPS semester ${n}`))
    rowErrors.push({ sks: sks.error, ips: ips.error })
    if (sks.value === undefined || ips.value === undefined) failed = true
    else semesters.push({ sks: sks.value, ips: ips.value })
  })
  return failed ? { ok: false, rowErrors } : { ok: true, semesters }
}

export interface CombinedInput {
  prevGpa: string
  prevSks: string
  newIps: string
  newSks: string
}
export type CombinedRawInput = { [K in keyof CombinedInput]?: string | null }
export type CombinedErrors = Partial<Record<keyof CombinedInput, string>>

export type CombinedValidation =
  | { ok: true; prevGpa: number; prevSks: number; newIps: number; newSks: number }
  | { ok: false; errors: CombinedErrors }

/** Memeriksa input mode "Gabung IPK Sebelumnya". */
export function validateCombinedInput(input: CombinedRawInput | null | undefined): CombinedValidation {
  const i = input ?? {}
  const prevGpa = checkDecimal(i.prevGpa, gpaRule('IPK sebelumnya'))
  const prevSks = checkInteger(i.prevSks, { label: 'Total SKS sebelumnya', min: 1, max: MAX_PREVIOUS_SKS, unit: 'SKS' })
  const newIps = checkDecimal(i.newIps, gpaRule('IPS semester baru'))
  const newSks = checkInteger(i.newSks, { label: 'SKS semester baru', min: 1, max: MAX_SKS_PER_SEMESTER, unit: 'SKS' })
  const errors: CombinedErrors = {}
  if (prevGpa.error) errors.prevGpa = prevGpa.error
  if (prevSks.error) errors.prevSks = prevSks.error
  if (newIps.error) errors.newIps = newIps.error
  if (newSks.error) errors.newSks = newSks.error
  if (
    prevGpa.value === undefined ||
    prevSks.value === undefined ||
    newIps.value === undefined ||
    newSks.value === undefined
  ) {
    return { ok: false, errors }
  }
  return { ok: true, prevGpa: prevGpa.value, prevSks: prevSks.value, newIps: newIps.value, newSks: newSks.value }
}
