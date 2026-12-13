import { createLinearConverter, type LinearUnit } from '@/lib/units'

/**
 * Konversi Berat (massa). Satuan dasar: kilogram.
 * Rumus: Hasil = Nilai × faktor satuan asal ÷ faktor satuan tujuan.
 * Ons Indonesia = 100 gram (hektogram), berbeda dengan ounce internasional (± 28,35 gram).
 */
export type WeightUnitId = 't' | 'kw' | 'kg' | 'ons' | 'g' | 'mg' | 'lb' | 'oz'

export const WEIGHT_UNITS: readonly LinearUnit<WeightUnitId>[] = [
  { id: 't', name: 'Ton', symbol: 't', factor: 1000 },
  { id: 'kw', name: 'Kuintal', symbol: 'kw', factor: 100 },
  { id: 'kg', name: 'Kilogram', symbol: 'kg', factor: 1 },
  { id: 'ons', name: 'Ons Indonesia / Hektogram', symbol: 'ons', factor: 0.1 },
  { id: 'g', name: 'Gram', symbol: 'g', factor: 0.001 },
  { id: 'mg', name: 'Miligram', symbol: 'mg', factor: 0.000001 },
  { id: 'lb', name: 'Pon / Pound', symbol: 'lb', factor: 0.45359237 },
  { id: 'oz', name: 'Ounce internasional', symbol: 'oz', factor: 0.028349523125 },
]

export const weightConverter = createLinearConverter(WEIGHT_UNITS, 'berat', '5 atau 2,5')

export const convertWeight = weightConverter.convert
export const validateWeight = weightConverter.validate
