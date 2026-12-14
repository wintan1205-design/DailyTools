/**
 * Geometri ikon SakuKira (viewBox 48×48): monogram "SK" garis tunggal (monoline)
 * di dalam busur skala ukur, dengan jarum penunjuk cokelat tembaga.
 * Dipakai bersama oleh komponen Logo dan skrip `scripts/brand-assets.mjs`
 * (favicon, apple-touch-icon, gambar share) agar bentuknya selalu sama.
 */
export const LOGO_PATHS = {
  /** Busur skala ukur (lingkaran terbuka di kiri bawah). */
  arc: 'M14.3 8.03A19 19 0 1 1 34.92 39.78',
  /** Garis-garis skala kecil di sisi dalam busur. */
  ticks:
    'M24.54 6.26L24.73 8.46M27.46 6.26L27.36 7.46M30.35 6.77L30.04 7.93M33.1 7.77L32.17 9.77M35.64 9.24L34.95 10.22M37.88 11.12L37.03 11.97M41.23 15.9L40.14 16.41M42.23 18.65L41.07 18.96M42.74 21.54L40.54 21.73M42.74 24.46L41.54 24.36M42.23 27.35L41.07 27.04M41.23 30.1L39.23 29.17M39.76 32.64L38.78 31.95',
  s: 'M21 16.6C21 13.6 18.6 12 15.2 12C11.4 12 8.6 14.1 8.6 17.4C8.6 21 11.6 22.5 15.2 23.5C19 24.6 22 26.2 22 30.6C22 34.4 19 36.6 15 36.6C11 36.6 8 34.6 8 31.2',
  k: 'M27 12V36.6M27 31.4L34.6 21.6M30.6 27L38 36.6',
  /** Jarum penunjuk (segitiga tembaga). */
  needle: 'M41.6 9.2L36.5 22.7L32.8 20.4Z',
  pivot: { cx: 34.6, cy: 21.6, r: 2.3 },
} as const

export const BRAND_COLORS = {
  ink: '#1C1917',
  copper: '#B4693E',
  cream: '#FAF7F2',
  inkDark: '#F5EFE6',
  copperDark: '#D4885A',
  night: '#141210',
} as const
