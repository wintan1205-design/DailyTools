import { createLinearConverter, type LinearUnit } from '@/lib/units'

/**
 * Konversi Luas. Satuan dasar: meter persegi (m²).
 * Rumus: Hasil = Nilai × faktor satuan asal ÷ faktor satuan tujuan.
 * 1 hektare = 100 are = 10.000 m².
 */
export type AreaUnitId = 'km2' | 'ha' | 'a' | 'm2' | 'cm2' | 'mi2' | 'ac' | 'ft2'

export const AREA_UNITS: readonly LinearUnit<AreaUnitId>[] = [
  { id: 'km2', name: 'Kilometer persegi', symbol: 'km²', factor: 1_000_000 },
  { id: 'ha', name: 'Hektare', symbol: 'ha', factor: 10_000 },
  { id: 'a', name: 'Are', symbol: 'a', factor: 100 },
  { id: 'm2', name: 'Meter persegi', symbol: 'm²', factor: 1 },
  { id: 'cm2', name: 'Sentimeter persegi', symbol: 'cm²', factor: 0.0001 },
  { id: 'mi2', name: 'Mil persegi', symbol: 'mi²', factor: 2_589_988.110336 },
  { id: 'ac', name: 'Acre', symbol: 'ac', factor: 4046.8564224 },
  { id: 'ft2', name: 'Kaki persegi', symbol: 'ft²', factor: 0.09290304 },
]

export const areaConverter = createLinearConverter(AREA_UNITS, 'luas', '2 atau 0,5')

export const convertArea = areaConverter.convert
export const validateArea = areaConverter.validate
