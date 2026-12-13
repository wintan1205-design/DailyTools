import type { ParsedNumber } from './format'

/**
 * Bantuan bersama untuk tools Unit Converter (panjang, berat, suhu, luas, volume, kecepatan).
 * Semua fungsi murni sehingga mudah diuji.
 */

/** Satu satuan dalam sebuah kategori konversi. */
export interface UnitDef<Id extends string = string> {
  id: Id
  /** Nama lengkap, misalnya "Kilometer". */
  name: string
  /** Simbol singkat, misalnya "km". */
  symbol: string
}

/** Satuan linear: nilai dalam satuan dasar = nilai × factor. */
export interface LinearUnit<Id extends string = string> extends UnitDef<Id> {
  factor: number
}

/** Label pilihan dropdown: "Kilometer (km)". */
export function unitLabel(u: UnitDef): string {
  return `${u.name} (${u.symbol})`
}

/**
 * Angka penting yang dipertahankan (14 dari ± 15–16 yang dimiliki angka komputer) setelah konversi. Membuang galat floating-point
 * seperti 25,400000000000002 → 25,4, tetapi tetap jauh lebih teliti daripada yang ditampilkan.
 */
export const SIGNIFICANT_DIGITS = 14

/** Membulatkan ke 14 angka penting dan mengubah -0 menjadi 0. */
export function cleanFloat(value: number): number {
  if (!Number.isFinite(value) || value === 0) return 0
  const rounded = Number(value.toPrecision(SIGNIFICANT_DIGITS))
  return Object.is(rounded, -0) ? 0 : rounded
}

/**
 * Konversi linear: value (satuan asal) → satuan tujuan.
 * Jika satuan asal dan tujuan sama, nilai dikembalikan persis apa adanya.
 */
export function convertLinear<Id extends string>(value: number, from: LinearUnit<Id>, to: LinearUnit<Id>): number {
  if (from.id === to.id) return Object.is(value, -0) ? 0 : value
  return cleanFloat((value * from.factor) / to.factor)
}

/**
 * Membaca angka input konverter (boleh desimal, boleh negatif untuk suhu).
 * - Koma = desimal: "2,5", "1.250,5".
 * - Titik diikuti tepat 3 angka (bukan diawali 0) = ribuan: "1.000" → 1000, "1.000.000".
 * - Titik lain = desimal (gaya keyboard HP): "2.5", "0.500", "1.25".
 */
export function parseUnitInput(raw: string): ParsedNumber {
  const text = raw.replace(/\s+/g, '')
  if (text === '') return { status: 'empty' }
  let normalized: string | null = null
  if (text.includes(',')) {
    if (/^-?(\d{1,3}(\.\d{3})+|\d+)?,\d*$/.test(text) && /\d/.test(text)) {
      normalized = text.replace(/\./g, '').replace(',', '.')
    }
  } else if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(text)) {
    normalized = text.replace(/\./g, '')
  } else if (/^-?(\d+(\.\d*)?|\.\d+)$/.test(text)) {
    normalized = text
  }
  if (normalized === null) return { status: 'invalid' }
  if (normalized.endsWith('.')) normalized = normalized.slice(0, -1)
  if (normalized === '-' || normalized === '') return { status: 'invalid' }
  const value = Number(normalized)
  if (!Number.isFinite(value)) return { status: 'invalid' }
  return { status: 'ok', value: Object.is(value, -0) ? 0 : value }
}

const SUPERSCRIPT: Record<string, string> = {
  '-': '⁻',
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
}

/** Desimal maksimal untuk angka biasa (spesifikasi: 6–8 angka di belakang koma). */
const MAX_DECIMALS = 8
/** Untuk pecahan sangat kecil, tetap tampilkan sekitar 6 angka penting. */
const SMALL_SIGNIFICANT = 6

/**
 * Format hasil konversi gaya Indonesia, tanpa nol berlebih di belakang koma.
 * - 2500 → "2.500", 25.4 → "25,4", 0.000189393939 → "0,000189394"
 * - Pecahan sangat kecil (di bawah 0,000000000000001) memakai pangkat sepuluh: "1,5 × 10⁻¹⁸".
 */
export function formatUnitNumber(value: number): string {
  if (!Number.isFinite(value)) return '-'
  const v = cleanFloat(value)
  if (v === 0) return '0'
  const abs = Math.abs(v)
  if (abs < 1e-15) {
    const [mantissa, exp] = v.toExponential(SMALL_SIGNIFICANT - 1).split('e')
    const m = new Intl.NumberFormat('id-ID', { maximumFractionDigits: SMALL_SIGNIFICANT - 1 }).format(Number(mantissa))
    const e = String(Number(exp))
      .split('')
      .map((c) => SUPERSCRIPT[c] ?? c)
      .join('')
    return `${m} × 10${e}`
  }
  const decimals = abs >= 0.01 ? MAX_DECIMALS : Math.min(20, Math.max(MAX_DECIMALS, -Math.floor(Math.log10(abs)) + SMALL_SIGNIFICANT - 1))
  return new Intl.NumberFormat('id-ID', { maximumFractionDigits: decimals }).format(v)
}

/** Format angka + simbol satuan: "5.000 m", "212 °F". */
export function formatWithUnit(value: number, unit: UnitDef): string {
  return `${formatUnitNumber(value)} ${unit.symbol}`
}

/** Batas nilai input untuk panjang, berat, luas, volume, kecepatan: 1 triliun. */
export const MAX_LINEAR_INPUT = 1_000_000_000_000

export type UnitValueValidation = { ok: true; value: number } | { ok: false; error: string }

/**
 * Validasi umum untuk konverter yang nilainya tidak boleh negatif.
 * `noun` contohnya "panjang" → "Masukkan nilai panjang."
 */
export function validateNonNegativeUnitValue(
  raw: string | null | undefined,
  noun: string,
  example: string,
  max = MAX_LINEAR_INPUT,
): UnitValueValidation {
  const parsed = parseUnitInput(typeof raw === 'string' ? raw : '')
  if (parsed.status === 'empty') return { ok: false, error: `Masukkan nilai ${noun} yang ingin dikonversi.` }
  if (parsed.status === 'invalid') return { ok: false, error: `Nilai ${noun} hanya boleh berisi angka, contoh: ${example}.` }
  if (parsed.value < 0) return { ok: false, error: `Nilai ${noun} tidak boleh negatif.` }
  if (parsed.value > max) return { ok: false, error: `Nilai ${noun} terlalu besar. Maksimal 1 triliun (1.000.000.000.000).` }
  return { ok: true, value: parsed.value }
}

/** Mencari satuan berdasarkan id; null jika id tidak dikenal. */
export function findUnit<U extends UnitDef>(units: readonly U[], id: string | null | undefined): U | null {
  return units.find((u) => u.id === id) ?? null
}

/** Konverter yang dipakai komponen UnitConverter (linear maupun suhu). */
export interface UnitConverter<Id extends string = string> {
  units: readonly UnitDef<Id>[]
  /** Memeriksa teks input untuk satuan asal tertentu. */
  validate: (raw: string | null | undefined, fromId: Id) => UnitValueValidation
  /** Mengonversi angka yang sudah sah. Melempar RangeError jika input di luar batas. */
  convert: (value: number, fromId: Id, toId: Id) => number
}

/** Membuat konverter linear (semua kategori selain suhu). */
export function createLinearConverter<Id extends string>(
  units: readonly LinearUnit<Id>[],
  noun: string,
  example: string,
): UnitConverter<Id> {
  const get = (id: Id) => {
    const u = findUnit(units, id)
    if (!u) throw new RangeError(`Satuan tidak dikenal: ${String(id)}`)
    return u
  }
  return {
    units,
    validate: (raw) => validateNonNegativeUnitValue(raw, noun, example),
    convert: (value, fromId, toId) => {
      const from = get(fromId)
      const to = get(toId)
      if (!Number.isFinite(value) || value < 0 || value > MAX_LINEAR_INPUT) {
        throw new RangeError(`Nilai ${noun} harus antara 0 dan 1 triliun.`)
      }
      return convertLinear(value, from, to)
    },
  }
}
