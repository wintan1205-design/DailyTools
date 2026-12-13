import { createLinearConverter, type LinearUnit } from '@/lib/units'

/**
 * Konversi Panjang. Satuan dasar: meter.
 * Rumus: Hasil = Nilai × faktor satuan asal ÷ faktor satuan tujuan.
 * Faktor imperial memakai definisi internasional resmi (1 inci = 2,54 cm persis).
 */
export type LengthUnitId = 'km' | 'm' | 'cm' | 'mm' | 'um' | 'mi' | 'yd' | 'ft' | 'in'

export const LENGTH_UNITS: readonly LinearUnit<LengthUnitId>[] = [
  { id: 'km', name: 'Kilometer', symbol: 'km', factor: 1000 },
  { id: 'm', name: 'Meter', symbol: 'm', factor: 1 },
  { id: 'cm', name: 'Sentimeter', symbol: 'cm', factor: 0.01 },
  { id: 'mm', name: 'Milimeter', symbol: 'mm', factor: 0.001 },
  { id: 'um', name: 'Mikrometer', symbol: 'µm', factor: 0.000001 },
  { id: 'mi', name: 'Mil', symbol: 'mi', factor: 1609.344 },
  { id: 'yd', name: 'Yard', symbol: 'yd', factor: 0.9144 },
  { id: 'ft', name: 'Kaki / Foot', symbol: 'ft', factor: 0.3048 },
  { id: 'in', name: 'Inci / Inch', symbol: 'in', factor: 0.0254 },
]

export const lengthConverter = createLinearConverter(LENGTH_UNITS, 'panjang', '5 atau 2,5')

export const convertLength = lengthConverter.convert
export const validateLength = lengthConverter.validate
