import { parseIntegerInput, roundTo } from '@/lib/format'
import { cleanFloat, parseUnitInput } from '@/lib/units'

/**
 * Logika Kalkulator Biaya Listrik (murni) agar mudah diuji.
 *
 *   Pemakaian harian (kWh)  = Daya (W) × Lama pemakaian (jam) × Jumlah unit ÷ 1.000
 *   Pemakaian bulanan (kWh) = Pemakaian harian × 30
 *   Biaya harian            = Pemakaian harian × Tarif per kWh
 *   Biaya bulanan           = Pemakaian bulanan × Tarif per kWh
 *   Biaya tahunan           = Pemakaian harian × 365 × Tarif per kWh
 */

export const MAX_WATT = 100_000
export const MAX_HOURS = 24
export const MAX_UNITS = 1000
export const MAX_TARIFF = 100_000

/**
 * Pilihan cepat tarif referensi rumah tangga PLN (Rp/kWh, sebelum pajak/PPJ).
 * Angka ini mengikuti pemberitaan tarif PLN tahun 2026 dan bisa berubah sewaktu-waktu
 * mengikuti kebijakan resmi PLN/pemerintah. Pengguna selalu bisa mengisi tarif sendiri.
 */
export const TARIFF_PRESETS = [
  { id: '1352', value: 1352, label: 'Rp1.352', description: '900 VA (RTM)' },
  { id: '1444.70', value: 1444.7, label: 'Rp1.444,70', description: '1.300–2.200 VA' },
  { id: '1699.53', value: 1699.53, label: 'Rp1.699,53', description: '3.500 VA ke atas' },
] as const

export type TariffChoice = (typeof TARIFF_PRESETS)[number]['id'] | 'manual'

export interface ElectricityResult {
  watt: number
  hours: number
  units: number
  tariff: number
  dailyKwh: number
  monthlyKwh: number
  yearlyKwh: number
  dailyCost: number
  monthlyCost: number
  yearlyCost: number
}

export function calculateElectricity(watt: number, hours: number, units: number, tariff: number): ElectricityResult {
  if (!(watt > 0) || !(hours > 0) || !(tariff > 0)) throw new RangeError('Daya, lama pemakaian, dan tarif harus lebih dari nol.')
  if (hours > MAX_HOURS) throw new RangeError('Lama pemakaian maksimal 24 jam.')
  if (!Number.isInteger(units) || units < 1 || units > MAX_UNITS) throw new RangeError('Jumlah unit harus 1 sampai 1.000.')
  const dailyKwh = cleanFloat((watt * hours * units) / 1000)
  const monthlyKwh = cleanFloat(dailyKwh * 30)
  const yearlyKwh = cleanFloat(dailyKwh * 365)
  return {
    watt,
    hours,
    units,
    tariff,
    dailyKwh,
    monthlyKwh,
    yearlyKwh,
    dailyCost: roundTo(dailyKwh * tariff, 2),
    monthlyCost: roundTo(monthlyKwh * tariff, 2),
    yearlyCost: roundTo(yearlyKwh * tariff, 2),
  }
}

export interface ElectricityInput {
  watt: string
  hours: string
  units: string
  tariff: string
}

export type ElectricityErrors = Partial<Record<keyof ElectricityInput, string>>

function decimalPlaces(text: string): number {
  const comma = text.indexOf(',')
  if (comma !== -1) return text.length - comma - 1
  // Titik + tepat 3 angka dibaca ribuan oleh parseUnitInput, bukan desimal.
  if (/^\d{1,3}(\.\d{3})+$/.test(text)) return 0
  const dot = text.indexOf('.')
  return dot === -1 ? 0 : text.length - dot - 1
}

export function resolveTariff(choice: TariffChoice, manual: string | null | undefined): { value?: number; error?: string } {
  if (choice !== 'manual') {
    const preset = TARIFF_PRESETS.find((p) => p.id === choice)
    return preset ? { value: preset.value } : { error: 'Pilih tarif listrik.' }
  }
  const raw = (manual ?? '').replace(/\s+/g, '').replace(/^rp/i, '')
  const p = parseUnitInput(raw)
  if (p.status === 'empty') return { error: 'Masukkan tarif listrik per kWh.' }
  if (p.status === 'invalid') return { error: 'Tarif hanya boleh berisi angka, contoh: 1.444,70.' }
  if (p.value < 0) return { error: 'Tarif tidak boleh negatif.' }
  if (p.value === 0) return { error: 'Tarif harus lebih dari Rp0.' }
  if (p.value > MAX_TARIFF) return { error: 'Tarif maksimal Rp100.000 per kWh.' }
  if (decimalPlaces(raw) > 2) return { error: 'Tarif maksimal 2 angka di belakang koma, contoh: 1.444,70.' }
  return { value: p.value }
}

export function validateElectricityInput(
  input: { [K in keyof ElectricityInput]?: string | null },
  choice: TariffChoice,
):
  | { ok: true; watt: number; hours: number; units: number; tariff: number }
  | { ok: false; errors: ElectricityErrors } {
  const errors: ElectricityErrors = {}

  const w = parseUnitInput(input.watt ?? '')
  if (w.status === 'empty') errors.watt = 'Masukkan daya perangkat dalam watt.'
  else if (w.status === 'invalid') errors.watt = 'Daya hanya boleh berisi angka, contoh: 100 atau 7,5.'
  else if (w.value < 0) errors.watt = 'Daya tidak boleh negatif.'
  else if (w.value === 0) errors.watt = 'Daya harus lebih dari 0 watt.'
  else if (w.value > MAX_WATT) errors.watt = 'Daya maksimal 100.000 watt.'

  const h = parseUnitInput(input.hours ?? '')
  if (h.status === 'empty') errors.hours = 'Masukkan lama pemakaian per hari.'
  else if (h.status === 'invalid') errors.hours = 'Lama pemakaian hanya boleh berisi angka, contoh: 8 atau 1,5.'
  else if (h.value < 0) errors.hours = 'Lama pemakaian tidak boleh negatif.'
  else if (h.value === 0) errors.hours = 'Lama pemakaian harus lebih dari 0 jam.'
  else if (h.value > MAX_HOURS) errors.hours = 'Lama pemakaian maksimal 24 jam per hari.'

  const u = parseIntegerInput(input.units ?? '')
  if (u.status === 'empty') errors.units = 'Masukkan jumlah unit. Isi 1 jika hanya satu perangkat.'
  else if (u.status === 'decimal') errors.units = 'Jumlah unit harus bilangan bulat, tanpa koma. Contoh: 2.'
  else if (u.status === 'invalid') errors.units = 'Jumlah unit hanya boleh berisi angka, contoh: 2.'
  else if (u.value < 0) errors.units = 'Jumlah unit tidak boleh negatif.'
  else if (u.value === 0) errors.units = 'Jumlah unit minimal 1.'
  else if (u.value > MAX_UNITS) errors.units = 'Jumlah unit maksimal 1.000.'

  const t = resolveTariff(choice, input.tariff)
  if (t.error) errors.tariff = t.error

  if (Object.keys(errors).length > 0 || w.status !== 'ok' || h.status !== 'ok' || u.status !== 'ok' || t.value === undefined) {
    return { ok: false, errors }
  }
  return { ok: true, watt: w.value, hours: h.value, units: u.value, tariff: t.value }
}
