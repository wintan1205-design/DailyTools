import { createLinearConverter, type LinearUnit } from '@/lib/units'

/**
 * Konversi Volume. Satuan dasar: liter.
 * Rumus: Hasil = Nilai × faktor satuan asal ÷ faktor satuan tujuan.
 * 1 mL = 1 cm³ (cc), 1 L = 1.000 mL. Takaran dapur memakai ukuran standar metrik:
 * gelas 250 mL, sendok makan 15 mL, sendok teh 5 mL.
 */
export type VolumeUnitId = 'm3' | 'l' | 'ml' | 'cc' | 'galus' | 'galuk' | 'cup' | 'sdm' | 'sdt'

export const VOLUME_UNITS: readonly LinearUnit<VolumeUnitId>[] = [
  { id: 'm3', name: 'Meter kubik', symbol: 'm³', factor: 1000 },
  { id: 'l', name: 'Liter', symbol: 'L', factor: 1 },
  { id: 'ml', name: 'Mililiter', symbol: 'mL', factor: 0.001 },
  { id: 'cc', name: 'Sentimeter kubik / cc', symbol: 'cm³', factor: 0.001 },
  { id: 'galus', name: 'Galon AS', symbol: 'gal US', factor: 3.785411784 },
  { id: 'galuk', name: 'Galon Inggris', symbol: 'gal UK', factor: 4.54609 },
  { id: 'cup', name: 'Gelas / cup 250 mL', symbol: 'gelas', factor: 0.25 },
  { id: 'sdm', name: 'Sendok makan 15 mL', symbol: 'sdm', factor: 0.015 },
  { id: 'sdt', name: 'Sendok teh 5 mL', symbol: 'sdt', factor: 0.005 },
]

export const volumeConverter = createLinearConverter(VOLUME_UNITS, 'volume', '2,5 atau 1')

export const convertVolume = volumeConverter.convert
export const validateVolume = volumeConverter.validate
