import { dayNumber, formatLongDateId, parseIsoDate, type CalendarDate } from '@/lib/dates'

/**
 * Logika World Clock (murni) agar mudah diuji.
 *
 * Semua perhitungan memakai Intl.DateTimeFormat bawaan browser dengan zona waktu IANA
 * (misalnya "Asia/Jakarta"), jadi aturan musim panas (DST) tiap negara otomatis diikuti
 * tanpa API eksternal.
 */

export interface Zone {
  id: string
  /** Nama zona waktu IANA. */
  tz: string
  city: string
  /** Negara atau keterangan, misalnya "WIB" atau "Jepang". */
  region: string
  /** Kata kunci tambahan untuk pencarian. */
  keywords?: string[]
}

export const REFERENCE_TZ = 'Asia/Jakarta'

export const ZONES: Zone[] = [
  { id: 'jakarta', tz: 'Asia/Jakarta', city: 'Jakarta', region: 'WIB · Indonesia Barat', keywords: ['wib', 'indonesia', 'sumatra', 'jawa', 'pontianak'] },
  { id: 'makassar', tz: 'Asia/Makassar', city: 'Makassar', region: 'WITA · Indonesia Tengah', keywords: ['wita', 'indonesia', 'bali', 'denpasar', 'sulawesi', 'kalimantan'] },
  { id: 'jayapura', tz: 'Asia/Jayapura', city: 'Jayapura', region: 'WIT · Indonesia Timur', keywords: ['wit', 'indonesia', 'papua', 'maluku', 'ambon'] },
  { id: 'singapura', tz: 'Asia/Singapore', city: 'Singapura', region: 'Singapura', keywords: ['singapore', 'malaysia', 'kuala lumpur'] },
  { id: 'tokyo', tz: 'Asia/Tokyo', city: 'Tokyo', region: 'Jepang', keywords: ['japan', 'jepang'] },
  { id: 'seoul', tz: 'Asia/Seoul', city: 'Seoul', region: 'Korea Selatan', keywords: ['korea'] },
  { id: 'makkah', tz: 'Asia/Riyadh', city: 'Makkah', region: 'Arab Saudi', keywords: ['mekah', 'mekkah', 'madinah', 'riyadh', 'saudi', 'umroh', 'haji'] },
  { id: 'dubai', tz: 'Asia/Dubai', city: 'Dubai', region: 'Uni Emirat Arab', keywords: ['uae', 'abu dhabi', 'emirat'] },
  { id: 'london', tz: 'Europe/London', city: 'London', region: 'Inggris', keywords: ['uk', 'inggris', 'britania'] },
  { id: 'paris', tz: 'Europe/Paris', city: 'Paris', region: 'Prancis', keywords: ['france', 'prancis', 'eropa'] },
  { id: 'new-york', tz: 'America/New_York', city: 'New York', region: 'Amerika Serikat', keywords: ['usa', 'amerika', 'as'] },
  { id: 'sydney', tz: 'Australia/Sydney', city: 'Sydney', region: 'Australia', keywords: ['australia'] },
]

export const ZONE_MAP: Record<string, Zone> = Object.fromEntries(ZONES.map((z) => [z.id, z]))

interface WallClock {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
}

const partsFormatters = new Map<string, Intl.DateTimeFormat>()

/** Tanggal & jam "di dinding" pada zona waktu tertentu untuk sebuah instan. */
export function wallClock(tz: string, instantMs: number): WallClock {
  let f = partsFormatters.get(tz)
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    })
    partsFormatters.set(tz, f)
  }
  const out: Record<string, number> = {}
  for (const p of f.formatToParts(new Date(instantMs))) {
    if (p.type !== 'literal') out[p.type] = Number(p.value)
  }
  return {
    year: out.year,
    month: out.month,
    day: out.day,
    // Beberapa browser lama menulis tengah malam sebagai "24".
    hour: out.hour === 24 ? 0 : out.hour,
    minute: out.minute,
    second: out.second,
  }
}

/** Selisih zona waktu terhadap UTC (menit) pada instan tertentu, misalnya WIB = +420. */
export function utcOffsetMinutes(tz: string, instantMs: number): number {
  const w = wallClock(tz, instantMs)
  const asUtc = Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute, w.second)
  return Math.round((asUtc - Math.floor(instantMs / 1000) * 1000) / 60_000)
}

/** Selisih menit sebuah zona terhadap WIB (Asia/Jakarta). */
export function offsetFromReference(tz: string, instantMs: number, referenceTz = REFERENCE_TZ): number {
  return utcOffsetMinutes(tz, instantMs) - utcOffsetMinutes(referenceTz, instantMs)
}

/** "+2 jam dari WIB", "−5 jam 30 menit dari WIB", "Sama dengan WIB". */
export function formatOffsetLabel(minutes: number, referenceLabel = 'WIB'): string {
  if (minutes === 0) return `Sama dengan ${referenceLabel}`
  const sign = minutes > 0 ? '+' : '−'
  const abs = Math.abs(minutes)
  const h = Math.floor(abs / 60)
  const m = abs % 60
  const body = [h > 0 ? `${h} jam` : '', m > 0 ? `${m} menit` : ''].filter(Boolean).join(' ')
  return `${sign}${body} dari ${referenceLabel}`
}

/** "UTC+7", "UTC+5:30", "UTC−4" */
export function formatUtcOffset(minutes: number): string {
  const sign = minutes >= 0 ? '+' : '−'
  const abs = Math.abs(minutes)
  const h = Math.floor(abs / 60)
  const m = abs % 60
  return `UTC${sign}${h}${m ? `:${String(m).padStart(2, '0')}` : ''}`
}

const pad = (n: number) => String(n).padStart(2, '0')

/** "08:05:09" */
export function formatClock(w: Pick<WallClock, 'hour' | 'minute' | 'second'>, withSeconds = true): string {
  return withSeconds ? `${pad(w.hour)}:${pad(w.minute)}:${pad(w.second)}` : `${pad(w.hour)}:${pad(w.minute)}`
}

export function calendarDateOf(w: WallClock): CalendarDate {
  return { year: w.year, month: w.month, day: w.day }
}

/** "Hari ini", "Kemarin", "Besok", atau selisih hari lain. */
export function relativeDayLabel(date: CalendarDate, reference: CalendarDate): string {
  const diff = dayNumber(date) - dayNumber(reference)
  if (diff === 0) return 'Hari ini'
  if (diff === -1) return 'Kemarin'
  if (diff === 1) return 'Besok'
  return diff > 0 ? `${diff} hari lagi` : `${-diff} hari lalu`
}

export interface ZoneTime {
  zone: Zone
  clock: string
  dateText: string
  relativeDay: string
  offsetLabel: string
  utcLabel: string
}

/** Data satu kartu jam pada instan tertentu. `localTz` = zona waktu perangkat untuk label Hari ini/Kemarin/Besok. */
export function zoneTime(zone: Zone, instantMs: number, localTz: string): ZoneTime {
  const w = wallClock(zone.tz, instantMs)
  const date = calendarDateOf(w)
  const localDate = calendarDateOf(wallClock(localTz, instantMs))
  return {
    zone,
    clock: formatClock(w),
    dateText: formatLongDateId(date),
    relativeDay: relativeDayLabel(date, localDate),
    offsetLabel: formatOffsetLabel(offsetFromReference(zone.tz, instantMs)),
    utcLabel: formatUtcOffset(utcOffsetMinutes(zone.tz, instantMs)),
  }
}

/** Menyaring kota berdasarkan nama kota, negara, singkatan (WIB/WITA/WIT), atau kata kunci. */
export function filterZones(zones: Zone[], query: string): Zone[] {
  const q = query.trim().toLowerCase()
  if (!q) return zones
  return zones.filter((z) => [z.city, z.region, z.tz, ...(z.keywords ?? [])].some((s) => s.toLowerCase().includes(q)))
}

/**
 * Mengubah tanggal + jam "di dinding" pada sebuah zona menjadi instan (ms UTC).
 * Saat jam tersebut tidak ada (lompatan DST) atau ada dua kali, dipakai hasil terdekat yang sah.
 */
export function zonedTimeToInstant(date: CalendarDate, hour: number, minute: number, tz: string): number {
  const naive = new Date(0)
  naive.setUTCFullYear(date.year, date.month - 1, date.day)
  naive.setUTCHours(hour, minute, 0, 0)
  const base = naive.getTime()
  // Dua langkah: tebak dengan selisih zona di sekitar waktu itu, lalu koreksi jika DST berbeda.
  const first = base - utcOffsetMinutes(tz, base) * 60_000
  const second = base - utcOffsetMinutes(tz, first) * 60_000
  return second
}

export interface ConversionResult {
  from: Zone
  to: Zone
  fromDate: CalendarDate
  fromClock: string
  toDate: CalendarDate
  toClock: string
  /** Selisih menit tujuan terhadap asal pada waktu tersebut. */
  offsetMinutes: number
  /** -1 = hari sebelumnya, 0 = hari yang sama, 1 = hari berikutnya. */
  dayShift: number
}

export function convertTime(date: CalendarDate, hour: number, minute: number, from: Zone, to: Zone): ConversionResult {
  const instant = zonedTimeToInstant(date, hour, minute, from.tz)
  const src = wallClock(from.tz, instant)
  const dst = wallClock(to.tz, instant)
  const fromDate = calendarDateOf(src)
  const toDate = calendarDateOf(dst)
  return {
    from,
    to,
    fromDate,
    fromClock: formatClock(src, false),
    toDate,
    toClock: formatClock(dst, false),
    offsetMinutes: utcOffsetMinutes(to.tz, instant) - utcOffsetMinutes(from.tz, instant),
    dayShift: dayNumber(toDate) - dayNumber(fromDate),
  }
}

export interface ConverterInput {
  from: string
  to: string
  date: string
  time: string
}

export type ConverterErrors = Partial<Record<keyof ConverterInput, string>>

export function validateConverterInput(input: { [K in keyof ConverterInput]?: string | null }):
  | { ok: true; from: Zone; to: Zone; date: CalendarDate; hour: number; minute: number }
  | { ok: false; errors: ConverterErrors } {
  const errors: ConverterErrors = {}
  const from = ZONE_MAP[input.from ?? '']
  const to = ZONE_MAP[input.to ?? '']
  if (!from) errors.from = 'Pilih zona asal.'
  if (!to) errors.to = 'Pilih zona tujuan.'
  const date = parseIsoDate(input.date)
  if (!input.date?.trim()) errors.date = 'Pilih tanggal.'
  else if (!date) errors.date = 'Tanggal tidak valid. Pilih tanggal antara tahun 1000 dan 9999.'
  const m = /^(\d{2}):(\d{2})(?::\d{2})?$/.exec((input.time ?? '').trim())
  const hour = m ? Number(m[1]) : NaN
  const minute = m ? Number(m[2]) : NaN
  if (!input.time?.trim()) errors.time = 'Pilih jam yang ingin dikonversi.'
  else if (!m || hour > 23 || minute > 59) errors.time = 'Jam tidak valid. Contoh: 19:00.'
  if (!from || !to || !date || Object.keys(errors).length > 0) return { ok: false, errors }
  return { ok: true, from, to, date, hour, minute }
}

/** Zona waktu perangkat; jika browser tidak memberi tahu, dipakai WIB. */
export function deviceTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || REFERENCE_TZ
  } catch {
    return REFERENCE_TZ
  }
}
