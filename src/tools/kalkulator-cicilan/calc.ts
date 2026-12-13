import { parseDecimalInput, parseIntegerInput, parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator Cicilan (murni, tanpa tampilan) agar mudah diuji.
 *
 * Dua metode dihitung TERPISAH dan tidak dicampur:
 *
 * A. Flat (bunga dihitung tetap dari pokok awal):
 *    Bunga per bulan        = Pokok × (Bunga tahunan / 100) / 12
 *    Cicilan pokok per bulan = Pokok / Tenor
 *    Cicilan per bulan      = Cicilan pokok per bulan + Bunga per bulan
 *    Total bunga            = Bunga per bulan × Tenor
 *    Total pembayaran       = Pokok + Total bunga
 *
 * B. Efektif / Anuitas (cicilan tetap, porsi bunga menurun):
 *    r = (Bunga tahunan / 100) / 12
 *    r = 0 → Cicilan = Pokok / Tenor
 *    r > 0 → Cicilan = Pokok × (r × (1 + r)^Tenor) / ((1 + r)^Tenor − 1)
 *    Total pembayaran = Cicilan × Tenor
 *    Total bunga      = Total pembayaran − Pokok
 *
 * Perhitungan memakai angka penuh; pembulatan ke sen hanya di hasil akhir.
 */

export const MAX_PRINCIPAL = 1_000_000_000_000
export const MAX_RATE = 100
export const MAX_TENOR = 600

export type InstallmentMethod = 'flat' | 'anuitas'

export const METHOD_LABEL: Record<InstallmentMethod, string> = {
  flat: 'Flat',
  anuitas: 'Efektif (Anuitas)',
}

export interface InstallmentResult {
  method: InstallmentMethod
  principal: number
  annualRate: number
  tenor: number
  /** Cicilan per bulan, dibulatkan ke sen. */
  monthly: number
  /** Total seluruh pembayaran, dibulatkan ke sen. */
  totalPayment: number
  /** Total bunga, dibulatkan ke sen. */
  totalInterest: number
  /** Metode Flat: porsi pokok dan bunga tiap bulan (sama setiap bulan). */
  flatPrincipalPart?: number
  flatInterestPart?: number
  /** Metode Anuitas: porsi bunga dan pokok pada cicilan bulan pertama. */
  firstInterestPart?: number
  firstPrincipalPart?: number
}

function assertInputs(principal: number, annualRate: number, tenor: number) {
  if (!(principal > 0) || !Number.isFinite(principal)) throw new RangeError('Pokok pinjaman harus lebih dari nol.')
  if (!(annualRate >= 0 && annualRate <= MAX_RATE)) throw new RangeError('Suku bunga harus 0% sampai 100%.')
  if (!Number.isInteger(tenor) || tenor < 1 || tenor > MAX_TENOR) throw new RangeError('Tenor harus bilangan bulat 1–600 bulan.')
}

/** Metode Flat. */
export function calculateFlat(principal: number, annualRate: number, tenor: number): InstallmentResult {
  assertInputs(principal, annualRate, tenor)
  const interestPerMonth = (principal * (annualRate / 100)) / 12
  const principalPerMonth = principal / tenor
  const monthly = principalPerMonth + interestPerMonth
  const totalInterest = interestPerMonth * tenor
  const totalPayment = principal + totalInterest
  return {
    method: 'flat',
    principal,
    annualRate,
    tenor,
    monthly: roundTo(monthly, 2),
    totalPayment: roundTo(totalPayment, 2),
    totalInterest: roundTo(totalInterest, 2),
    flatPrincipalPart: roundTo(principalPerMonth, 2),
    flatInterestPart: roundTo(interestPerMonth, 2),
  }
}

/** Metode Efektif (Anuitas). Bunga 0% ditangani tanpa pembagian dengan nol. */
export function calculateAnnuity(principal: number, annualRate: number, tenor: number): InstallmentResult {
  assertInputs(principal, annualRate, tenor)
  const r = annualRate / 100 / 12
  let monthly: number
  if (r === 0) {
    monthly = principal / tenor
  } else {
    const growth = (1 + r) ** tenor
    monthly = (principal * (r * growth)) / (growth - 1)
  }
  const totalPayment = monthly * tenor
  const totalInterest = totalPayment - principal
  const firstInterest = principal * r
  return {
    method: 'anuitas',
    principal,
    annualRate,
    tenor,
    monthly: roundTo(monthly, 2),
    totalPayment: roundTo(totalPayment, 2),
    totalInterest: roundTo(totalInterest, 2),
    firstInterestPart: roundTo(firstInterest, 2),
    firstPrincipalPart: roundTo(monthly - firstInterest, 2),
  }
}

export function calculateInstallment(
  method: InstallmentMethod,
  principal: number,
  annualRate: number,
  tenor: number,
): InstallmentResult {
  return method === 'flat' ? calculateFlat(principal, annualRate, tenor) : calculateAnnuity(principal, annualRate, tenor)
}

export interface InstallmentInput {
  principal: string
  rate: string
  tenor: string
}

/** Input dari luar boleh kosong, null, atau undefined: semuanya dianggap kolom kosong. */
export type InstallmentRawInput = { [K in keyof InstallmentInput]?: string | null }

export type InstallmentErrors = Partial<Record<keyof InstallmentInput, string>>

export type InstallmentValidation =
  | { ok: true; principal: number; rate: number; tenor: number }
  | { ok: false; errors: InstallmentErrors }

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateInstallmentInput(input: InstallmentRawInput): InstallmentValidation {
  const errors: InstallmentErrors = {}

  const principal = parseRupiahInput(input.principal ?? '')
  if (principal.status === 'empty') errors.principal = 'Masukkan pokok pinjaman.'
  else if (principal.status === 'invalid') errors.principal = 'Pokok pinjaman hanya boleh berisi angka, contoh: 12.000.000.'
  else if (principal.value < 0) errors.principal = 'Pokok pinjaman tidak boleh negatif.'
  else if (principal.value === 0) errors.principal = 'Pokok pinjaman harus lebih dari Rp0.'
  else if (principal.value > MAX_PRINCIPAL) errors.principal = 'Pokok pinjaman terlalu besar. Maksimal Rp1 triliun.'

  const rate = parseDecimalInput(input.rate ?? '')
  if (rate.status === 'empty') errors.rate = 'Masukkan suku bunga per tahun. Isi 0 jika tanpa bunga.'
  else if (rate.status === 'invalid') errors.rate = 'Suku bunga hanya boleh berisi angka, contoh: 10 atau 7,5.'
  else if (rate.value < 0) errors.rate = 'Suku bunga tidak boleh negatif.'
  else if (rate.value > MAX_RATE) errors.rate = 'Suku bunga maksimal 100% per tahun.'

  const tenor = parseIntegerInput(input.tenor ?? '')
  if (tenor.status === 'empty') errors.tenor = 'Masukkan tenor dalam bulan.'
  else if (tenor.status === 'decimal') errors.tenor = 'Tenor harus bilangan bulat, tanpa koma. Contoh: 12.'
  else if (tenor.status === 'invalid') errors.tenor = 'Tenor hanya boleh berisi angka bulat, contoh: 24.'
  else if (tenor.value < 0) errors.tenor = 'Tenor tidak boleh negatif.'
  else if (tenor.value === 0) errors.tenor = 'Tenor minimal 1 bulan.'
  else if (tenor.value > MAX_TENOR) errors.tenor = 'Tenor maksimal 600 bulan (50 tahun).'

  if (Object.keys(errors).length > 0 || principal.status !== 'ok' || rate.status !== 'ok' || tenor.status !== 'ok') {
    return { ok: false, errors }
  }
  return { ok: true, principal: principal.value, rate: rate.value, tenor: tenor.value }
}
