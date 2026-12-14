import { formatLongDateId, parseIsoDate, type CalendarDate } from '@/lib/dates'

/**
 * Logika Countdown (murni) agar mudah diuji.
 *
 * Sisa waktu (ms) = waktu target − waktu sekarang, lalu dipecah menjadi
 * hari, jam, menit, detik. Jika target sudah lewat, selisihnya dibalik
 * (tanpa angka minus) dan statusnya "sudah lewat".
 */

export const DEFAULT_EVENT_NAME = 'Acara Target'
export const MAX_NAME_LENGTH = 60

export interface DurationParts {
  days: number
  hours: number
  minutes: number
  seconds: number
}

/** Memecah durasi (ms, tidak negatif) menjadi hari/jam/menit/detik. Sisa di bawah 1 detik dibuang. */
export function splitDuration(ms: number): DurationParts {
  const total = Math.floor(Math.max(0, ms) / 1000)
  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor((total % 86_400) / 3_600),
    minutes: Math.floor((total % 3_600) / 60),
    seconds: total % 60,
  }
}

export interface CountdownState {
  /** 'upcoming' = belum tiba, 'now' = tepat tiba (selisih < 1 detik), 'passed' = sudah lewat. */
  status: 'upcoming' | 'now' | 'passed'
  parts: DurationParts
  /** Selisih absolut dalam ms. */
  diffMs: number
}

/**
 * Status hitung mundur pada waktu `now`.
 * Saat sisa waktu sudah di bawah 1 detik, langsung dianggap tiba agar tidak tampil "0 detik" lama.
 */
export function countdownState(targetMs: number, nowMs: number): CountdownState {
  const diff = targetMs - nowMs
  if (diff >= 1000) {
    // Dibulatkan ke atas: 2 hari 5 jam tepat tetap tampil "2 hari 5 jam 0 menit 0 detik".
    return { status: 'upcoming', parts: splitDuration(Math.ceil(diff / 1000) * 1000), diffMs: diff }
  }
  if (diff > -1000) return { status: 'now', parts: splitDuration(0), diffMs: Math.abs(diff) }
  return { status: 'passed', parts: splitDuration(-diff), diffMs: -diff }
}

/** "2 hari 5 jam 0 menit 0 detik"; bagian depan yang nol dilewati agar ringkas. */
export function formatDuration(p: DurationParts): string {
  if (p.days > 0) return `${p.days} hari ${p.hours} jam ${p.minutes} menit ${p.seconds} detik`
  if (p.hours > 0) return `${p.hours} jam ${p.minutes} menit ${p.seconds} detik`
  if (p.minutes > 0) return `${p.minutes} menit ${p.seconds} detik`
  return `${p.seconds} detik`
}

export interface CountdownTarget {
  name: string
  date: CalendarDate
  hour: number
  minute: number
}

/** Waktu target (ms) menurut zona waktu perangkat. */
export function targetTimeMs(t: CountdownTarget): number {
  const d = new Date(0)
  d.setFullYear(t.date.year, t.date.month - 1, t.date.day)
  d.setHours(t.hour, t.minute, 0, 0)
  return d.getTime()
}

/** "Kamis, 1 Januari 2026 pukul 08.30" */
export function formatTarget(t: CountdownTarget): string {
  return `${formatLongDateId(t.date)} pukul ${String(t.hour).padStart(2, '0')}.${String(t.minute).padStart(2, '0')}`
}

export function parseTime(raw: string | null | undefined): { hour: number; minute: number } | null {
  const m = /^(\d{2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/.exec((raw ?? '').trim())
  if (!m) return null
  const hour = Number(m[1])
  const minute = Number(m[2])
  if (hour > 23 || minute > 59) return null
  return { hour, minute }
}

export interface CountdownInput {
  name: string
  date: string
  time: string
}

export type CountdownErrors = Partial<Record<keyof CountdownInput, string>>

export function validateCountdownInput(input: { [K in keyof CountdownInput]?: string | null }):
  | { ok: true; target: CountdownTarget }
  | { ok: false; errors: CountdownErrors } {
  const errors: CountdownErrors = {}
  const name = (input.name ?? '').trim().replace(/\s+/g, ' ')
  if (name.length > MAX_NAME_LENGTH) errors.name = `Nama acara maksimal ${MAX_NAME_LENGTH} karakter.`
  const date = parseIsoDate(input.date)
  if (!input.date?.trim()) errors.date = 'Pilih tanggal acara.'
  else if (!date) errors.date = 'Tanggal tidak valid. Pilih tanggal antara tahun 1000 dan 9999.'
  // Jam kosong dianggap 00:00 (awal hari).
  const timeRaw = (input.time ?? '').trim()
  const time = timeRaw === '' ? { hour: 0, minute: 0 } : parseTime(timeRaw)
  if (!time) errors.time = 'Jam tidak valid. Contoh: 08:30.'
  if (!date || !time || Object.keys(errors).length > 0) return { ok: false, errors }
  return { ok: true, target: { name: name || DEFAULT_EVENT_NAME, date, hour: time.hour, minute: time.minute } }
}
