import { createLinearConverter, type LinearUnit } from '@/lib/units'

/**
 * Konversi Kecepatan. Satuan dasar: meter per detik (m/s).
 * Rumus: Hasil = Nilai × faktor satuan asal ÷ faktor satuan tujuan.
 * 1 km/jam = 1.000 m ÷ 3.600 detik. 1 knot = 1 mil laut (1.852 m) per jam.
 */
export type SpeedUnitId = 'ms' | 'kmh' | 'mph' | 'kn' | 'fts'

export const SPEED_UNITS: readonly LinearUnit<SpeedUnitId>[] = [
  { id: 'ms', name: 'Meter per detik', symbol: 'm/s', factor: 1 },
  { id: 'kmh', name: 'Kilometer per jam', symbol: 'km/jam', factor: 1000 / 3600 },
  { id: 'mph', name: 'Mil per jam', symbol: 'mph', factor: 0.44704 },
  { id: 'kn', name: 'Knot', symbol: 'kn', factor: 1852 / 3600 },
  { id: 'fts', name: 'Kaki per detik', symbol: 'ft/s', factor: 0.3048 },
]

export const speedConverter = createLinearConverter(SPEED_UNITS, 'kecepatan', '72 atau 12,5')

export const convertSpeed = speedConverter.convert
export const validateSpeed = speedConverter.validate
