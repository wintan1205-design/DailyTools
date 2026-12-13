import { formatNumber, parseDecimalInput, parseIntegerInput } from './format'

/**
 * Pemeriksa kolom angka bersama untuk tools Education (IPK, IPS, nilai, bobot).
 * Semua fungsi murni dan menerima null/undefined (dianggap kolom kosong),
 * sehingga tidak pernah menghasilkan NaN atau Infinity.
 */

export interface FieldCheck {
  value?: number
  error?: string
}

/** Jumlah angka di belakang koma/titik desimal. "3,75" → 2, "4" → 0. */
export function decimalPlaces(raw: string): number {
  const text = raw.replace(/\s+/g, '').replace(/%$/, '')
  const sep = Math.max(text.indexOf(','), text.indexOf('.'))
  return sep === -1 ? 0 : text.length - sep - 1
}

export interface DecimalRule {
  /** Nama kolom dalam pesan, misalnya "IPS Semester 1". */
  label: string
  min: number
  max: number
  /** true: nilai harus LEBIH dari min (misalnya bobot > 0). */
  minExclusive?: boolean
  maxDecimals: number
  /** Contoh pengisian di pesan error, misalnya "3,75". */
  example: string
  /** Satuan di belakang angka batas, misalnya "%". */
  suffix?: string
}

/** Membaca angka desimal (koma atau titik) dan memeriksa batasnya. */
export function checkDecimal(raw: string | null | undefined, rule: DecimalRule): FieldCheck {
  const text = raw ?? ''
  const p = parseDecimalInput(text)
  const s = rule.suffix ?? ''
  const min = `${formatNumber(rule.min, 2)}${s}`
  const max = `${formatNumber(rule.max, 2)}${s}`
  if (p.status === 'empty') return { error: `Masukkan ${rule.label}.` }
  if (p.status === 'invalid') return { error: `${rule.label} hanya boleh berisi angka, contoh: ${rule.example}.` }
  if (p.value < 0 && rule.min >= 0) return { error: `${rule.label} tidak boleh negatif.` }
  if (rule.minExclusive ? p.value <= rule.min : p.value < rule.min) {
    return { error: rule.minExclusive ? `${rule.label} harus lebih dari ${min}.` : `${rule.label} minimal ${min}.` }
  }
  if (p.value > rule.max) return { error: `${rule.label} maksimal ${max}.` }
  if (decimalPlaces(text) > rule.maxDecimals) {
    return { error: `${rule.label} maksimal ${rule.maxDecimals} angka di belakang koma, contoh: ${rule.example}.` }
  }
  return { value: p.value }
}

export interface IntegerRule {
  label: string
  min: number
  max: number
  /** Satuan di pesan, misalnya "SKS". */
  unit: string
}

/** Membaca bilangan bulat (misalnya SKS) dan memeriksa batasnya. */
export function checkInteger(raw: string | null | undefined, rule: IntegerRule): FieldCheck {
  const p = parseIntegerInput(raw ?? '')
  if (p.status === 'empty') return { error: `Masukkan ${rule.label}.` }
  if (p.status === 'decimal') return { error: `${rule.label} harus bilangan bulat, contoh: ${rule.min + 1}.` }
  if (p.status === 'invalid') return { error: `${rule.label} hanya boleh berisi angka bulat.` }
  if (p.value < 0) return { error: `${rule.label} tidak boleh negatif.` }
  if (p.value < rule.min) return { error: `${rule.label} minimal ${rule.min} ${rule.unit}.` }
  if (p.value > rule.max) return { error: `${rule.label} maksimal ${formatNumber(rule.max, 0)} ${rule.unit}.` }
  return { value: p.value }
}
