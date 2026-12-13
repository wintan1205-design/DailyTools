import { checkDecimal, checkInteger } from '@/lib/fieldCheck'
import { LETTER_WEIGHT_MAP, type Letter } from '@/lib/grades'
import { roundTo } from '@/lib/format'

/**
 * Logika Kalkulator IPS (murni, tanpa tampilan) agar mudah diuji.
 *
 *   Mutu mata kuliah = SKS_i × Bobot_i
 *   Total Mutu       = Σ Mutu mata kuliah
 *   Total SKS        = Σ SKS_i
 *   IPS              = Total Mutu ÷ Total SKS
 *
 * Bobot berasal dari nilai huruf standar (A = 4,00 … E = 0,00)
 * atau diisi manual (0,00–4,00) untuk kampus dengan aturan bobot khusus.
 */

export const MAX_COURSES = 20
export const DEFAULT_COURSES = 3
export const MAX_SKS_PER_COURSE = 12
export const MAX_WEIGHT = 4
export const MAX_COURSE_NAME = 60
/** Nilai pilihan "Input Bobot Manual". */
export const MANUAL = 'manual'

export interface CourseEntry {
  name: string
  sks: number
  weight: number
  /** Huruf yang dipilih, atau null jika bobot diisi manual. */
  letter: Letter | null
}

export interface CourseLine extends CourseEntry {
  /** SKS × bobot, 2 desimal. */
  points: number
}

export interface SemesterGpaResult {
  /** IPS dibulatkan 2 desimal. */
  ips: number
  totalSks: number
  totalPoints: number
  courseCount: number
  lines: CourseLine[]
}

/** Menghitung IPS dari daftar mata kuliah yang sudah pasti sah. */
export function calculateSemesterGpa(courses: CourseEntry[]): SemesterGpaResult {
  if (courses.length < 1 || courses.length > MAX_COURSES) {
    throw new RangeError(`Jumlah mata kuliah harus 1–${MAX_COURSES}.`)
  }
  let points = 0
  let sks = 0
  const lines = courses.map((c, i) => {
    if (!Number.isInteger(c.sks) || c.sks < 1 || c.sks > MAX_SKS_PER_COURSE) {
      throw new RangeError(`SKS mata kuliah ${i + 1} harus bilangan bulat 1–${MAX_SKS_PER_COURSE}.`)
    }
    if (!(c.weight >= 0 && c.weight <= MAX_WEIGHT)) throw new RangeError(`Bobot mata kuliah ${i + 1} harus 0,00–4,00.`)
    const p = c.sks * c.weight
    points += p
    sks += c.sks
    return { ...c, points: roundTo(p, 2) }
  })
  return {
    ips: roundTo(points / sks, 2),
    totalSks: sks,
    totalPoints: roundTo(points, 2),
    courseCount: courses.length,
    lines,
  }
}

// ── Validasi input form ─────────────────────────────────────

export interface CourseRowInput {
  name?: string | null
  sks?: string | null
  /** Huruf (A, A-, …, E), "manual", atau kosong. */
  grade?: string | null
  /** Dipakai hanya jika grade = "manual". */
  manualWeight?: string | null
}
export interface CourseRowErrors {
  name?: string
  sks?: string
  grade?: string
  manualWeight?: string
}

export type CourseValidation =
  | { ok: true; courses: CourseEntry[] }
  | { ok: false; rowErrors: CourseRowErrors[]; formError?: string }

const isLetter = (v: string): v is Letter => Object.prototype.hasOwnProperty.call(LETTER_WEIGHT_MAP, v)

/** Memeriksa daftar mata kuliah dari form. Input boleh null/undefined (dianggap kosong). */
export function validateCourseRows(rows: CourseRowInput[] | null | undefined): CourseValidation {
  const list = rows ?? []
  if (list.length < 1) return { ok: false, rowErrors: [], formError: 'Tambahkan minimal 1 mata kuliah.' }
  if (list.length > MAX_COURSES) return { ok: false, rowErrors: [], formError: `Maksimal ${MAX_COURSES} mata kuliah.` }

  const courses: CourseEntry[] = []
  const rowErrors: CourseRowErrors[] = []
  let failed = false
  list.forEach((row, i) => {
    const n = i + 1
    const errors: CourseRowErrors = {}
    const name = (row?.name ?? '').trim()
    if (name.length > MAX_COURSE_NAME) errors.name = `Nama mata kuliah maksimal ${MAX_COURSE_NAME} karakter.`

    const sks = checkInteger(row?.sks, { label: `SKS mata kuliah ${n}`, min: 1, max: MAX_SKS_PER_COURSE, unit: 'SKS' })
    if (sks.error) errors.sks = sks.error

    const grade = (row?.grade ?? '').trim()
    let weight: number | undefined
    let letter: Letter | null = null
    if (grade === '') {
      errors.grade = `Pilih nilai mata kuliah ${n}.`
    } else if (grade === MANUAL) {
      const w = checkDecimal(row?.manualWeight, {
        label: `Bobot manual mata kuliah ${n}`,
        min: 0,
        max: MAX_WEIGHT,
        maxDecimals: 2,
        example: '3,25',
      })
      if (w.error) errors.manualWeight = w.error
      weight = w.value
    } else if (isLetter(grade)) {
      letter = grade
      weight = LETTER_WEIGHT_MAP[grade]
    } else {
      errors.grade = `Nilai mata kuliah ${n} tidak dikenali. Pilih dari daftar.`
    }

    rowErrors.push(errors)
    if (Object.keys(errors).length > 0 || sks.value === undefined || weight === undefined) failed = true
    else courses.push({ name, sks: sks.value, weight, letter })
  })
  return failed ? { ok: false, rowErrors } : { ok: true, courses }
}
