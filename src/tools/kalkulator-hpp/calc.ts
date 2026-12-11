import { parseRupiahInput, roundTo } from '@/lib/format'

/**
 * Logika Kalkulator HPP (Harga Pokok Produksi), murni tanpa tampilan agar mudah diuji.
 *
 * Rumus (sesuai Master Blueprint):
 *   Total biaya produksi = Bahan baku + Tenaga kerja + Biaya operasional
 *   HPP per unit         = Total biaya produksi / Jumlah produk
 */

/** Batas setiap komponen biaya: Rp1 triliun. */
export const MAX_COST = 1_000_000_000_000
/** Batas jumlah produk: 1 miliar unit. */
export const MAX_UNITS = 1_000_000_000

export interface HppResult {
  materials: number
  labor: number
  overhead: number
  units: number
  /** Jumlah ketiga komponen biaya (selalu bilangan bulat Rupiah). */
  totalCost: number
  /** HPP per unit, dibulatkan ke 2 desimal (sen). */
  hppPerUnit: number
  /** Biaya per unit untuk setiap komponen, dibulatkan ke 2 desimal. */
  perUnit: { materials: number; labor: number; overhead: number }
  /** Porsi setiap komponen terhadap total biaya (persen, 2 desimal). */
  share: { materials: number; labor: number; overhead: number }
}

/**
 * Menghitung HPP dari angka yang sudah pasti sah
 * (biaya ≥ 0, total biaya > 0, jumlah produk bilangan bulat ≥ 1).
 */
export function calculateHpp(materials: number, labor: number, overhead: number, units: number): HppResult {
  const totalCost = materials + labor + overhead
  const per = (v: number) => roundTo(v / units, 2)
  const pct = (v: number) => (totalCost > 0 ? roundTo((v / totalCost) * 100, 2) : 0)
  return {
    materials,
    labor,
    overhead,
    units,
    totalCost,
    hppPerUnit: per(totalCost),
    perUnit: { materials: per(materials), labor: per(labor), overhead: per(overhead) },
    share: { materials: pct(materials), labor: pct(labor), overhead: pct(overhead) },
  }
}

export interface HppInput {
  materials: string
  labor: string
  overhead: string
  units: string
}

export type HppErrors = Partial<Record<keyof HppInput, string>>

export type HppValidation =
  | { ok: true; materials: number; labor: number; overhead: number; units: number }
  | { ok: false; errors: HppErrors }

const COST_LABELS: Record<'materials' | 'labor' | 'overhead', string> = {
  materials: 'biaya bahan baku',
  labor: 'biaya tenaga kerja',
  overhead: 'biaya operasional',
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Memeriksa input dari form dan memberi pesan yang mudah dipahami. */
export function validateHppInput(input: HppInput): HppValidation {
  const errors: HppErrors = {}
  const costs = { materials: 0, labor: 0, overhead: 0 }

  for (const field of ['materials', 'labor', 'overhead'] as const) {
    const name = COST_LABELS[field]
    const parsed = parseRupiahInput(input[field])
    if (parsed.status === 'empty') errors[field] = `Masukkan ${name}. Isi 0 jika tidak ada.`
    else if (parsed.status === 'invalid') errors[field] = `${capitalize(name)} hanya boleh berisi angka, contoh: 500.000.`
    else if (parsed.value < 0) errors[field] = `${capitalize(name)} tidak boleh negatif.`
    else if (parsed.value > MAX_COST) errors[field] = `${capitalize(name)} terlalu besar. Maksimal Rp1 triliun.`
    else costs[field] = parsed.value
  }

  const units = parseRupiahInput(input.units)
  if (units.status === 'empty') errors.units = 'Masukkan jumlah produk yang dihasilkan.'
  else if (units.status === 'invalid') errors.units = 'Jumlah produk harus bilangan bulat, contoh: 100.'
  else if (units.value < 0) errors.units = 'Jumlah produk tidak boleh negatif.'
  else if (units.value === 0) errors.units = 'Jumlah produk minimal 1 agar HPP per unit bisa dihitung.'
  else if (units.value > MAX_UNITS) errors.units = 'Jumlah produk terlalu besar. Maksimal 1 miliar unit.'

  const costsOk = !errors.materials && !errors.labor && !errors.overhead
  if (costsOk && costs.materials + costs.labor + costs.overhead === 0) {
    errors.materials = 'Total biaya produksi masih Rp0. Isi minimal satu komponen biaya.'
  }

  if (Object.keys(errors).length > 0 || units.status !== 'ok') return { ok: false, errors }
  return { ok: true, ...costs, units: units.value }
}
