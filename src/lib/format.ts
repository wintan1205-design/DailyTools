/**
 * Format dan baca angka gaya Indonesia.
 * - Pemisah ribuan: titik (1.000.000)
 * - Pemisah desimal: koma (12,5)
 *
 * Semua fungsi di sini murni (tanpa efek samping) sehingga mudah diuji.
 */

const LOCALE = 'id-ID'

/**
 * Membulatkan ke sejumlah angka desimal dengan aman.
 * Menghindari masalah pembulatan biner, misalnya 1.005 → 1.01 (bukan 1.00).
 */
export function roundTo(value: number, decimals = 2): number {
  if (!Number.isFinite(value)) return value
  const factor = 10 ** decimals
  const rounded = Math.round((value + Math.sign(value) * Number.EPSILON * Math.abs(value)) * factor) / factor
  return Object.is(rounded, -0) ? 0 : rounded
}

/** Format angka biasa: 1234567,5 → "1.234.567,5". */
export function formatNumber(value: number, maxDecimals = 2): string {
  return new Intl.NumberFormat(LOCALE, { maximumFractionDigits: maxDecimals }).format(roundTo(value, maxDecimals))
}

/**
 * Format Rupiah: 1500000 → "Rp1.500.000".
 * Sen hanya ditampilkan jika ada, misalnya Rp1.999,88.
 */
export function formatRupiah(value: number): string {
  const v = roundTo(value, 2)
  const sign = v < 0 ? '-' : ''
  const body = new Intl.NumberFormat(LOCALE, {
    minimumFractionDigits: Number.isInteger(v) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(v))
  return `${sign}Rp${body}`
}

/** Format persentase: 12.5 → "12,5%". */
export function formatPercent(value: number, maxDecimals = 2): string {
  return `${formatNumber(value, maxDecimals)}%`
}

/**
 * Hasil membaca teks input angka.
 * - `empty`: kolom kosong
 * - `invalid`: bukan angka yang sah
 * - `ok`: angka berhasil dibaca
 */
export type ParsedNumber =
  | { status: 'empty' }
  | { status: 'invalid' }
  | { status: 'ok'; value: number }

/**
 * Membaca input nominal Rupiah (bilangan bulat) yang memakai titik ribuan.
 * Contoh sah: "150000", "150.000", "Rp150.000", " 1.000.000 ".
 * Tanda minus dikenali agar bisa ditolak oleh validasi (bukan diam-diam dihapus).
 */
export function parseRupiahInput(raw: string): ParsedNumber {
  const text = raw.replace(/\s+/g, '').replace(/^rp/i, '')
  if (text === '') return { status: 'empty' }
  if (!/^-?\d{1,3}(\.\d{3})*$|^-?\d+$/.test(text)) return { status: 'invalid' }
  const value = Number(text.replace(/\./g, ''))
  if (!Number.isSafeInteger(value)) return { status: 'invalid' }
  return { status: 'ok', value: Object.is(value, -0) ? 0 : value }
}

/**
 * Membaca input desimal seperti persentase.
 * Koma atau titik sama-sama diterima sebagai pemisah desimal: "12,5" atau "12.5".
 * Tidak memakai pemisah ribuan (persentase jarang ribuan).
 */
export function parseDecimalInput(raw: string): ParsedNumber {
  const text = raw.replace(/\s+/g, '').replace(/%$/, '')
  if (text === '') return { status: 'empty' }
  if (!/^-?(\d+([.,]\d*)?|[.,]\d+)$/.test(text)) return { status: 'invalid' }
  const value = Number(text.replace(',', '.'))
  if (!Number.isFinite(value)) return { status: 'invalid' }
  return { status: 'ok', value: Object.is(value, -0) ? 0 : value }
}

/**
 * Merapikan teks nominal saat diketik: hanya angka, diberi titik ribuan.
 * "1500000" → "1.500.000". Tanda minus di depan dipertahankan agar validasi
 * bisa memberi pesan yang jelas.
 */
export function formatRupiahTyping(raw: string): string {
  const negative = raw.trim().startsWith('-')
  const digits = raw.replace(/\D/g, '').replace(/^0+(?=\d)/, '')
  if (digits === '') return negative ? '-' : ''
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return negative ? `-${grouped}` : grouped
}

/**
 * Hasil membaca input bilangan bulat (tenor, jangka waktu, jumlah orang).
 * `decimal` dipisahkan dari `invalid` agar angka seperti "2,5" bisa ditolak
 * dengan pesan yang jelas, bukan diam-diam berubah menjadi 25.
 */
export type ParsedInteger = ParsedNumber | { status: 'decimal' }

/**
 * Membaca input bilangan bulat tanpa pemisah ribuan.
 * Contoh sah: "12", " 600 ", "-3" (minus dikenali agar bisa ditolak validasi).
 * "2,5" atau "2.5" → `decimal`. Huruf atau simbol lain → `invalid`.
 */
export function parseIntegerInput(raw: string): ParsedInteger {
  const text = raw.replace(/\s+/g, '')
  if (text === '') return { status: 'empty' }
  if (/^-?\d+$/.test(text)) {
    const value = Number(text)
    if (!Number.isSafeInteger(value)) return { status: 'invalid' }
    return { status: 'ok', value: Object.is(value, -0) ? 0 : value }
  }
  if (/^-?(\d+[.,]\d*|[.,]\d+)$/.test(text)) return { status: 'decimal' }
  return { status: 'invalid' }
}
