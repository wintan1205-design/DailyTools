import { parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Target Penjualan (murni, tanpa tampilan) agar mudah diuji.
 *
 * Rumus:
 *   Target unit         = ⌈Target omzet / Harga jual⌉        (dibulatkan ke atas)
 *   Target unit harian  = ⌈Target unit / Jumlah hari⌉        (dibulatkan ke atas)
 *   Target omzet harian = Target omzet / Jumlah hari
 *   Omzet jika target unit tercapai = Target unit × Harga jual
 *
 * Karena dibulatkan ke atas, omzet jika target unit tercapai tidak pernah
 * lebih kecil dari target omzet.
 */

/** Batas nominal: Rp1 triliun (sama dengan tools lain). */
export const MAX_AMOUNT = 1_000_000_000_000
/** Batas jumlah hari: 3.650 hari (sekitar 10 tahun). */
export const MAX_DAYS = 3_650

export interface SalesTargetResult {
  targetRevenue: number
  price: number
  days: number
  /** Jumlah produk yang harus terjual (bulat, dibulatkan ke atas). */
  units: number
  /** Produk per hari (bulat, dibulatkan ke atas). */
  dailyUnits: number
  /** Target omzet ÷ jumlah hari, dibulatkan 2 desimal. */
  dailyRevenue: number
  /** Target unit × harga jual. Selalu ≥ target omzet. */
  achievedRevenue: number
}

/**
 * Menghitung target penjualan dari angka yang sudah pasti sah
 * (target omzet > 0, harga jual > 0, jumlah hari bilangan bulat ≥ 1).
 */
export function calculateSalesTarget(targetRevenue: number, price: number, days: number): SalesTargetResult {
  if (!(targetRevenue > 0) || !Number.isFinite(targetRevenue)) throw new RangeError('Target omzet harus lebih dari nol.')
  if (!(price > 0) || !Number.isFinite(price)) throw new RangeError('Harga jual harus lebih dari nol.')
  if (!Number.isInteger(days) || days < 1) throw new RangeError('Jumlah hari harus bilangan bulat minimal 1.')

  let units = Math.ceil(targetRevenue / price)
  // Pengaman tambahan terhadap pembulatan biner: omzet tercapai tidak boleh di bawah target.
  if (units * price < targetRevenue) units += 1
  return {
    targetRevenue,
    price,
    days,
    units,
    dailyUnits: Math.ceil(units / days),
    dailyRevenue: roundTo(targetRevenue / days, 2),
    achievedRevenue: roundTo(units * price, 2),
  }
}

export interface SalesTargetInput {
  targetRevenue: string
  price: string
  days: string
}

/** Input dari luar boleh kosong, null, atau undefined: semuanya dianggap kolom kosong. */
export type SalesTargetRawInput = { [K in keyof SalesTargetInput]?: string | null }

export type SalesTargetErrors = Partial<Record<keyof SalesTargetInput, string>>

export type SalesTargetValidation =
  | { ok: true; targetRevenue: number; price: number; days: number }
  | { ok: false; errors: SalesTargetErrors }

/** Membaca jumlah hari: hanya bilangan bulat. Angka desimal dikenali agar bisa ditolak dengan pesan jelas. */
type ParsedDays = { status: 'empty' } | { status: 'invalid' } | { status: 'decimal' } | { status: 'ok'; value: number }

function parseDays(raw: string): ParsedDays {
  const text = raw.replace(/\s+/g, '').replace(/hari$/i, '')
  if (text === '') return { status: 'empty' }
  if (/^-?\d+$/.test(text)) {
    const value = Number(text)
    if (!Number.isSafeInteger(value)) return { status: 'invalid' }
    return { status: 'ok', value: Object.is(value, -0) ? 0 : value }
  }
  if (/^-?(\d+[.,]\d+|[.,]\d+)$/.test(text)) return { status: 'decimal' }
  return { status: 'invalid' }
}

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateSalesTargetInput(input: SalesTargetRawInput): SalesTargetValidation {
  const errors: SalesTargetErrors = {}

  const target = parseRupiahInput(input.targetRevenue ?? '')
  if (target.status === 'empty') errors.targetRevenue = 'Masukkan target omzet.'
  else if (target.status === 'invalid') errors.targetRevenue = 'Target omzet hanya boleh berisi angka, contoh: 10.000.000.'
  else if (target.value < 0) errors.targetRevenue = 'Target omzet tidak boleh negatif.'
  else if (target.value === 0) errors.targetRevenue = 'Target omzet harus lebih dari Rp0.'
  else if (target.value > MAX_AMOUNT) errors.targetRevenue = 'Target omzet terlalu besar. Maksimal Rp1 triliun.'

  const price = parseRupiahInput(input.price ?? '')
  if (price.status === 'empty') errors.price = 'Masukkan harga jual per produk.'
  else if (price.status === 'invalid') errors.price = 'Harga jual hanya boleh berisi angka, contoh: 100.000.'
  else if (price.value < 0) errors.price = 'Harga jual tidak boleh negatif.'
  else if (price.value === 0) errors.price = 'Harga jual harus lebih dari Rp0 agar jumlah produk bisa dihitung.'
  else if (price.value > MAX_AMOUNT) errors.price = 'Harga jual terlalu besar. Maksimal Rp1 triliun.'

  const days = parseDays(input.days ?? '')
  if (days.status === 'empty') errors.days = 'Masukkan jumlah hari penjualan.'
  else if (days.status === 'decimal') errors.days = 'Jumlah hari harus bilangan bulat, tanpa koma. Contoh: 20.'
  else if (days.status === 'invalid') errors.days = 'Jumlah hari hanya boleh berisi angka bulat, contoh: 30.'
  else if (days.value < 0) errors.days = 'Jumlah hari tidak boleh negatif.'
  else if (days.value === 0) errors.days = 'Jumlah hari minimal 1.'
  else if (days.value > MAX_DAYS) errors.days = 'Jumlah hari terlalu besar. Maksimal 3650 hari (sekitar 10 tahun).'

  if (Object.keys(errors).length > 0 || target.status !== 'ok' || price.status !== 'ok' || days.status !== 'ok') {
    return { ok: false, errors }
  }
  return { ok: true, targetRevenue: target.value, price: price.value, days: days.value }
}
