import { describe, expect, it } from 'vitest'
import { MAX_CODEC_CHARACTERS } from '@/lib/codec'
import { convertUrl, decodeUrl, encodeUrl, findBrokenPercent } from './calc'

const out = (r: ReturnType<typeof convertUrl>) => (r.ok ? r.output : `ERROR: ${r.error}`)

describe('URL encode', () => {
  it('contoh di halaman', () => {
    expect(out(convertUrl('Halo Dunia & UMKM!', 'encode'))).toBe('Halo%20Dunia%20%26%20UMKM!')
  })
  it('karakter khusus, spasi, dan Unicode', () => {
    expect(out(encodeUrl('a b'))).toBe('a%20b')
    expect(out(encodeUrl('?q=kopi susu&harga=15.000'))).toBe('%3Fq%3Dkopi%20susu%26harga%3D15.000')
    expect(out(encodeUrl('https://contoh.id/a b'))).toBe('https%3A%2F%2Fcontoh.id%2Fa%20b')
    expect(out(encodeUrl('café 😀'))).toBe('caf%C3%A9%20%F0%9F%98%80')
    expect(out(encodeUrl("-_.!~*'()"))).toBe("-_.!~*'()")
    expect(out(encodeUrl('100%'))).toBe('100%25')
    expect(out(encodeUrl('baris1\nbaris2'))).toBe('baris1%0Abaris2')
  })
  it('karakter Unicode rusak (setengah emoji) ditolak tanpa crash', () => {
    const r = encodeUrl('a\uD83D')
    expect(r.ok).toBe(false)
  })
})

describe('URL decode', () => {
  it('contoh di halaman', () => {
    expect(out(convertUrl('Halo%20Dunia%20%26%20UMKM!', 'decode'))).toBe('Halo Dunia & UMKM!')
  })
  it('karakter khusus dan Unicode', () => {
    expect(out(decodeUrl('caf%C3%A9%20%F0%9F%98%80'))).toBe('café 😀')
    expect(out(decodeUrl('%3fq%3dkopi'))).toBe('?q=kopi') // huruf kecil juga sah
    expect(out(decodeUrl('tanpa kode'))).toBe('tanpa kode')
    expect(out(decodeUrl('a+b'))).toBe('a+b') // tanda + tidak diubah menjadi spasi
  })
  it('encode lalu decode kembali ke teks asli', () => {
    const t = 'Rp15.000 & ongkir 10% — gratis? 🇮🇩\nbaris dua'
    const e = encodeUrl(t)
    expect(e.ok && out(decodeUrl(e.output))).toBe(t)
  })
  it('urutan % rusak ditolak dengan pesan jelas, tanpa crash', () => {
    for (const bad of ['%ZZ', '%E0%A4%A', '100%', 'abc%2', '%C3', '%FF']) {
      const r = decodeUrl(bad)
      expect(r.ok, bad).toBe(false)
      if (!r.ok) expect(r.error).toMatch(/tidak valid|tidak membentuk/)
    }
    const r = decodeUrl('a%ZZb')
    expect(!r.ok && r.error).toContain('"%ZZ"')
  })
  it('findBrokenPercent', () => {
    expect(findBrokenPercent('ok%20%ZZ')).toBe('%ZZ')
    expect(findBrokenPercent('%E0%A4%A')).toBe('%A')
    expect(findBrokenPercent('%C3')).toBeUndefined()
  })
})

describe('validasi isian', () => {
  it('kosong, hanya spasi, null ditolak', () => {
    for (const v of ['', '   ', '\n', null, undefined]) {
      expect(convertUrl(v, 'encode').ok).toBe(false)
      expect(convertUrl(v, 'decode').ok).toBe(false)
    }
  })
  it('maksimal 100.000 karakter', () => {
    expect(convertUrl('a'.repeat(MAX_CODEC_CHARACTERS), 'encode').ok).toBe(true)
    const r = convertUrl('a'.repeat(MAX_CODEC_CHARACTERS + 1), 'encode')
    expect(!r.ok && r.error).toMatch(/terlalu panjang/)
  })
})
