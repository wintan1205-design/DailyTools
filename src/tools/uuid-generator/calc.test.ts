import { describe, expect, it } from 'vitest'
import { formatUuid, generateUuid, generateUuids, MAX_COUNT, uuidFromBytes, UUID_V4_REGEX, validateCount } from './calc'

describe('generateUuids', () => {
  it('format UUID v4 valid (versi 4, varian RFC)', () => {
    for (const u of generateUuids(50)) expect(u).toMatch(UUID_V4_REGEX)
  })

  it('jumlah 1 dan 50 sesuai permintaan, semuanya unik', () => {
    expect(generateUuids(1)).toHaveLength(1)
    const list = generateUuids(MAX_COUNT)
    expect(list).toHaveLength(50)
    expect(new Set(list).size).toBe(50)
  })

  it('menolak jumlah di luar 1–50 atau desimal', () => {
    for (const n of [0, -1, 51, 2.5, NaN]) expect(() => generateUuids(n)).toThrow()
  })

  it('cara cadangan tanpa crypto.randomUUID tetap menghasilkan UUID v4 valid', () => {
    const fallback = { getRandomValues: <T extends ArrayBufferView>(a: T) => globalThis.crypto.getRandomValues(a) }
    for (let i = 0; i < 100; i++) expect(generateUuid(fallback)).toMatch(UUID_V4_REGEX)
  })
})

describe('uuidFromBytes', () => {
  it('memasang bit versi dan varian dengan benar', () => {
    expect(uuidFromBytes(new Uint8Array(16))).toBe('00000000-0000-4000-8000-000000000000')
    expect(uuidFromBytes(new Uint8Array(16).fill(255))).toBe('ffffffff-ffff-4fff-bfff-ffffffffffff')
  })
  it('menolak jumlah byte selain 16', () => {
    expect(() => uuidFromBytes(new Uint8Array(15))).toThrow()
  })
})

describe('formatUuid', () => {
  const u = '3f2b8c1e-9d4a-4b7e-a1c3-5e6f7a8b9c0d'
  it('bawaan: huruf kecil dengan tanda hubung', () => {
    expect(formatUuid(u, { uppercase: false, hyphens: true })).toBe(u)
  })
  it('huruf kapital', () => {
    expect(formatUuid(u, { uppercase: true, hyphens: true })).toBe('3F2B8C1E-9D4A-4B7E-A1C3-5E6F7A8B9C0D')
  })
  it('tanpa tanda hubung (32 karakter)', () => {
    const s = formatUuid(u, { uppercase: false, hyphens: false })
    expect(s).toBe('3f2b8c1e9d4a4b7ea1c35e6f7a8b9c0d')
    expect(s).toHaveLength(32)
    expect(formatUuid(u, { uppercase: true, hyphens: false })).toBe('3F2B8C1E9D4A4B7EA1C35E6F7A8B9C0D')
  })
})

describe('validateCount', () => {
  it('menerima 1 sampai 50', () => {
    expect(validateCount('1')).toEqual({ ok: true, count: 1 })
    expect(validateCount('50')).toEqual({ ok: true, count: 50 })
  })
  it('menolak di luar batas, desimal, kosong, dan teks', () => {
    for (const v of ['0', '-3', '51', '100', '2,5', '2.5', '', 'abc', null, undefined]) expect(validateCount(v).ok, String(v)).toBe(false)
    const d = validateCount('2,5')
    expect(!d.ok && d.error).toMatch(/bilangan bulat/)
  })
})
