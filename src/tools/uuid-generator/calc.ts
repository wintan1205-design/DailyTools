import { parseIntegerInput } from '@/lib/format'

/**
 * Logika UUID Generator (murni, tanpa tampilan) agar mudah diuji.
 *
 * UUID versi 4 (RFC 9562, sebelumnya RFC 4122) = 128 bit acak, dengan:
 *   - 4 bit versi bernilai 0100 (angka "4" di awal kelompok ketiga), dan
 *   - 2 bit varian bernilai 10 (karakter pertama kelompok keempat: 8, 9, a, atau b).
 * Memakai crypto.randomUUID() jika tersedia; jika tidak, dibuat dari crypto.getRandomValues.
 */

export const MIN_COUNT = 1
export const MAX_COUNT = 50

/** Pola UUID v4 standar (huruf kecil, dengan tanda hubung). */
export const UUID_V4_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/

export interface UuidFormat {
  uppercase: boolean
  hyphens: boolean
}

export const DEFAULT_FORMAT: UuidFormat = { uppercase: false, hyphens: true }

/** UUID v4 dari 16 byte acak (dipakai jika crypto.randomUUID tidak tersedia). */
export function uuidFromBytes(bytes: Uint8Array): string {
  if (bytes.length !== 16) throw new RangeError('Butuh tepat 16 byte')
  const b = Uint8Array.from(bytes)
  b[6] = (b[6] & 0x0f) | 0x40 // versi 4
  b[8] = (b[8] & 0x3f) | 0x80 // varian RFC
  const hex = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

type CryptoLike = { randomUUID?: () => string; getRandomValues: <T extends ArrayBufferView>(a: T) => T }

export function generateUuid(c: CryptoLike = globalThis.crypto): string {
  if (typeof c.randomUUID === 'function') return c.randomUUID()
  return uuidFromBytes(c.getRandomValues(new Uint8Array(16)))
}

export function generateUuids(count: number, c: CryptoLike = globalThis.crypto): string[] {
  if (!Number.isInteger(count) || count < MIN_COUNT || count > MAX_COUNT) throw new RangeError('Jumlah di luar batas')
  return Array.from({ length: count }, () => generateUuid(c))
}

/** Mengubah tampilan UUID (huruf kapital / tanpa tanda hubung) tanpa mengubah nilainya. */
export function formatUuid(uuid: string, format: UuidFormat): string {
  let s = uuid.toLowerCase()
  if (!format.hyphens) s = s.replace(/-/g, '')
  return format.uppercase ? s.toUpperCase() : s
}

export type CountCheck = { ok: true; count: number } | { ok: false; error: string }

export function validateCount(raw: string | null | undefined): CountCheck {
  const p = parseIntegerInput(raw ?? '')
  const range = `${MIN_COUNT} sampai ${MAX_COUNT}`
  if (p.status === 'empty') return { ok: false, error: `Jumlah UUID masih kosong. Isi angka ${range}.` }
  if (p.status === 'decimal') return { ok: false, error: `Jumlah UUID harus bilangan bulat (tanpa koma), ${range}.` }
  if (p.status !== 'ok') return { ok: false, error: `Jumlah UUID harus berupa angka, ${range}.` }
  if (p.value < MIN_COUNT) return { ok: false, error: `Jumlah UUID minimal ${MIN_COUNT}.` }
  if (p.value > MAX_COUNT) return { ok: false, error: `Jumlah UUID maksimal ${MAX_COUNT} sekali buat.` }
  return { ok: true, count: p.value }
}
