import { formatNumber, parseIntegerInput } from '@/lib/format'
import { cryptoFill, randomInt, secureShuffle, type RandomFill } from '@/lib/random'

/**
 * Logika Password Generator (murni, tanpa tampilan) agar mudah diuji.
 *
 * - Pengacakan memakai crypto.getRandomValues (lihat src/lib/random.ts), bukan Math.random().
 * - Setiap jenis karakter yang dipilih DIJAMIN muncul minimal 1 kali: satu karakter diambil dari
 *   setiap jenis, sisanya dari gabungan semua jenis, lalu seluruh urutan diacak ulang.
 * - Password hanya dibuat di browser. Tidak dikirim ke server dan tidak disimpan.
 */

export const MIN_LENGTH = 6
export const MAX_LENGTH = 128
export const DEFAULT_LENGTH = 16

export type CharsetKey = 'upper' | 'lower' | 'digits' | 'symbols'

export const CHARSET_KEYS: CharsetKey[] = ['upper', 'lower', 'digits', 'symbols']

export const CHARSETS: Record<CharsetKey, string> = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{}|;:,.<>?',
}

/** Karakter yang mudah tertukar saat dibaca atau diketik ulang. */
export const AMBIGUOUS = '0O1lI'

export interface PasswordOptions {
  upper: boolean
  lower: boolean
  digits: boolean
  symbols: boolean
  /** true: buang 0, O, 1, l, I. */
  avoidAmbiguous: boolean
}

export const DEFAULT_OPTIONS: PasswordOptions = { upper: true, lower: true, digits: true, symbols: true, avoidAmbiguous: false }

/** Kumpulan karakter per jenis yang aktif (sudah tanpa karakter ambigu jika diminta). */
export function activeCharsets(options: PasswordOptions): string[] {
  return CHARSET_KEYS.filter((k) => options[k]).map((k) =>
    options.avoidAmbiguous ? [...CHARSETS[k]].filter((c) => !AMBIGUOUS.includes(c)).join('') : CHARSETS[k],
  )
}

export type LengthCheck = { ok: true; length: number } | { ok: false; error: string }

export function validateLength(raw: string | null | undefined): LengthCheck {
  const p = parseIntegerInput(raw ?? '')
  const range = `${MIN_LENGTH} sampai ${MAX_LENGTH} karakter`
  if (p.status === 'empty') return { ok: false, error: `Panjang password masih kosong. Isi angka ${range}.` }
  if (p.status === 'decimal') return { ok: false, error: `Panjang password harus bilangan bulat (tanpa koma), ${range}.` }
  if (p.status !== 'ok') return { ok: false, error: `Panjang password harus berupa angka, ${range}.` }
  if (p.value < MIN_LENGTH) return { ok: false, error: `Panjang password minimal ${MIN_LENGTH} karakter agar tidak mudah ditebak.` }
  if (p.value > MAX_LENGTH) return { ok: false, error: `Panjang password maksimal ${formatNumber(MAX_LENGTH, 0)} karakter.` }
  return { ok: true, length: p.value }
}

export function validateOptions(options: PasswordOptions): string | undefined {
  if (activeCharsets(options).length === 0) return 'Pilih minimal satu jenis karakter (huruf besar, huruf kecil, angka, atau simbol).'
  return undefined
}

/**
 * Membuat password. Melempar error jika opsi tidak sah (selalu validasi dulu di tampilan).
 * `fill` bisa diganti di tes; bawaan memakai crypto.getRandomValues.
 */
export function generatePassword(length: number, options: PasswordOptions, fill: RandomFill = cryptoFill): string {
  const sets = activeCharsets(options)
  if (sets.length === 0) throw new Error('Tidak ada jenis karakter yang dipilih')
  if (!Number.isInteger(length) || length < MIN_LENGTH || length > MAX_LENGTH) throw new RangeError('Panjang di luar batas')
  const pool = sets.join('')
  const chars = sets.map((set) => set[randomInt(set.length, fill)])
  while (chars.length < length) chars.push(pool[randomInt(pool.length, fill)])
  return secureShuffle(chars, fill).join('')
}

export type StrengthLevel = 'Lemah' | 'Sedang' | 'Kuat' | 'Sangat Kuat'

export interface Strength {
  level: StrengthLevel
  /** Perkiraan entropi: panjang × log2(jumlah karakter yang mungkin). */
  bits: number
  poolSize: number
}

/**
 * Kekuatan password acak dihitung dari entropi (bit):
 *   < 40 bit Lemah, 40–59 Sedang, 60–79 Kuat, ≥ 80 Sangat Kuat.
 */
export function passwordStrength(length: number, options: PasswordOptions): Strength {
  const poolSize = activeCharsets(options).join('').length
  const bits = poolSize > 1 ? length * Math.log2(poolSize) : 0
  const level: StrengthLevel = bits < 40 ? 'Lemah' : bits < 60 ? 'Sedang' : bits < 80 ? 'Kuat' : 'Sangat Kuat'
  return { level, bits, poolSize }
}
