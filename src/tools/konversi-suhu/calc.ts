import { cleanFloat, findUnit, parseUnitInput, type UnitConverter, type UnitDef, type UnitValueValidation } from '@/lib/units'

/**
 * Konversi Suhu. Celsius dipakai sebagai titik tengah:
 *   Ke Celsius:  dari °F: (°F − 32) × 5/9   dari K: K − 273,15   dari °R: °R × 5/4
 *   Dari Celsius: °F = °C × 9/5 + 32         K = °C + 273,15      °R = °C × 4/5
 * Suhu boleh negatif, tetapi tidak boleh di bawah nol mutlak.
 */
export type TemperatureUnitId = 'c' | 'f' | 'k' | 'r'

export const TEMPERATURE_UNITS: readonly UnitDef<TemperatureUnitId>[] = [
  { id: 'c', name: 'Celsius', symbol: '°C' },
  { id: 'f', name: 'Fahrenheit', symbol: '°F' },
  { id: 'k', name: 'Kelvin', symbol: 'K' },
  { id: 'r', name: 'Reamur', symbol: '°R' },
]

/** Nol mutlak di setiap skala. */
export const ABSOLUTE_ZERO: Record<TemperatureUnitId, number> = { c: -273.15, f: -459.67, k: 0, r: -218.52 }

/** Batas atas aman: 1 miliar (pada skala yang dipilih). */
export const MAX_TEMPERATURE = 1_000_000_000

const ABSOLUTE_ZERO_TEXT: Record<TemperatureUnitId, string> = {
  c: '-273,15 °C',
  f: '-459,67 °F',
  k: '0 K',
  r: '-218,52 °R',
}

function toCelsius(value: number, from: TemperatureUnitId): number {
  switch (from) {
    case 'c':
      return value
    case 'f':
      return ((value - 32) * 5) / 9
    case 'k':
      return value - 273.15
    case 'r':
      return (value * 5) / 4
  }
}

function fromCelsius(c: number, to: TemperatureUnitId): number {
  switch (to) {
    case 'c':
      return c
    case 'f':
      return (c * 9) / 5 + 32
    case 'k':
      return c + 273.15
    case 'r':
      return (c * 4) / 5
  }
}

function assertUnit(id: string): asserts id is TemperatureUnitId {
  if (!findUnit(TEMPERATURE_UNITS, id)) throw new RangeError(`Satuan suhu tidak dikenal: ${id}`)
}

/** Mengonversi suhu yang sudah sah. Hasil tidak pernah di bawah nol mutlak. */
export function convertTemperature(value: number, from: TemperatureUnitId, to: TemperatureUnitId): number {
  assertUnit(from)
  assertUnit(to)
  if (!Number.isFinite(value) || value < ABSOLUTE_ZERO[from] || value > MAX_TEMPERATURE) {
    throw new RangeError('Suhu di luar batas (di bawah nol mutlak atau di atas 1 miliar).')
  }
  if (from === to) return Object.is(value, -0) ? 0 : value
  const result = cleanFloat(fromCelsius(toCelsius(value, from), to))
  // Pembulatan bisa menghasilkan -0,0000000000001 di nol mutlak; jangan sampai di bawah batas.
  return Math.max(result, ABSOLUTE_ZERO[to])
}

/** Memeriksa input suhu: boleh negatif, tidak boleh di bawah nol mutlak skala asal. */
export function validateTemperature(raw: string | null | undefined, from: TemperatureUnitId): UnitValueValidation {
  const parsed = parseUnitInput(typeof raw === 'string' ? raw : '')
  if (parsed.status === 'empty') return { ok: false, error: 'Masukkan nilai suhu yang ingin dikonversi.' }
  if (parsed.status === 'invalid') return { ok: false, error: 'Nilai suhu hanya boleh berisi angka, contoh: 100, -10, atau 36,5.' }
  const unit = findUnit(TEMPERATURE_UNITS, from)
  if (!unit) return { ok: false, error: 'Pilih satuan suhu asal.' }
  if (parsed.value < ABSOLUTE_ZERO[unit.id]) {
    return {
      ok: false,
      error: `Suhu ini berada di bawah nol mutlak. Suhu terendah yang mungkin adalah ${ABSOLUTE_ZERO_TEXT[unit.id]}.`,
    }
  }
  if (parsed.value > MAX_TEMPERATURE) return { ok: false, error: 'Nilai suhu terlalu besar. Maksimal 1.000.000.000.' }
  return { ok: true, value: parsed.value }
}

export const temperatureConverter: UnitConverter<TemperatureUnitId> = {
  units: TEMPERATURE_UNITS,
  validate: validateTemperature,
  convert: convertTemperature,
}
