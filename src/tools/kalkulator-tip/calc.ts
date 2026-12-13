import { parseDecimalInput, parseIntegerInput, parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Tip (murni, tanpa tampilan) agar mudah diuji.
 *
 * Rumus:
 *   Tip                    = Total tagihan × Persentase tip / 100
 *   Total pembayaran       = Total tagihan + Tip
 *   Tip per orang          = Tip ÷ Jumlah orang
 *   Total bayar per orang  = Total pembayaran ÷ Jumlah orang
 */

/** Batas total tagihan: Rp1 triliun (sama dengan tools lain). */
export const MAX_BILL = 1_000_000_000_000
/** Tip maksimal 100% dari tagihan. */
export const MAX_RATE = 100
/** Jumlah orang maksimal. */
export const MAX_PEOPLE = 1000

export interface TipResult {
  bill: number
  rate: number
  people: number
  /** Nominal tip, sampai sen. */
  tip: number
  /** Tagihan + tip, sampai sen. */
  total: number
  /** Tip ÷ jumlah orang, sampai sen. */
  tipPerPerson: number
  /** Total pembayaran ÷ jumlah orang, sampai sen. */
  totalPerPerson: number
}

/** Menghitung tip dari angka yang sudah pasti sah. */
export function calculateTip(bill: number, rate: number, people: number): TipResult {
  if (!(bill > 0) || !Number.isFinite(bill)) throw new RangeError('Total tagihan harus lebih dari nol.')
  if (!(rate >= 0 && rate <= MAX_RATE)) throw new RangeError('Persentase tip harus antara 0% dan 100%.')
  if (!Number.isInteger(people) || people < 1 || people > MAX_PEOPLE) {
    throw new RangeError('Jumlah orang harus bilangan bulat 1 sampai 1.000.')
  }
  const tip = roundTo((bill * rate) / 100, 2)
  const total = roundTo(bill + tip, 2)
  return {
    bill,
    rate,
    people,
    tip,
    total,
    tipPerPerson: roundTo(tip / people, 2),
    totalPerPerson: roundTo(total / people, 2),
  }
}

export interface TipInput {
  bill: string
  rate: string
  people: string
}

/** Input dari luar boleh kosong, null, atau undefined: semuanya dianggap kolom kosong. */
export type TipRawInput = { [K in keyof TipInput]?: string | null }

export type TipErrors = Partial<Record<keyof TipInput, string>>

export type TipValidation =
  | { ok: true; bill: number; rate: number; people: number }
  | { ok: false; errors: TipErrors }

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateTipInput(input: TipRawInput): TipValidation {
  const errors: TipErrors = {}

  const bill = parseRupiahInput(input.bill ?? '')
  if (bill.status === 'empty') errors.bill = 'Masukkan total tagihan.'
  else if (bill.status === 'invalid') errors.bill = 'Total tagihan hanya boleh berisi angka, contoh: 200.000.'
  else if (bill.value < 0) errors.bill = 'Total tagihan tidak boleh negatif.'
  else if (bill.value === 0) errors.bill = 'Total tagihan harus lebih dari Rp0.'
  else if (bill.value > MAX_BILL) errors.bill = 'Total tagihan terlalu besar. Maksimal Rp1 triliun.'

  const rate = parseDecimalInput(input.rate ?? '')
  if (rate.status === 'empty') errors.rate = 'Masukkan persentase tip. Isi 0 jika tidak memberi tip.'
  else if (rate.status === 'invalid') errors.rate = 'Persentase tip hanya boleh berisi angka, contoh: 10 atau 7,5.'
  else if (rate.value < 0) errors.rate = 'Persentase tip tidak boleh negatif.'
  else if (rate.value > MAX_RATE) errors.rate = 'Persentase tip maksimal 100%.'

  const people = parseIntegerInput(input.people ?? '')
  if (people.status === 'empty') errors.people = 'Masukkan jumlah orang. Isi 1 jika dibayar sendiri.'
  else if (people.status === 'decimal') errors.people = 'Jumlah orang harus bilangan bulat, tanpa koma. Contoh: 3.'
  else if (people.status === 'invalid') errors.people = 'Jumlah orang hanya boleh berisi angka, contoh: 2.'
  else if (people.value < 0) errors.people = 'Jumlah orang tidak boleh negatif.'
  else if (people.value === 0) errors.people = 'Jumlah orang minimal 1.'
  else if (people.value > MAX_PEOPLE) errors.people = 'Jumlah orang maksimal 1.000.'

  if (Object.keys(errors).length > 0 || bill.status !== 'ok' || rate.status !== 'ok' || people.status !== 'ok') {
    return { ok: false, errors }
  }
  return { ok: true, bill: bill.value, rate: rate.value, people: people.value }
}
