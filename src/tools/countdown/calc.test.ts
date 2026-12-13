import { describe, expect, it } from 'vitest'
import { parseIsoDate } from '@/lib/dates'
import {
  countdownState,
  DEFAULT_EVENT_NAME,
  formatDuration,
  formatTarget,
  parseTime,
  splitDuration,
  targetTimeMs,
  validateCountdownInput,
} from './calc'

const HOUR = 3_600_000
const DAY = 24 * HOUR

describe('countdown', () => {
  it('contoh di halaman: target 2 hari 5 jam ke depan', () => {
    const now = Date.UTC(2026, 11, 14, 7)
    const s = countdownState(now + 2 * DAY + 5 * HOUR, now)
    expect(s.status).toBe('upcoming')
    expect(s.parts).toEqual({ days: 2, hours: 5, minutes: 0, seconds: 0 })
    // Satu detik kemudian tetap terus menghitung mundur.
    expect(countdownState(now + 2 * DAY + 5 * HOUR, now + 1000).parts).toEqual({ days: 2, hours: 4, minutes: 59, seconds: 59 })
  })

  it('target sudah lewat: tanpa angka minus', () => {
    const target = Date.UTC(2026, 11, 25)
    const s = countdownState(target, target + DAY + 8 * HOUR + 30 * 60_000)
    expect(s.status).toBe('passed')
    expect(s.parts).toEqual({ days: 1, hours: 8, minutes: 30, seconds: 0 })
    for (const v of Object.values(s.parts)) expect(v).toBeGreaterThanOrEqual(0)
  })

  it('tepat tiba', () => {
    expect(countdownState(1000, 1000).status).toBe('now')
    expect(countdownState(1500, 1000).status).toBe('now')
    expect(countdownState(2000, 1000).status).toBe('upcoming')
  })

  it('splitDuration dan formatDuration', () => {
    expect(splitDuration(90_061_000)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 1 })
    expect(splitDuration(-5)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 })
    expect(formatDuration({ days: 2, hours: 5, minutes: 0, seconds: 0 })).toBe('2 hari 5 jam 0 menit 0 detik')
    expect(formatDuration({ days: 0, hours: 0, minutes: 3, seconds: 7 })).toBe('3 menit 7 detik')
    expect(formatDuration({ days: 0, hours: 0, minutes: 0, seconds: 9 })).toBe('9 detik')
  })

  it('waktu target memakai zona waktu perangkat', () => {
    const t = { name: 'X', date: parseIsoDate('2026-12-31')!, hour: 23, minute: 59 }
    const ms = targetTimeMs(t)
    const local = new Date(ms)
    expect([local.getFullYear(), local.getMonth(), local.getDate(), local.getHours(), local.getMinutes()]).toEqual([2026, 11, 31, 23, 59])
    expect(formatTarget(t)).toBe('Kamis, 31 Desember 2026 pukul 23.59')
  })

  it('parseTime', () => {
    expect(parseTime('08:30')).toEqual({ hour: 8, minute: 30 })
    expect(parseTime('23:59:00')).toEqual({ hour: 23, minute: 59 })
    expect(parseTime('24:00')).toBeNull()
    expect(parseTime('8:30')).toBeNull()
  })
})

describe('validateCountdownInput', () => {
  it('nama kosong → "Acara Target", jam kosong → 00:00', () => {
    const v = validateCountdownInput({ name: '  ', date: '2027-01-01', time: '' })
    expect(v).toMatchObject({ ok: true, target: { name: DEFAULT_EVENT_NAME, hour: 0, minute: 0 } })
  })
  it('nama dirapikan', () => {
    const v = validateCountdownInput({ name: '  Ujian   Akhir ', date: '2027-01-01', time: '07:30' })
    expect(v).toMatchObject({ ok: true, target: { name: 'Ujian Akhir', hour: 7, minute: 30 } })
  })
  it('error: tanggal kosong/tidak valid, jam tidak valid, nama terlalu panjang', () => {
    const v = validateCountdownInput({ name: 'a'.repeat(61), date: '', time: '25:00' })
    expect(v.ok).toBe(false)
    if (!v.ok) {
      expect(v.errors.name).toMatch(/maksimal 60/)
      expect(v.errors.date).toBe('Pilih tanggal acara.')
      expect(v.errors.time).toMatch(/tidak valid/)
    }
    const w = validateCountdownInput({ date: '2026-02-29' })
    expect(w.ok).toBe(false)
    expect(validateCountdownInput({}).ok).toBe(false)
  })
})
