/**
 * Utilitas tanggal kalender (tanpa jam) untuk tools Lifestyle.
 *
 * Tanggal disimpan sebagai objek sederhana { year, month, day } dan dihitung lewat
 * "nomor hari" UTC, sehingga hasil tidak terpengaruh zona waktu atau pergantian
 * jam musim panas (DST) di perangkat pengguna. Semua fungsi murni dan mudah diuji.
 */

export interface CalendarDate {
  year: number
  /** 1–12 */
  month: number
  /** 1–31 */
  day: number
}

/** Tahun terkecil dan terbesar yang diterima (cukup untuk tanggal lahir dan rencana). */
export const MIN_YEAR = 1000
export const MAX_YEAR = 9999

const MS_PER_DAY = 86_400_000

export const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'] as const
export const MONTH_NAMES = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

export function daysInMonth(year: number, month: number): number {
  return [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1]
}

/**
 * Membaca tanggal dari input type="date" (format "YYYY-MM-DD").
 * null jika kosong, formatnya salah, atau tanggalnya tidak ada (misalnya 31 Februari).
 */
export function parseIsoDate(raw: string | null | undefined): CalendarDate | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((raw ?? '').trim())
  if (!m) return null
  const year = Number(m[1])
  const month = Number(m[2])
  const day = Number(m[3])
  if (year < MIN_YEAR || year > MAX_YEAR || month < 1 || month > 12) return null
  if (day < 1 || day > daysInMonth(year, month)) return null
  return { year, month, day }
}

export function toIsoDate(d: CalendarDate): string {
  return `${String(d.year).padStart(4, '0')}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}`
}

/** Nomor hari sejak 1 Januari 1970 (bisa negatif). Selisih dua tanggal = selisih nomor harinya. */
export function dayNumber(d: CalendarDate): number {
  const date = new Date(0)
  date.setUTCFullYear(d.year, d.month - 1, d.day)
  return Math.round(date.getTime() / MS_PER_DAY)
}

export function fromDayNumber(n: number): CalendarDate {
  const date = new Date(n * MS_PER_DAY)
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() }
}

/** -1 jika a lebih awal, 0 jika sama, 1 jika a lebih akhir. */
export function compareDates(a: CalendarDate, b: CalendarDate): number {
  return Math.sign(dayNumber(a) - dayNumber(b))
}

/** Indeks hari dalam seminggu: 0 = Minggu … 6 = Sabtu. */
export function weekday(d: CalendarDate): number {
  // 1 Januari 1970 adalah hari Kamis (indeks 4).
  return (((dayNumber(d) + 4) % 7) + 7) % 7
}

export function dayName(d: CalendarDate): string {
  return DAY_NAMES[weekday(d)]
}

/** "17 Agustus 2000" */
export function formatDateId(d: CalendarDate): string {
  return `${d.day} ${MONTH_NAMES[d.month - 1]} ${d.year}`
}

/** "Kamis, 17 Agustus 2000" */
export function formatLongDateId(d: CalendarDate): string {
  return `${dayName(d)}, ${formatDateId(d)}`
}

export function addDays(d: CalendarDate, days: number): CalendarDate {
  return fromDayNumber(dayNumber(d) + days)
}

/**
 * Menambah (atau mengurangi, jika negatif) sejumlah bulan.
 * Jika tanggalnya tidak ada di bulan tujuan, dipakai tanggal terakhir bulan itu:
 * 31 Januari + 1 bulan = 28/29 Februari, 29 Februari 2024 + 1 tahun = 28 Februari 2025.
 */
export function addMonths(d: CalendarDate, months: number): CalendarDate {
  const index = d.year * 12 + (d.month - 1) + months
  const year = Math.floor(index / 12)
  const month = index - year * 12 + 1
  return { year, month, day: Math.min(d.day, daysInMonth(year, month)) }
}

/** true jika tanggal hasil penambahan bulan/tahun digeser ke akhir bulan. */
export function addMonthsWasClamped(d: CalendarDate, months: number): boolean {
  return addMonths(d, months).day !== d.day
}

export interface CalendarDiff {
  years: number
  months: number
  days: number
  /** Total bulan penuh (tahun × 12 + bulan). */
  totalMonths: number
  /** Total hari (tanggal akhir tidak ikut dihitung). */
  totalDays: number
}

/**
 * Selisih kalender dari `from` ke `to` (to harus sama atau lebih akhir).
 * Bulan penuh dihitung dengan addMonths, jadi ulang tahun 29 Februari di tahun
 * biasa jatuh pada 28 Februari, sama dengan aturan "Ulang tahun berikutnya".
 */
export function calendarDiff(from: CalendarDate, to: CalendarDate): CalendarDiff {
  const totalDays = dayNumber(to) - dayNumber(from)
  if (totalDays < 0) throw new RangeError('Tanggal akhir tidak boleh lebih awal dari tanggal awal.')
  // Perkiraan awal dari selisih tahun/bulan, lalu dikoreksi agar tidak melewati `to`.
  let totalMonths = (to.year - from.year) * 12 + (to.month - from.month)
  while (totalMonths > 0 && dayNumber(addMonths(from, totalMonths)) > dayNumber(to)) totalMonths--
  while (dayNumber(addMonths(from, totalMonths + 1)) <= dayNumber(to)) totalMonths++
  const anchor = addMonths(from, totalMonths)
  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    days: dayNumber(to) - dayNumber(anchor),
    totalMonths,
    totalDays,
  }
}

/** "26 tahun, 0 bulan, 0 hari" */
export function formatYmd(diff: Pick<CalendarDiff, 'years' | 'months' | 'days'>): string {
  return `${diff.years} tahun, ${diff.months} bulan, ${diff.days} hari`
}

/**
 * Jumlah hari Senin–Jumat dari `from` sampai `to`, keduanya ikut dihitung.
 * Tidak memperhitungkan hari libur nasional atau cuti bersama.
 */
export function countWeekdaysInclusive(from: CalendarDate, to: CalendarDate): number {
  const start = dayNumber(from)
  const end = dayNumber(to)
  if (end < start) return 0
  const total = end - start + 1
  const fullWeeks = Math.floor(total / 7)
  let count = fullWeeks * 5
  const startWeekday = weekday(from)
  for (let i = 0; i < total % 7; i++) {
    const wd = (startWeekday + i) % 7
    if (wd !== 0 && wd !== 6) count++
  }
  return count
}

/** Tanggal hari ini menurut jam perangkat. */
export function todayLocal(now: Date = new Date()): CalendarDate {
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
}
