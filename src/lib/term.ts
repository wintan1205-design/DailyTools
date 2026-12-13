import { formatNumber } from './format'

/** Satuan jangka waktu yang bisa dipilih pengguna. */
export type TermUnit = 'bulan' | 'tahun'

/** Mengubah jangka waktu ke jumlah bulan: 2 tahun → 24. */
export function toMonths(term: number, unit: TermUnit): number {
  return unit === 'tahun' ? term * 12 : term
}

/** Teks jangka waktu: "18 bulan" atau "2 tahun (24 bulan)". */
export function describeTerm(months: number, unit: TermUnit): string {
  return unit === 'tahun'
    ? `${formatNumber(months / 12, 0)} tahun (${formatNumber(months, 0)} bulan)`
    : `${formatNumber(months, 0)} bulan`
}
