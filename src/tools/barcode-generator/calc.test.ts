import { describe, expect, it } from 'vitest'
import {
  code128Checksum,
  code128Values,
  CODE128_MAX,
  CODE39_MAX,
  ean13CheckDigit,
  encodeCode128,
  encodeCode39,
  encodeEan13,
  generateBarcode,
} from './calc'

const toBits = (m: boolean[]) => m.map((b) => (b ? '1' : '0')).join('')

/** Lebar setiap garis/ruang berurutan, untuk memeriksa pola. */
function runs(m: boolean[]): number[] {
  const out: number[] = []
  let n = 1
  for (let i = 1; i <= m.length; i++) {
    if (i < m.length && m[i] === m[i - 1]) n++
    else {
      out.push(n)
      n = 1
    }
  }
  return out
}

describe('CODE128', () => {
  it('teks biasa memakai Code Set B', () => {
    // Start B (104), lalu nilai = kode ASCII − 32.
    expect(code128Values('Hi')).toEqual([104, 40, 73])
  })

  it('digit cek: (start + Σ posisi × nilai) mod 103', () => {
    const v = code128Values('PJJ123C')
    expect(v).toEqual([104, 48, 42, 42, 17, 18, 19, 35])
    // 104 + 48×1 + 42×2 + 42×3 + 17×4 + 18×5 + 19×6 + 35×7 = 879; 879 mod 103 = 55
    expect(code128Checksum(v)).toBe(55)
  })

  it('angka saja (genap) memakai Code Set C: 2 digit per simbol', () => {
    expect(code128Values('12345678')).toEqual([105, 12, 34, 56, 78])
  })

  it('angka ganjil: satu digit pertama Code B, sisanya Code C', () => {
    expect(code128Values('12345')).toEqual([104, 17, 99, 23, 45])
  })

  it('deretan angka panjang di tengah pindah ke Code C lalu kembali ke B', () => {
    expect(code128Values('AB123456CD')).toEqual([104, 33, 34, 99, 12, 34, 56, 100, 35, 36])
    // Deretan pendek di tengah tetap Code B.
    expect(code128Values('A1234B')).toEqual([104, 33, 17, 18, 19, 20, 34])
  })

  it('pola lengkap: diawali Start B (211214), diakhiri Stop (2331112), lebar total benar', () => {
    const bc = encodeCode128('Hi')
    const r = runs(bc.modules)
    expect(r.slice(0, 6)).toEqual([2, 1, 1, 2, 1, 4])
    expect(r.slice(-7)).toEqual([2, 3, 3, 1, 1, 1, 2])
    // (start + 2 karakter + digit cek) × 11 modul + stop 13 modul.
    expect(bc.modules.length).toBe(4 * 11 + 13)
    expect(bc.modules[0]).toBe(true)
    expect(bc.modules.at(-1)).toBe(true)
  })

  it('valid: huruf, angka, spasi, dan simbol ASCII, 1–80 karakter', () => {
    for (const t of ['DailyToolsID', 'INV-2026/001 #A', '0', '~!@#$%^&*()_+{}|:"<>?', 'x'.repeat(CODE128_MAX)]) {
      expect(generateBarcode(t, 'CODE128').ok, t).toBe(true)
    }
  })

  it('invalid: karakter non-ASCII, emoji, Enter, dan lebih dari 80 karakter', () => {
    for (const t of ['café', 'Rp 10.000 😀', 'baris\ndua', 'tab\there', '日本']) {
      const r = generateBarcode(t, 'CODE128')
      expect(r.ok, t).toBe(false)
      if (!r.ok) expect(r.error).toMatch(/tidak didukung CODE128/)
    }
    const long = generateBarcode('x'.repeat(CODE128_MAX + 1), 'CODE128')
    expect(!long.ok && long.error).toMatch(/maksimal 80/)
  })
})

describe('EAN-13', () => {
  it('digit cek dihitung dengan benar', () => {
    expect(ean13CheckDigit('400638133393')).toBe(1) // 4006381333931
    expect(ean13CheckDigit('590123412345')).toBe(7) // 5901234123457
    expect(ean13CheckDigit('899999909999')).toBe(2)
    expect(ean13CheckDigit('000000000000')).toBe(0)
  })

  it('12 digit: digit cek ke-13 ditambahkan otomatis', () => {
    const r = generateBarcode('400638133393', 'EAN13')
    expect(r.ok && r.barcode.text).toBe('4006381333931')
    expect(r.ok && r.barcode.checkDigitAdded).toBe(true)
  })

  it('13 digit dengan digit cek benar diterima', () => {
    const r = generateBarcode('5901234123457', 'EAN13')
    expect(r.ok && r.barcode.text).toBe('5901234123457')
    expect(r.ok && r.barcode.checkDigitAdded).toBe(false)
  })

  it('13 digit dengan digit cek salah ditolak dan diberi tahu digit yang benar', () => {
    const r = generateBarcode('5901234123458', 'EAN13')
    expect(r.ok).toBe(false)
    expect(!r.ok && r.error).toMatch(/seharusnya 7, bukan 8/)
  })

  it('menolak huruf, simbol, dan jumlah digit selain 12/13', () => {
    for (const t of ['59012341234A', '5901-2341-2345', '12345678901', '12345678901234', 'ABC']) {
      expect(generateBarcode(t, 'EAN13').ok, t).toBe(false)
    }
    const r = generateBarcode('59012341234A', 'EAN13')
    expect(!r.ok && r.error).toMatch(/hanya boleh berisi angka/)
  })

  it('spasi di awal/akhir diabaikan', () => {
    expect(generateBarcode(' 400638133393 ', 'EAN13').ok).toBe(true)
  })

  it('pola 95 modul dengan guard kiri, tengah, kanan', () => {
    const bc = encodeEan13('4006381333931')
    const bits = toBits(bc.modules)
    expect(bits).toHaveLength(95)
    expect(bits.slice(0, 3)).toBe('101')
    expect(bits.slice(45, 50)).toBe('01010')
    expect(bits.slice(92)).toBe('101')
    // Digit pertama 4 → paritas LGLLGG. Digit ke-2 (0) memakai pola L: 0001101.
    expect(bits.slice(3, 10)).toBe('0001101')
    // Digit ke-3 (0) memakai pola G: 0100111.
    expect(bits.slice(10, 17)).toBe('0100111')
    // Digit terakhir (1) memakai pola R: 1100110.
    expect(bits.slice(85, 92)).toBe('1100110')
  })
})

describe('CODE39', () => {
  it('diapit tanda * dan setiap karakter 9 elemen (3 lebar)', () => {
    const bc = encodeCode39('A')
    // 3 karakter (*A*) × (6 sempit + 3 lebar × 3 = 15 modul) + 2 jarak antarkarakter.
    expect(bc.modules.length).toBe(3 * 15 + 2)
    const r = runs(bc.modules)
    // * = nwnnwnwnn
    expect(r.slice(0, 9)).toEqual([1, 3, 1, 1, 3, 1, 3, 1, 1])
  })

  it('valid: A–Z, 0–9, spasi, dan - . $ / + %', () => {
    for (const t of ['DAILYTOOLS', 'ABC-123 $/+%.', '0123456789', 'Z'.repeat(CODE39_MAX)]) {
      expect(generateBarcode(t, 'CODE39').ok, t).toBe(true)
    }
  })

  it('menolak huruf kecil, simbol lain, tanda *, dan lebih dari 40 karakter', () => {
    const lower = generateBarcode('abc', 'CODE39')
    expect(!lower.ok && lower.error).toMatch(/huruf kapital/)
    const sym = generateBarcode('A#B', 'CODE39')
    expect(!sym.ok && sym.error).toMatch(/tidak didukung CODE39/)
    const star = generateBarcode('A*B', 'CODE39')
    expect(!star.ok && star.error).toMatch(/Tanda \*/)
    const long = generateBarcode('Z'.repeat(CODE39_MAX + 1), 'CODE39')
    expect(!long.ok && long.error).toMatch(/maksimal 40/)
  })
})

describe('generateBarcode umum', () => {
  it('kosong, hanya spasi, null ditolak di semua format tanpa crash', () => {
    for (const f of ['CODE128', 'EAN13', 'CODE39'] as const) {
      for (const v of ['', '   ', null, undefined]) {
        const r = generateBarcode(v, f)
        expect(r.ok).toBe(false)
        if (!r.ok) expect(r.error).toMatch(/kosong/)
      }
    }
  })
})
