/**
 * Logika Barcode Generator (murni, tanpa tampilan) agar mudah diuji.
 *
 * Setiap format diubah menjadi daftar "modul": true = garis hitam, false = ruang putih,
 * masing-masing selebar 1 satuan. Tampilan tinggal menggambar modul ini ke canvas.
 *
 *   CODE128 : ASCII 32–126 (huruf, angka, spasi, simbol), 1–80 karakter.
 *             Memakai Code Set B, dan Code Set C (2 digit per simbol) untuk deretan angka panjang
 *             agar barcode lebih pendek. Digit cek = (start + Σ posisi × nilai) mod 103.
 *   EAN-13  : 12 digit (digit cek ke-13 dihitung otomatis) atau 13 digit (digit ceknya diperiksa).
 *             Digit cek = (10 − (Σ digit ganjil × 1 + Σ digit genap × 3) mod 10) mod 10.
 *   CODE39  : A–Z, 0–9, spasi, - . $ / + %, 1–40 karakter. Diapit tanda * (start/stop), tanpa digit cek.
 */

export type BarcodeFormat = 'CODE128' | 'EAN13' | 'CODE39'

export const BARCODE_FORMATS: BarcodeFormat[] = ['CODE128', 'EAN13', 'CODE39']

export const CODE128_MAX = 80
export const CODE39_MAX = 40

export interface Barcode {
  format: BarcodeFormat
  /** Modul garis: true = hitam. Belum termasuk quiet zone (ruang kosong kiri-kanan). */
  modules: boolean[]
  /** Teks di bawah barcode. Untuk EAN-13 sudah termasuk digit cek. */
  text: string
  /** Minimal ruang kosong kiri dan kanan (dalam modul) agar mudah dipindai. */
  quietZone: { left: number; right: number }
  /** EAN-13: indeks modul garis pembatas (guard) yang digambar lebih panjang. */
  guards?: number[]
  /** EAN-13: true jika digit cek dihitung otomatis dari 12 digit. */
  checkDigitAdded?: boolean
}

export type BarcodeResult = { ok: true; barcode: Barcode } | { ok: false; error: string }

/** Mengubah daftar lebar (bergantian hitam, putih, ...) menjadi modul. */
function widthsToModules(widths: string, startBlack = true): boolean[] {
  const out: boolean[] = []
  let black = startBlack
  for (const w of widths) {
    for (let i = 0; i < Number(w); i++) out.push(black)
    black = !black
  }
  return out
}

// ── CODE128 ────────────────────────────────────────────────────────────────
/** Pola lebar garis CODE128 untuk nilai 0–106 (106 = stop). Sumber: ISO/IEC 15417. */
const C128 = [
  '212222', '222122', '222221', '121223', '121322', '131222', '122213', '122312', '132212', '221213',
  '221312', '231212', '112232', '122132', '122231', '113222', '123122', '123221', '223211', '221132',
  '221231', '213212', '223112', '312131', '311222', '321122', '321221', '312212', '322112', '322211',
  '212123', '212321', '232121', '111323', '131123', '131321', '112313', '132113', '132311', '211313',
  '231113', '231311', '112133', '112331', '132131', '113123', '113321', '133121', '313121', '211331',
  '231131', '213113', '213311', '213131', '311123', '311321', '331121', '312113', '312311', '332111',
  '314111', '221411', '431111', '111224', '111422', '121124', '121421', '141122', '141221', '112214',
  '112412', '122114', '122411', '142112', '142211', '241211', '221114', '413111', '241112', '134111',
  '111242', '121142', '121241', '114212', '124112', '124211', '411212', '421112', '421211', '212141',
  '214121', '412121', '111143', '111341', '131141', '114113', '114311', '411113', '411311', '113141',
  '114131', '311141', '411131', '211412', '211214', '211232', '2331112',
]
const C128_START_B = 104
const C128_START_C = 105
const C128_CODE_B = 100
const C128_CODE_C = 99
const C128_STOP = 106

const isDigit = (c: string) => c >= '0' && c <= '9'

/** Panjang deretan angka mulai dari posisi i. */
function digitRun(text: string, i: number): number {
  let j = i
  while (j < text.length && isDigit(text[j])) j++
  return j - i
}

/** Nilai simbol CODE128 (tanpa digit cek dan stop) dengan pemilihan Code Set B/C otomatis. */
export function code128Values(text: string): number[] {
  const values: number[] = []
  let set: 'B' | 'C' | null = null
  const toB = () => {
    if (set === null) values.push(C128_START_B)
    else if (set === 'C') values.push(C128_CODE_B)
    set = 'B'
  }
  let i = 0
  while (i < text.length) {
    let run = digitRun(text, i)
    if (set === 'C' && run >= 2) {
      // Sudah di Code C: lanjutkan pasangan angka.
      for (; run >= 2; run -= 2, i += 2) values.push(Number(text.slice(i, i + 2)))
      continue
    }
    // Code C hemat tempat jika deretan angka cukup panjang: ≥ 4 di awal/akhir teks, ≥ 6 di tengah.
    const threshold = i === 0 || i + run === text.length ? 4 : 6
    if (run >= threshold) {
      if (run % 2 === 1) {
        // Jumlah angka ganjil: satu angka pertama ditulis dengan Code B.
        toB()
        values.push(text.charCodeAt(i) - 32)
        i++
        run--
      }
      if (set === null) values.push(C128_START_C)
      else values.push(C128_CODE_C)
      set = 'C'
      for (; run >= 2; run -= 2, i += 2) values.push(Number(text.slice(i, i + 2)))
    } else {
      toB()
      values.push(text.charCodeAt(i) - 32)
      i++
    }
  }
  return values
}

export function code128Checksum(values: number[]): number {
  return values.reduce((sum, v, idx) => sum + (idx === 0 ? v : v * idx), 0) % 103
}

export function validateCode128(text: string): string | undefined {
  if (text.length > CODE128_MAX) return `CODE128 maksimal ${CODE128_MAX} karakter (sekarang ${text.length}) agar barcode tetap mudah dipindai.`
  for (const ch of text) {
    const c = ch.codePointAt(0) ?? 0
    if (c < 32 || c > 126) {
      return `Karakter "${ch === '\n' ? 'Enter' : ch === '\t' ? 'Tab' : ch}" tidak didukung CODE128. Gunakan huruf tanpa aksen, angka, spasi, dan simbol standar keyboard (ASCII).`
    }
  }
  return undefined
}

export function encodeCode128(text: string): Barcode {
  const values = code128Values(text)
  values.push(code128Checksum(values), C128_STOP)
  return { format: 'CODE128', modules: widthsToModules(values.map((v) => C128[v]).join('')), text, quietZone: { left: 10, right: 10 } }
}

// ── EAN-13 ─────────────────────────────────────────────────────────────────
const EAN_L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011']
const EAN_G = EAN_L.map((p) => [...p].map((b) => (b === '1' ? '0' : '1')).reverse().join(''))
const EAN_R = EAN_L.map((p) => [...p].map((b) => (b === '1' ? '0' : '1')).join(''))
/** Pola paritas L/G untuk 6 digit kiri, ditentukan oleh digit pertama. */
const EAN_PARITY = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL']

/** Digit cek EAN-13 dari 12 digit pertama. */
export function ean13CheckDigit(first12: string): number {
  let sum = 0
  for (let i = 0; i < 12; i++) sum += Number(first12[i]) * (i % 2 === 0 ? 1 : 3)
  return (10 - (sum % 10)) % 10
}

export function validateEan13(text: string): string | undefined {
  if (!/^\d+$/.test(text)) return 'EAN-13 hanya boleh berisi angka 0–9 (tanpa huruf, spasi, atau tanda hubung).'
  if (text.length !== 12 && text.length !== 13)
    return `EAN-13 harus 12 digit (digit cek dihitung otomatis) atau 13 digit. Sekarang ${text.length} digit.`
  if (text.length === 13) {
    const expected = ean13CheckDigit(text.slice(0, 12))
    if (Number(text[12]) !== expected)
      return `Digit cek salah: digit ke-13 seharusnya ${expected}, bukan ${text[12]}. Periksa kembali kodenya, atau isi 12 digit saja agar digit cek dihitung otomatis.`
  }
  return undefined
}

export function encodeEan13(digits: string): Barcode {
  const full = digits.length === 12 ? digits + ean13CheckDigit(digits) : digits
  const parity = EAN_PARITY[Number(full[0])]
  let bits = '101'
  for (let i = 1; i <= 6; i++) bits += (parity[i - 1] === 'L' ? EAN_L : EAN_G)[Number(full[i])]
  bits += '01010'
  for (let i = 7; i <= 12; i++) bits += EAN_R[Number(full[i])]
  bits += '101'
  const guards = [0, 1, 2, 45, 46, 47, 48, 49, 92, 93, 94]
  return {
    format: 'EAN13',
    modules: [...bits].map((b) => b === '1'),
    text: full,
    quietZone: { left: 11, right: 7 },
    guards,
    checkDigitAdded: digits.length === 12,
  }
}

// ── CODE39 ─────────────────────────────────────────────────────────────────
/** n = sempit, w = lebar. 9 elemen bergantian garis/ruang, 3 di antaranya lebar. */
const C39: Record<string, string> = {
  '0': 'nnnwwnwnn', '1': 'wnnwnnnnw', '2': 'nnwwnnnnw', '3': 'wnwwnnnnn', '4': 'nnnwwnnnw',
  '5': 'wnnwwnnnn', '6': 'nnwwwnnnn', '7': 'nnnwnnwnw', '8': 'wnnwnnwnn', '9': 'nnwwnnwnn',
  A: 'wnnnnwnnw', B: 'nnwnnwnnw', C: 'wnwnnwnnn', D: 'nnnnwwnnw', E: 'wnnnwwnnn',
  F: 'nnwnwwnnn', G: 'nnnnnwwnw', H: 'wnnnnwwnn', I: 'nnwnnwwnn', J: 'nnnnwwwnn',
  K: 'wnnnnnnww', L: 'nnwnnnnww', M: 'wnwnnnnwn', N: 'nnnnwnnww', O: 'wnnnwnnwn',
  P: 'nnwnwnnwn', Q: 'nnnnnnwww', R: 'wnnnnnwwn', S: 'nnwnnnwwn', T: 'nnnnwnwwn',
  U: 'wwnnnnnnw', V: 'nwwnnnnnw', W: 'wwwnnnnnn', X: 'nwnnwnnnw', Y: 'wwnnwnnnn',
  Z: 'nwwnwnnnn', '-': 'nwnnnnwnw', '.': 'wwnnnnwnn', ' ': 'nwwnnnwnn', $: 'nwnwnwnnn',
  '/': 'nwnwnnnwn', '+': 'nwnnnwnwn', '%': 'nnnwnwnwn', '*': 'nwnnwnwnn',
}
/** Garis lebar = 3 × garis sempit. */
const C39_WIDE = 3

export function validateCode39(text: string): string | undefined {
  if (text.length > CODE39_MAX) return `CODE39 maksimal ${CODE39_MAX} karakter (sekarang ${text.length}) agar barcode tidak terlalu panjang.`
  if (/[a-z]/.test(text)) return 'CODE39 hanya mendukung huruf kapital. Ubah huruf kecil menjadi huruf kapital (A–Z), atau pilih format CODE128.'
  for (const ch of text) {
    if (ch === '*') return 'Tanda * tidak boleh dipakai karena sudah menjadi tanda awal dan akhir CODE39.'
    if (!(ch in C39)) return `Karakter "${ch === '\n' ? 'Enter' : ch}" tidak didukung CODE39. Gunakan A–Z, 0–9, spasi, dan simbol - . $ / + %.`
  }
  return undefined
}

export function encodeCode39(text: string): Barcode {
  const modules: boolean[] = []
  const chars = `*${text}*`
  for (let c = 0; c < chars.length; c++) {
    const widths = [...C39[chars[c]]].map((x) => (x === 'w' ? C39_WIDE : 1)).join('')
    modules.push(...widthsToModules(widths))
    if (c < chars.length - 1) modules.push(false) // jarak antarkarakter (1 modul putih)
  }
  return { format: 'CODE39', modules, text, quietZone: { left: 10, right: 10 } }
}

// ── Umum ───────────────────────────────────────────────────────────────────
export function generateBarcode(raw: string | null | undefined, format: BarcodeFormat): BarcodeResult {
  const text = format === 'CODE128' ? (raw ?? '') : (raw ?? '').trim()
  if (text.trim() === '') return { ok: false, error: 'Data barcode masih kosong. Isi kode atau teks yang ingin dibuat barcode.' }
  const error = format === 'CODE128' ? validateCode128(text) : format === 'EAN13' ? validateEan13(text) : validateCode39(text)
  if (error) return { ok: false, error }
  const barcode = format === 'CODE128' ? encodeCode128(text) : format === 'EAN13' ? encodeEan13(text) : encodeCode39(text)
  return { ok: true, barcode }
}
