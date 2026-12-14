import { parseRupiahInput, roundTo } from '@/lib/format'
import { cleanFloat, parseUnitInput } from '@/lib/units'

/**
 * Logika Kalkulator Konsumsi BBM (murni) agar mudah diuji.
 *
 * Mode Estimasi Biaya Perjalanan:
 *   Kebutuhan BBM (liter) = Jarak (km) ÷ Konsumsi (km/liter)
 *   Total biaya           = Kebutuhan BBM × Harga per liter
 *   Biaya per km          = Total biaya ÷ Jarak
 * Mode Rasio Konsumsi:
 *   Rasio (km/liter)      = Jarak ÷ BBM terpakai
 *   Liter per 100 km      = BBM terpakai ÷ Jarak × 100
 *   Total biaya           = BBM terpakai × Harga per liter
 */

export type FuelMode = 'biaya' | 'rasio'

export const MAX_AMOUNT = 1_000_000
export const MAX_PRICE = 1_000_000
export const DEFAULT_PRICE = '10.000'

export interface TripCostResult {
  distance: number
  efficiency: number
  /** null jika harga tidak diisi. */
  price: number | null
  liters: number
  cost: number | null
  costPerKm: number | null
}

export function calculateTripCost(distance: number, efficiency: number, price: number | null): TripCostResult {
  if (!(distance > 0) || !(efficiency > 0)) throw new RangeError('Jarak dan konsumsi harus lebih dari nol.')
  if (price !== null && !(price >= 0)) throw new RangeError('Harga BBM tidak boleh negatif.')
  const liters = cleanFloat(distance / efficiency)
  const cost = price === null ? null : roundTo(liters * price, 2)
  return {
    distance,
    efficiency,
    price,
    liters,
    cost,
    costPerKm: price === null ? null : roundTo((liters * price) / distance, 2),
  }
}

export interface EfficiencyResult {
  distance: number
  fuel: number
  price: number | null
  kmPerLiter: number
  litersPer100Km: number
  cost: number | null
}

export function calculateEfficiency(distance: number, fuel: number, price: number | null): EfficiencyResult {
  if (!(distance > 0) || !(fuel > 0)) throw new RangeError('Jarak dan BBM terpakai harus lebih dari nol.')
  if (price !== null && !(price >= 0)) throw new RangeError('Harga BBM tidak boleh negatif.')
  return {
    distance,
    fuel,
    price,
    kmPerLiter: cleanFloat(distance / fuel),
    litersPer100Km: cleanFloat((fuel / distance) * 100),
    cost: price === null ? null : roundTo(fuel * price, 2),
  }
}

export interface FuelInput {
  distance: string
  efficiency: string
  fuel: string
  price: string
}

export type FuelErrors = Partial<Record<keyof FuelInput, string>>

/** Angka > 0 dan ≤ 1.000.000, boleh desimal. */
export function checkPositive(raw: string | null | undefined, label: string, example: string): { value?: number; error?: string } {
  const p = parseUnitInput(raw ?? '')
  if (p.status === 'empty') return { error: `Masukkan ${label}.` }
  if (p.status === 'invalid') return { error: `${capitalize(label)} hanya boleh berisi angka, contoh: ${example}.` }
  if (p.value < 0) return { error: `${capitalize(label)} tidak boleh negatif.` }
  if (p.value === 0) return { error: `${capitalize(label)} harus lebih dari 0.` }
  if (p.value > MAX_AMOUNT) return { error: `${capitalize(label)} maksimal 1.000.000.` }
  return { value: p.value }
}

/** Harga opsional: kosong = tidak dihitung biayanya. */
export function checkPrice(raw: string | null | undefined): { value: number | null; error?: string } {
  const p = parseRupiahInput(raw ?? '')
  if (p.status === 'empty') return { value: null }
  if (p.status === 'invalid') return { value: null, error: 'Harga BBM hanya boleh berisi angka, contoh: 10.000.' }
  if (p.value < 0) return { value: null, error: 'Harga BBM tidak boleh negatif.' }
  if (p.value > MAX_PRICE) return { value: null, error: 'Harga BBM maksimal Rp1.000.000 per liter.' }
  return { value: p.value }
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export function validateTripInput(input: { distance?: string | null; efficiency?: string | null; price?: string | null }):
  | { ok: true; distance: number; efficiency: number; price: number | null }
  | { ok: false; errors: FuelErrors } {
  const d = checkPositive(input.distance, 'jarak tempuh', '150 atau 12,5')
  const e = checkPositive(input.efficiency, 'konsumsi kendaraan', '15 atau 12,5')
  const p = checkPrice(input.price)
  const errors: FuelErrors = {}
  if (d.error) errors.distance = d.error
  if (e.error) errors.efficiency = e.error
  if (p.error) errors.price = p.error
  if (d.value === undefined || e.value === undefined || p.error) return { ok: false, errors }
  return { ok: true, distance: d.value, efficiency: e.value, price: p.value }
}

export function validateEfficiencyInput(input: { distance?: string | null; fuel?: string | null; price?: string | null }):
  | { ok: true; distance: number; fuel: number; price: number | null }
  | { ok: false; errors: FuelErrors } {
  const d = checkPositive(input.distance, 'jarak tempuh', '320 atau 12,5')
  const f = checkPositive(input.fuel, 'jumlah BBM terpakai', '25 atau 7,5')
  const p = checkPrice(input.price)
  const errors: FuelErrors = {}
  if (d.error) errors.distance = d.error
  if (f.error) errors.fuel = f.error
  if (p.error) errors.price = p.error
  if (d.value === undefined || f.value === undefined || p.error) return { ok: false, errors }
  return { ok: true, distance: d.value, fuel: f.value, price: p.value }
}
