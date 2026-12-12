import { parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator BEP (Break Even Point / titik impas), murni tanpa tampilan agar mudah diuji.
 *
 * Rumus (sesuai Master Blueprint):
 *   Margin kontribusi = Harga jual per unit − Biaya variabel per unit
 *   BEP unit          = Biaya tetap / Margin kontribusi  (dibulatkan ke atas)
 *   BEP Rupiah        = BEP unit × Harga jual per unit
 *
 * BEP unit dibulatkan ke atas (Math.ceil) karena produk tidak bisa dijual setengah.
 * Harga jual wajib lebih besar dari biaya variabel; jika tidak, BEP tidak pernah tercapai.
 */

/** Batas nominal yang diterima: Rp1 triliun (sama dengan tools lain). */
export const MAX_AMOUNT = 1_000_000_000_000
/**
 * Batas omzet hasil: Rp10.000 triliun. Di atas ini angka desimal komputer
 * bisa kehilangan presisi sampai sen, jadi kalkulator meminta pengguna memeriksa input.
 */
export const MAX_RESULT = 10_000_000_000_000

export interface BepResult {
  fixedCost: number
  price: number
  variableCost: number
  /** Harga jual − biaya variabel per unit. */
  contribution: number
  /** BEP teoritis: biaya tetap ÷ margin kontribusi sebelum dibulatkan (2 desimal), bisa pecahan. */
  bepUnitsExact: number
  /** Omzet BEP teoritis: BEP teoritis × harga jual, tepat saat pendapatan = total biaya (2 desimal). */
  bepRevenueExact: number
  /** Biaya tetap ÷ margin kontribusi, dibulatkan ke atas (unit bulat minimum yang harus terjual). */
  bepUnits: number
  /** BEP unit (sudah dibulatkan) × harga jual: omzet pada jumlah produk minimum. */
  bepRevenue: number
  /** Total biaya saat BEP unit terjual: biaya tetap + biaya variabel × BEP unit. */
  totalCostAtBep: number
  /** Sisa untung kecil akibat pembulatan ke atas (omzet BEP − total biaya). Selalu ≥ 0. */
  surplusAtBep: number
}

/**
 * Menghitung BEP dari angka yang sudah pasti sah
 * (biaya tetap > 0, harga jual > 0, biaya variabel ≥ 0, harga jual > biaya variabel).
 */
export function calculateBep(fixedCost: number, price: number, variableCost: number): BepResult {
  if (!(fixedCost > 0) || !Number.isFinite(fixedCost)) throw new RangeError('Biaya tetap harus lebih dari nol.')
  if (!(price > 0) || !Number.isFinite(price)) throw new RangeError('Harga jual harus lebih dari nol.')
  if (!(variableCost >= 0) || !Number.isFinite(variableCost)) throw new RangeError('Biaya variabel tidak boleh negatif.')
  if (!(price > variableCost)) throw new RangeError('Harga jual harus lebih besar dari biaya variabel.')

  const contribution = roundTo(price - variableCost, 2)
  const exactUnits = fixedCost / contribution
  const bepUnits = Math.ceil(exactUnits)
  const bepRevenue = roundTo(bepUnits * price, 2)
  const totalCostAtBep = roundTo(fixedCost + bepUnits * variableCost, 2)
  return {
    fixedCost,
    price,
    variableCost,
    contribution,
    bepUnitsExact: roundTo(exactUnits, 2),
    bepRevenueExact: roundTo(exactUnits * price, 2),
    bepUnits,
    bepRevenue,
    totalCostAtBep,
    surplusAtBep: roundTo(bepRevenue - totalCostAtBep, 2),
  }
}

export interface BepInput {
  fixedCost: string
  price: string
  variableCost: string
}

/** Input dari luar boleh kosong, null, atau undefined: semuanya dianggap kolom kosong. */
export type BepRawInput = { [K in keyof BepInput]?: string | null }

export type BepErrors = Partial<Record<keyof BepInput, string>>

export type BepValidation =
  | { ok: true; fixedCost: number; price: number; variableCost: number }
  | { ok: false; errors: BepErrors }

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateBepInput(input: BepRawInput): BepValidation {
  const errors: BepErrors = {}

  const fixed = parseRupiahInput(input.fixedCost ?? '')
  if (fixed.status === 'empty') errors.fixedCost = 'Masukkan total biaya tetap.'
  else if (fixed.status === 'invalid') errors.fixedCost = 'Biaya tetap hanya boleh berisi angka, contoh: 1.000.000.'
  else if (fixed.value < 0) errors.fixedCost = 'Biaya tetap tidak boleh negatif.'
  else if (fixed.value === 0) errors.fixedCost = 'Biaya tetap harus lebih dari Rp0. Tanpa biaya tetap, kamu sudah impas sejak produk pertama.'
  else if (fixed.value > MAX_AMOUNT) errors.fixedCost = 'Biaya tetap terlalu besar. Maksimal Rp1 triliun.'

  const price = parseRupiahInput(input.price ?? '')
  if (price.status === 'empty') errors.price = 'Masukkan harga jual per produk.'
  else if (price.status === 'invalid') errors.price = 'Harga jual hanya boleh berisi angka, contoh: 50.000.'
  else if (price.value < 0) errors.price = 'Harga jual tidak boleh negatif.'
  else if (price.value === 0) errors.price = 'Harga jual harus lebih dari Rp0.'
  else if (price.value > MAX_AMOUNT) errors.price = 'Harga jual terlalu besar. Maksimal Rp1 triliun.'

  const variable = parseRupiahInput(input.variableCost ?? '')
  if (variable.status === 'empty') errors.variableCost = 'Masukkan biaya variabel per produk. Isi 0 jika tidak ada.'
  else if (variable.status === 'invalid') errors.variableCost = 'Biaya variabel hanya boleh berisi angka, contoh: 30.000.'
  else if (variable.value < 0) errors.variableCost = 'Biaya variabel tidak boleh negatif.'
  else if (variable.value > MAX_AMOUNT) errors.variableCost = 'Biaya variabel terlalu besar. Maksimal Rp1 triliun.'

  if (!errors.price && !errors.variableCost && price.status === 'ok' && variable.status === 'ok' && price.value <= variable.value) {
    errors.variableCost =
      price.value === variable.value
        ? 'BEP tidak dapat dicapai: biaya variabel sama dengan harga jual, jadi setiap penjualan tidak menyisakan uang untuk menutup biaya tetap. Naikkan harga jual atau turunkan biaya variabel.'
        : 'BEP tidak dapat dicapai: biaya variabel lebih besar dari harga jual, jadi setiap produk yang terjual justru menambah rugi. Naikkan harga jual atau turunkan biaya variabel.'
  }

  if (
    Object.keys(errors).length === 0 &&
    fixed.status === 'ok' &&
    price.status === 'ok' &&
    variable.status === 'ok' &&
    Math.ceil(fixed.value / (price.value - variable.value)) * price.value > MAX_RESULT
  ) {
    errors.variableCost =
      'Hasilnya terlalu besar untuk dihitung akurat (omzet BEP di atas Rp10.000 triliun). Selisih harga jual dan biaya variabel terlalu kecil dibanding biaya tetap. Periksa kembali angkanya.'
  }

  if (Object.keys(errors).length > 0 || fixed.status !== 'ok' || price.status !== 'ok' || variable.status !== 'ok') {
    return { ok: false, errors }
  }
  return { ok: true, fixedCost: fixed.value, price: price.value, variableCost: variable.value }
}
