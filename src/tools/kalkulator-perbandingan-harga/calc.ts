import { formatRupiah, parseRupiahInput, roundTo, type ParsedNumber } from '@/lib/format'

/**
 * Logika Kalkulator Perbandingan Harga (murni, tanpa tampilan) agar mudah diuji.
 *
 * Rumus:
 *   Harga satuan A = Harga A ÷ Isi A
 *   Harga satuan B = Harga B ÷ Isi B
 *   Selisih        = |Harga satuan A − Harga satuan B|
 *   Lebih hemat    = Selisih ÷ Harga satuan yang lebih mahal × 100
 */

/** Batas harga tiap produk: Rp1 triliun (sama dengan tools lain). */
export const MAX_PRICE = 1_000_000_000_000
/** Batas isi / jumlah tiap produk. */
export const MAX_QUANTITY = 1_000_000
/** Isi boleh desimal sampai 6 angka di belakang koma. */
export const MAX_QUANTITY_DECIMALS = 6
/**
 * Batas harga per satuan: Rp1 triliun. Harga per satuan bisa melebihi harga produk
 * jika isinya di bawah 1 (misalnya 0,001). Di atas batas ini angka sen tidak lagi presisi.
 */
export const MAX_UNIT_PRICE = 1_000_000_000_000
/** Harga satuan dianggap sama jika selisihnya sangat kecil (galat pembulatan komputer). */
const RELATIVE_TOLERANCE = 1e-9

export type Cheaper = 'A' | 'B' | 'sama'

export interface PriceComparisonResult {
  priceA: number
  qtyA: number
  priceB: number
  qtyB: number
  /** Harga per satuan, dibulatkan 6 desimal (harga satuan bisa di bawah Rp1). */
  unitA: number
  unitB: number
  cheaper: Cheaper
  /** Selisih harga per satuan (0 jika sama). */
  difference: number
  /** Persen lebih hemat dibanding produk yang lebih mahal, 2 desimal (0 jika sama). */
  savingsPercent: number
}

function assertValid(price: number, qty: number, name: string) {
  if (!(price > 0) || !Number.isFinite(price)) throw new RangeError(`Harga ${name} harus lebih dari nol.`)
  if (!(qty > 0) || !(qty <= MAX_QUANTITY)) throw new RangeError(`Isi ${name} harus lebih dari 0 dan maksimal 1.000.000.`)
  if (price / qty > MAX_UNIT_PRICE) throw new RangeError(`Harga per satuan ${name} melebihi Rp1 triliun.`)
}

/** Membandingkan harga per satuan dua produk dari angka yang sudah pasti sah. */
export function comparePrices(priceA: number, qtyA: number, priceB: number, qtyB: number): PriceComparisonResult {
  assertValid(priceA, qtyA, 'Produk A')
  assertValid(priceB, qtyB, 'Produk B')

  const rawA = priceA / qtyA
  const rawB = priceB / qtyB
  const diff = Math.abs(rawA - rawB)
  const same = diff <= RELATIVE_TOLERANCE * Math.max(rawA, rawB)
  const cheaper: Cheaper = same ? 'sama' : rawA < rawB ? 'A' : 'B'
  const higher = Math.max(rawA, rawB)

  return {
    priceA,
    qtyA,
    priceB,
    qtyB,
    unitA: roundTo(rawA, 6),
    unitB: roundTo(rawB, 6),
    cheaper,
    difference: same ? 0 : roundTo(diff, 6),
    savingsPercent: same ? 0 : roundTo((diff / higher) * 100, 2),
  }
}

/**
 * Format harga per satuan. Di atas Rp1 sama seperti Rupiah biasa (Rp40,50).
 * Di bawah Rp1 ditampilkan sampai 3 angka penting agar tidak menjadi Rp0
 * (misalnya Rp0,0125 per ml).
 */
export function formatUnitPrice(value: number): string {
  if (value === 0 || value >= 1) return formatRupiah(value)
  const body = new Intl.NumberFormat('id-ID', { maximumSignificantDigits: 3 }).format(value)
  return `Rp${body}`
}

/**
 * Membaca isi / jumlah produk yang boleh desimal, mengikuti gaya Indonesia.
 * - Koma = desimal: "0,5", "1,5", "1.250,5".
 * - Titik dengan kelompok 3 angka = ribuan: "1.000" → 1000, "2.500" → 2500.
 * - Titik lain dianggap desimal (gaya keyboard HP): "1.5" → 1,5.
 * Tanda minus dikenali agar bisa ditolak oleh validasi.
 */
export function parseQuantityInput(raw: string): ParsedNumber {
  const text = raw.replace(/\s+/g, '')
  if (text === '') return { status: 'empty' }
  let normalized: string | null = null
  if (text.includes(',')) {
    if (/^-?(\d{1,3}(\.\d{3})+|\d+)?,\d+$/.test(text)) {
      normalized = text.replace(/\./g, '').replace(',', '.')
    }
  } else if (/^-?\d{1,3}(\.\d{3})+$/.test(text)) {
    normalized = text.replace(/\./g, '')
  } else if (/^-?(\d+(\.\d+)?|\.\d+)$/.test(text)) {
    normalized = text
  }
  if (normalized === null) return { status: 'invalid' }
  const value = Number(normalized)
  if (!Number.isFinite(value)) return { status: 'invalid' }
  return { status: 'ok', value: Object.is(value, -0) ? 0 : value }
}

export interface PriceComparisonInput {
  priceA: string
  qtyA: string
  priceB: string
  qtyB: string
}

/** Input dari luar boleh kosong, null, atau undefined: semuanya dianggap kolom kosong. */
export type PriceComparisonRawInput = { [K in keyof PriceComparisonInput]?: string | null }

export type PriceComparisonErrors = Partial<Record<keyof PriceComparisonInput, string>>

export type PriceComparisonValidation =
  | { ok: true; priceA: number; qtyA: number; priceB: number; qtyB: number }
  | { ok: false; errors: PriceComparisonErrors }

function checkPrice(raw: string | null | undefined, name: string): { value?: number; error?: string } {
  const p = parseRupiahInput(raw ?? '')
  if (p.status === 'empty') return { error: `Masukkan harga ${name}.` }
  if (p.status === 'invalid') return { error: `Harga ${name} hanya boleh berisi angka, contoh: 10.000.` }
  if (p.value < 0) return { error: `Harga ${name} tidak boleh negatif.` }
  if (p.value === 0) return { error: `Harga ${name} harus lebih dari Rp0.` }
  if (p.value > MAX_PRICE) return { error: `Harga ${name} terlalu besar. Maksimal Rp1 triliun.` }
  return { value: p.value }
}

/** Jumlah angka di belakang pemisah desimal pada input isi (koma, atau titik yang bukan ribuan). */
function decimalPlaces(raw: string): number {
  const text = raw.replace(/\s+/g, '')
  if (text.includes(',')) return text.length - text.indexOf(',') - 1
  if (/^-?\d{1,3}(\.\d{3})+$/.test(text)) return 0
  const dot = text.indexOf('.')
  return dot === -1 ? 0 : text.length - dot - 1
}

function checkQuantity(raw: string | null | undefined, name: string): { value?: number; error?: string } {
  const q = parseQuantityInput(raw ?? '')
  if (q.status === 'empty') return { error: `Masukkan isi atau jumlah ${name}.` }
  if (q.status === 'invalid') return { error: `Isi ${name} hanya boleh berisi angka. Pakai koma untuk desimal, contoh: 1,5.` }
  if (q.value < 0) return { error: `Isi ${name} tidak boleh negatif.` }
  if (q.value === 0) return { error: `Isi ${name} harus lebih dari 0.` }
  if (q.value > MAX_QUANTITY) return { error: `Isi ${name} terlalu besar. Maksimal 1.000.000.` }
  if (decimalPlaces(raw ?? '') > MAX_QUANTITY_DECIMALS) {
    return { error: `Isi ${name} maksimal 6 angka di belakang koma, contoh: 0,000125.` }
  }
  return { value: q.value }
}

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validatePriceComparisonInput(input: PriceComparisonRawInput): PriceComparisonValidation {
  const priceA = checkPrice(input.priceA, 'Produk A')
  const qtyA = checkQuantity(input.qtyA, 'Produk A')
  const priceB = checkPrice(input.priceB, 'Produk B')
  const qtyB = checkQuantity(input.qtyB, 'Produk B')

  const errors: PriceComparisonErrors = {}
  if (priceA.error) errors.priceA = priceA.error
  if (qtyA.error) errors.qtyA = qtyA.error
  if (priceB.error) errors.priceB = priceB.error
  if (qtyB.error) errors.qtyB = qtyB.error

  if (
    Object.keys(errors).length > 0 ||
    priceA.value === undefined ||
    qtyA.value === undefined ||
    priceB.value === undefined ||
    qtyB.value === undefined
  ) {
    return { ok: false, errors }
  }
  const tooHigh = 'Harga per satuan terlalu besar (di atas Rp1 triliun). Periksa lagi isi produk, mungkin terlalu kecil.'
  if (priceA.value / qtyA.value > MAX_UNIT_PRICE) errors.qtyA = tooHigh
  if (priceB.value / qtyB.value > MAX_UNIT_PRICE) errors.qtyB = tooHigh
  if (errors.qtyA || errors.qtyB) return { ok: false, errors }
  return { ok: true, priceA: priceA.value, qtyA: qtyA.value, priceB: priceB.value, qtyB: qtyB.value }
}
