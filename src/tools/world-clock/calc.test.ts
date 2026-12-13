import { describe, expect, it } from 'vitest'
import { parseIsoDate } from '@/lib/dates'
import {
  convertTime,
  filterZones,
  formatOffsetLabel,
  formatUtcOffset,
  offsetFromReference,
  relativeDayLabel,
  utcOffsetMinutes,
  validateConverterInput,
  wallClock,
  zoneTime,
  ZONE_MAP,
  ZONES,
} from './calc'

const d = (s: string) => parseIsoDate(s)!
const DEC = Date.UTC(2026, 11, 14, 12, 0, 0) // 14 Des 2026 12.00 UTC = 19.00 WIB
const JUL = Date.UTC(2026, 6, 14, 12, 0, 0)

describe('format zona waktu', () => {
  it('semua zona IANA valid di Intl', () => {
    for (const z of ZONES) expect(() => new Intl.DateTimeFormat('id-ID', { timeZone: z.tz })).not.toThrow()
  })
  it('zona Indonesia tetap (tanpa DST)', () => {
    for (const t of [DEC, JUL]) {
      expect(utcOffsetMinutes('Asia/Jakarta', t)).toBe(420)
      expect(utcOffsetMinutes('Asia/Makassar', t)).toBe(480)
      expect(utcOffsetMinutes('Asia/Jayapura', t)).toBe(540)
    }
  })
  it('selisih dari WIB mengikuti DST', () => {
    expect(offsetFromReference('Europe/London', DEC)).toBe(-420)
    expect(offsetFromReference('Europe/London', JUL)).toBe(-360)
    expect(offsetFromReference('America/New_York', DEC)).toBe(-720)
    expect(offsetFromReference('America/New_York', JUL)).toBe(-660)
    expect(offsetFromReference('Australia/Sydney', DEC)).toBe(240)
    expect(offsetFromReference('Australia/Sydney', JUL)).toBe(180)
    expect(offsetFromReference('Asia/Riyadh', DEC)).toBe(-240)
  })
  it('label selisih', () => {
    expect(formatOffsetLabel(120)).toBe('+2 jam dari WIB')
    expect(formatOffsetLabel(-420)).toBe('−7 jam dari WIB')
    expect(formatOffsetLabel(0)).toBe('Sama dengan WIB')
    expect(formatOffsetLabel(-150)).toBe('−2 jam 30 menit dari WIB')
    expect(formatUtcOffset(420)).toBe('UTC+7')
    expect(formatUtcOffset(330)).toBe('UTC+5:30')
    expect(formatUtcOffset(-240)).toBe('UTC−4')
  })
  it('jam dinding dan kartu waktu', () => {
    expect(wallClock('Asia/Tokyo', DEC)).toEqual({ year: 2026, month: 12, day: 14, hour: 21, minute: 0, second: 0 })
    const t = zoneTime(ZONE_MAP['new-york'], DEC, 'Asia/Jakarta')
    expect(t.clock).toBe('07:00:00')
    expect(t.dateText).toBe('Senin, 14 Desember 2026')
    expect(t.relativeDay).toBe('Hari ini')
    expect(t.offsetLabel).toBe('−12 jam dari WIB')
    // Pukul 06.00 WIB, New York masih tanggal sebelumnya.
    const early = Date.UTC(2026, 11, 13, 23, 0, 0)
    expect(zoneTime(ZONE_MAP['new-york'], early, 'Asia/Jakarta').relativeDay).toBe('Kemarin')
    expect(zoneTime(ZONE_MAP.jayapura, Date.UTC(2026, 11, 14, 16, 30), 'Asia/Jakarta').relativeDay).toBe('Besok')
  })
  it('label hari relatif', () => {
    expect(relativeDayLabel(d('2026-12-14'), d('2026-12-14'))).toBe('Hari ini')
    expect(relativeDayLabel(d('2026-12-13'), d('2026-12-14'))).toBe('Kemarin')
    expect(relativeDayLabel(d('2026-12-15'), d('2026-12-14'))).toBe('Besok')
  })
  it('filter kota', () => {
    expect(filterZones(ZONES, '').length).toBe(12)
    expect(filterZones(ZONES, 'wita').map((z) => z.id)).toEqual(['makassar'])
    expect(filterZones(ZONES, 'TOKYO').map((z) => z.id)).toEqual(['tokyo'])
    expect(filterZones(ZONES, 'mekah').map((z) => z.id)).toEqual(['makkah'])
    expect(filterZones(ZONES, 'zzz')).toEqual([])
  })
})

describe('konversi jam antar zona', () => {
  it('09.00 WIB → WITA & WIT', () => {
    expect(convertTime(d('2026-12-14'), 9, 0, ZONE_MAP.jakarta, ZONE_MAP.makassar)).toMatchObject({ toClock: '10:00', dayShift: 0, offsetMinutes: 60 })
    expect(convertTime(d('2026-12-14'), 9, 0, ZONE_MAP.jakarta, ZONE_MAP.jayapura)).toMatchObject({ toClock: '11:00', offsetMinutes: 120 })
  })
  it('19.00 WIB 14 Des 2026 (contoh di halaman)', () => {
    const date = d('2026-12-14')
    expect(convertTime(date, 19, 0, ZONE_MAP.jakarta, ZONE_MAP.makkah)).toMatchObject({ toClock: '15:00', dayShift: 0 })
    expect(convertTime(date, 19, 0, ZONE_MAP.jakarta, ZONE_MAP.london)).toMatchObject({ toClock: '12:00', dayShift: 0 })
    expect(convertTime(date, 19, 0, ZONE_MAP.jakarta, ZONE_MAP.tokyo)).toMatchObject({ toClock: '21:00', dayShift: 0 })
    expect(convertTime(date, 19, 0, ZONE_MAP.jakarta, ZONE_MAP['new-york'])).toMatchObject({ toClock: '07:00', dayShift: 0, offsetMinutes: -720 })
  })
  it('pindah hari dan DST', () => {
    const r = convertTime(d('2026-12-14'), 8, 0, ZONE_MAP.jakarta, ZONE_MAP['new-york'])
    expect(r).toMatchObject({ toClock: '20:00', dayShift: -1, toDate: d('2026-12-13') })
    // Juli: New York memakai EDT (UTC−4).
    expect(convertTime(d('2026-07-14'), 8, 0, ZONE_MAP.jakarta, ZONE_MAP['new-york'])).toMatchObject({ toClock: '21:00', dayShift: -1 })
    // Arah sebaliknya: 22.00 di New York (Desember) = 10.00 WIB besoknya.
    expect(convertTime(d('2026-12-14'), 22, 0, ZONE_MAP['new-york'], ZONE_MAP.jakarta)).toMatchObject({ toClock: '10:00', dayShift: 1 })
    // Sydney Desember (AEDT, UTC+11).
    expect(convertTime(d('2026-12-14'), 23, 30, ZONE_MAP.jakarta, ZONE_MAP.sydney)).toMatchObject({ toClock: '03:30', dayShift: 1 })
  })
  it('validasi input konverter', () => {
    expect(validateConverterInput({ from: 'jakarta', to: 'tokyo', date: '2026-12-14', time: '19:00' })).toMatchObject({ ok: true, hour: 19, minute: 0 })
    const v = validateConverterInput({ from: 'mars', to: '', date: '2026-02-30', time: '25:00' })
    expect(v.ok).toBe(false)
    if (!v.ok) {
      expect(v.errors.from).toBeDefined()
      expect(v.errors.to).toBeDefined()
      expect(v.errors.date).toMatch(/tidak valid/)
      expect(v.errors.time).toMatch(/tidak valid/)
    }
    expect(validateConverterInput({}).ok).toBe(false)
  })
})
