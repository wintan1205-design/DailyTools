import { parseIntegerInput, roundTo } from '@/lib/format'
import { cleanFloat, parseUnitInput } from '@/lib/units'

/**
 * Logika Kalkulator Kebutuhan Cat (murni) agar mudah diuji.
 *
 *   Luas kotor        = Panjang dinding × Tinggi dinding
 *   Luas bersih       = Luas kotor − Luas pintu/jendela (harus lebih kecil dari luas kotor)
 *   Total luas cat    = Luas bersih × Jumlah lapisan
 *   Kebutuhan cat (L) = Total luas cat ÷ Daya sebar (m² per liter)
 *   Kaleng 2,5 L      = Kebutuhan cat ÷ 2,5 (dibulatkan ke atas)
 *   Pail 20 L         = Kebutuhan cat ÷ 20 (dibulatkan ke atas)
 */

export const CAN_LITERS = 2.5
export const PAIL_LITERS = 20
export const MAX_LENGTH = 10_000
export const MAX_HEIGHT = 1_000
export const MAX_COATS = 5
export const MAX_COVERAGE = 100
export const DEFAULT_COATS = '2'
export const DEFAULT_COVERAGE = '10'

export interface PaintResult {
  length: number
  height: number
  coats: number
  coverage: number
  openings: number
  grossArea: number
  netArea: number
  paintedArea: number
  liters: number
  cans: number
  pails: number
}

/** Pembulatan ke atas yang aman dari sisa float (7,5 ÷ 2,5 = 3, bukan 3,0000000001 → 4). */
function ceilSafe(value: number): number {
  return Math.ceil(roundTo(value, 9))
}

export function calculatePaint(length: number, height: number, coats: number, coverage: number, openings: number): PaintResult {
  if (!(length > 0) || !(height > 0) || !(coverage > 0)) throw new RangeError('Panjang, tinggi, dan daya sebar harus lebih dari nol.')
  if (!Number.isInteger(coats) || coats < 1 || coats > MAX_COATS) throw new RangeError('Jumlah lapisan harus 1 sampai 5.')
  const grossArea = cleanFloat(length * height)
  if (!(openings >= 0) || openings >= grossArea) throw new RangeError('Luas pintu/jendela harus lebih kecil dari luas dinding.')
  const netArea = cleanFloat(grossArea - openings)
  const paintedArea = cleanFloat(netArea * coats)
  const liters = cleanFloat(paintedArea / coverage)
  return {
    length,
    height,
    coats,
    coverage,
    openings,
    grossArea,
    netArea,
    paintedArea,
    liters,
    cans: ceilSafe(liters / CAN_LITERS),
    pails: ceilSafe(liters / PAIL_LITERS),
  }
}

export interface PaintInput {
  length: string
  height: string
  coats: string
  coverage: string
  openings: string
}

export type PaintErrors = Partial<Record<keyof PaintInput, string>>

function checkPositive(raw: string | null | undefined, label: string, max: number, maxText: string, example: string) {
  const p = parseUnitInput(raw ?? '')
  if (p.status === 'empty') return { error: `Masukkan ${label.toLowerCase()}.` }
  if (p.status === 'invalid') return { error: `${label} hanya boleh berisi angka, contoh: ${example}.` }
  if (p.value < 0) return { error: `${label} tidak boleh negatif.` }
  if (p.value === 0) return { error: `${label} harus lebih dari 0.` }
  if (p.value > max) return { error: `${label} maksimal ${maxText}.` }
  return { value: p.value }
}

export function validatePaintInput(input: { [K in keyof PaintInput]?: string | null }):
  | { ok: true; length: number; height: number; coats: number; coverage: number; openings: number }
  | { ok: false; errors: PaintErrors } {
  const errors: PaintErrors = {}
  const length = checkPositive(input.length, 'Panjang dinding', MAX_LENGTH, '10.000 meter', '12 atau 4,5')
  const height = checkPositive(input.height, 'Tinggi dinding', MAX_HEIGHT, '1.000 meter', '3 atau 2,8')
  const coverage = checkPositive(input.coverage, 'Daya sebar cat', MAX_COVERAGE, '100 m² per liter', '10 atau 12,5')
  if (length.error) errors.length = length.error
  if (height.error) errors.height = height.error
  if (coverage.error) errors.coverage = coverage.error

  const c = parseIntegerInput(input.coats ?? '')
  if (c.status === 'empty') errors.coats = 'Masukkan jumlah lapisan, biasanya 2.'
  else if (c.status === 'decimal') errors.coats = 'Jumlah lapisan harus bilangan bulat, tanpa koma. Contoh: 2.'
  else if (c.status === 'invalid') errors.coats = 'Jumlah lapisan hanya boleh berisi angka, contoh: 2.'
  else if (c.value < 1) errors.coats = 'Jumlah lapisan minimal 1.'
  else if (c.value > MAX_COATS) errors.coats = 'Jumlah lapisan maksimal 5.'

  // Kosong dianggap 0 (tidak ada pintu/jendela).
  const o = parseUnitInput(input.openings ?? '')
  let openings = 0
  if (o.status === 'invalid') errors.openings = 'Luas pintu/jendela hanya boleh berisi angka, contoh: 2,5.'
  else if (o.status === 'ok') {
    if (o.value < 0) errors.openings = 'Luas pintu/jendela tidak boleh negatif.'
    else openings = o.value
  }
  if (length.value !== undefined && height.value !== undefined && !errors.openings) {
    const gross = cleanFloat(length.value * height.value)
    if (openings >= gross) {
      errors.openings = `Luas pintu/jendela harus lebih kecil dari luas dinding (${formatArea(gross)} m²).`
    }
  }

  if (
    Object.keys(errors).length > 0 ||
    length.value === undefined ||
    height.value === undefined ||
    coverage.value === undefined ||
    c.status !== 'ok'
  ) {
    return { ok: false, errors }
  }
  return { ok: true, length: length.value, height: height.value, coats: c.value, coverage: coverage.value, openings }
}

function formatArea(v: number): string {
  return new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(roundTo(v, 2))
}
