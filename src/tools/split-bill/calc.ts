import { parseDecimalInput, parseIntegerInput, parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Split Bill / patungan tagihan (murni, tanpa tampilan) agar mudah diuji.
 *
 * Pajak dan service charge sama-sama dihitung dari SUBTOTAL awal:
 *   Pajak              = Subtotal × (Pajak % / 100)
 *   Service charge     = Subtotal × (Service % / 100)
 *   Total akhir        = Subtotal + Pajak + Service charge
 *   Patungan per orang = Total akhir / Jumlah orang
 *   Saran pembulatan   = ceil(Patungan per orang / 1000) × 1000
 */

export const MAX_SUBTOTAL = 1_000_000_000_000
export const MAX_PERCENT = 100
export const MIN_PEOPLE = 2
export const MAX_PEOPLE = 1000
export const ROUNDING_STEP = 1000

export interface SplitBillResult {
  subtotal: number
  taxRate: number
  serviceRate: number
  people: number
  /** Nominal pajak, dibulatkan ke sen. */
  tax: number
  /** Nominal service charge, dibulatkan ke sen. */
  service: number
  /** Total tagihan akhir, dibulatkan ke sen. */
  total: number
  /** Patungan eksak per orang, dibulatkan ke sen. */
  perPerson: number
  /** Patungan per orang dibulatkan ke atas ke Rp1.000 terdekat. */
  perPersonRounded: number
  /** Total yang terkumpul jika semua membayar nominal pembulatan. */
  roundedCollected: number
  /** Kelebihan dari pembulatan (roundedCollected − total), dibulatkan ke sen. */
  roundingSurplus: number
}

/** Membulatkan ke atas ke kelipatan Rp1.000. Galat biner kecil dibuang dulu (57.000,0000001 tetap 57.000). */
export function roundUpToThousand(value: number): number {
  return Math.ceil(roundTo(value, 6) / ROUNDING_STEP) * ROUNDING_STEP
}

/** Menghitung patungan dari angka yang sudah pasti sah. */
export function calculateSplitBill(subtotal: number, taxRate: number, serviceRate: number, people: number): SplitBillResult {
  if (!(subtotal > 0) || !Number.isFinite(subtotal)) throw new RangeError('Subtotal harus lebih dari nol.')
  if (!(taxRate >= 0 && taxRate <= MAX_PERCENT)) throw new RangeError('Pajak harus 0% sampai 100%.')
  if (!(serviceRate >= 0 && serviceRate <= MAX_PERCENT)) throw new RangeError('Service charge harus 0% sampai 100%.')
  if (!Number.isInteger(people) || people < MIN_PEOPLE || people > MAX_PEOPLE) {
    throw new RangeError('Jumlah orang harus bilangan bulat 2–1000.')
  }
  const tax = subtotal * (taxRate / 100)
  const service = subtotal * (serviceRate / 100)
  const total = subtotal + tax + service
  const perPerson = total / people
  const perPersonRounded = roundUpToThousand(perPerson)
  const roundedCollected = perPersonRounded * people
  return {
    subtotal,
    taxRate,
    serviceRate,
    people,
    tax: roundTo(tax, 2),
    service: roundTo(service, 2),
    total: roundTo(total, 2),
    perPerson: roundTo(perPerson, 2),
    perPersonRounded,
    roundedCollected,
    roundingSurplus: roundTo(roundedCollected - total, 2),
  }
}

export interface SplitBillInput {
  subtotal: string
  tax: string
  service: string
  people: string
}

/** Input dari luar boleh kosong, null, atau undefined: semuanya dianggap kolom kosong. */
export type SplitBillRawInput = { [K in keyof SplitBillInput]?: string | null }

export type SplitBillErrors = Partial<Record<keyof SplitBillInput, string>>

export type SplitBillValidation =
  | { ok: true; subtotal: number; tax: number; service: number; people: number }
  | { ok: false; errors: SplitBillErrors }

/** Persentase opsional: kosong dianggap 0%. */
function checkOptionalPercent(raw: string | null | undefined, name: string): { value: number } | { error: string } {
  const parsed = parseDecimalInput(raw ?? '')
  if (parsed.status === 'empty') return { value: 0 }
  if (parsed.status === 'invalid') return { error: `${name} hanya boleh berisi angka, contoh: 10 atau 5,5. Kosongkan jika tidak ada.` }
  if (parsed.value < 0) return { error: `${name} tidak boleh negatif.` }
  if (parsed.value > MAX_PERCENT) return { error: `${name} maksimal 100%.` }
  return { value: parsed.value }
}

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateSplitBillInput(input: SplitBillRawInput): SplitBillValidation {
  const errors: SplitBillErrors = {}

  const subtotal = parseRupiahInput(input.subtotal ?? '')
  if (subtotal.status === 'empty') errors.subtotal = 'Masukkan subtotal tagihan.'
  else if (subtotal.status === 'invalid') errors.subtotal = 'Subtotal hanya boleh berisi angka, contoh: 200.000.'
  else if (subtotal.value < 0) errors.subtotal = 'Subtotal tidak boleh negatif.'
  else if (subtotal.value === 0) errors.subtotal = 'Subtotal harus lebih dari Rp0.'
  else if (subtotal.value > MAX_SUBTOTAL) errors.subtotal = 'Subtotal terlalu besar. Maksimal Rp1 triliun.'

  const tax = checkOptionalPercent(input.tax, 'Pajak')
  if ('error' in tax) errors.tax = tax.error
  const service = checkOptionalPercent(input.service, 'Service charge')
  if ('error' in service) errors.service = service.error

  const people = parseIntegerInput(input.people ?? '')
  if (people.status === 'empty') errors.people = 'Masukkan jumlah orang yang ikut patungan.'
  else if (people.status === 'decimal') errors.people = 'Jumlah orang harus bilangan bulat, tanpa koma. Contoh: 4.'
  else if (people.status === 'invalid') errors.people = 'Jumlah orang hanya boleh berisi angka bulat, contoh: 4.'
  else if (people.value < 0) errors.people = 'Jumlah orang tidak boleh negatif.'
  else if (people.value < MIN_PEOPLE) errors.people = 'Jumlah orang minimal 2 agar tagihan bisa dibagi.'
  else if (people.value > MAX_PEOPLE) errors.people = 'Jumlah orang maksimal 1000.'

  if (Object.keys(errors).length > 0 || subtotal.status !== 'ok' || people.status !== 'ok' || 'error' in tax || 'error' in service) {
    return { ok: false, errors }
  }
  return { ok: true, subtotal: subtotal.value, tax: tax.value, service: service.value, people: people.value }
}
