import { describe, expect, it } from 'vitest'
import { MAX_CODEC_CHARACTERS } from '@/lib/codec'
import { bytesToBase64, convertBase64, decodeBase64, encodeBase64, normalizeBase64 } from './calc'

const out = (r: ReturnType<typeof convertBase64>) => (r.ok ? r.output : `ERROR: ${r.error}`)

describe('Base64 encode', () => {
  it('contoh di halaman', () => {
    expect(out(convertBase64('DailyToolsID', 'encode'))).toBe('RGFpbHlUb29sc0lE')
  })
  it('teks ASCII dengan padding', () => {
    expect(out(encodeBase64('a'))).toBe('YQ==')
    expect(out(encodeBase64('ab'))).toBe('YWI=')
    expect(out(encodeBase64('Halo Dunia!'))).toBe('SGFsbyBEdW5pYSE=')
  })
  it('Unicode dan emoji tidak error (UTF-8)', () => {
    expect(out(encodeBase64('café'))).toBe('Y2Fmw6k=')
    expect(out(encodeBase64('😀'))).toBe('8J+YgA==')
    expect(out(encodeBase64('Selamat 🇮🇩'))).toBe('U2VsYW1hdCDwn4eu8J+HqQ==')
    expect(out(encodeBase64('日本'))).toBe('5pel5pys')
  })
  it('karakter rusak (setengah emoji) ditolak', () => {
    expect(encodeBase64('a\uD83D').ok).toBe(false)
    expect(encodeBase64('\uDE00b').ok).toBe(false)
  })
  it('teks panjang (100.000 karakter) diproses per potongan', () => {
    const t = 'é'.repeat(MAX_CODEC_CHARACTERS)
    const r = convertBase64(t, 'encode')
    expect(r.ok).toBe(true)
    expect(r.ok && out(decodeBase64(r.output))).toBe(t)
    expect(bytesToBase64(new Uint8Array(0))).toBe('')
  })
})

describe('Base64 decode', () => {
  it('contoh di halaman', () => {
    expect(out(convertBase64('RGFpbHlUb29sc0lE', 'decode'))).toBe('DailyToolsID')
  })
  it('ASCII, Unicode, emoji', () => {
    expect(out(decodeBase64('SGFsbyBEdW5pYSE='))).toBe('Halo Dunia!')
    expect(out(decodeBase64('Y2Fmw6k='))).toBe('café')
    expect(out(decodeBase64('8J+YgA=='))).toBe('😀')
  })
  it('spasi di awal/akhir dan Enter di tengah dibersihkan', () => {
    expect(out(decodeBase64('  RGFpbHlU\nb29sc0lE \n'))).toBe('DailyToolsID')
  })
  it('padding = yang hilang dan varian URL-safe diterima', () => {
    expect(out(decodeBase64('YQ'))).toBe('a')
    expect(out(decodeBase64('8J-YgA'))).toBe('😀')
  })
  it('encode lalu decode kembali ke teks asli', () => {
    const t = 'Harga Rp15.000 — diskon 10% 😀\nbaris dua'
    const e = encodeBase64(t)
    expect(e.ok && out(decodeBase64(e.output))).toBe(t)
  })
  it('Base64 tidak sah ditolak tanpa crash', () => {
    for (const bad of ['RGFp!bHk=', 'abcde', 'QQ===', 'Q=Q=', '====', 'Halo Dunia?', '%%%']) {
      const r = decodeBase64(bad)
      expect(r.ok, bad).toBe(false)
      if (!r.ok) expect(r.error).toMatch(/bukan Base64/)
    }
  })
  it('isi bukan teks UTF-8 (file biner) ditolak dengan pesan jelas', () => {
    const r = decodeBase64('/w==') // byte 0xFF
    expect(!r.ok && r.error).toMatch(/bukan teks/)
  })
  it('normalizeBase64', () => {
    expect(normalizeBase64('YWI')).toBe('YWI=')
    expect(normalizeBase64('YWI=')).toBe('YWI=')
    expect(normalizeBase64('YW==')).toBe('YW==')
    expect(normalizeBase64('YWI==')).toBeNull()
    expect(normalizeBase64('')).toBeNull()
  })
})

describe('validasi isian', () => {
  it('kosong, hanya spasi, null ditolak', () => {
    for (const v of ['', '  ', '\n\n', null, undefined]) {
      expect(convertBase64(v, 'encode').ok).toBe(false)
      expect(convertBase64(v, 'decode').ok).toBe(false)
    }
  })
  it('maksimal 100.000 karakter', () => {
    const r = convertBase64('a'.repeat(MAX_CODEC_CHARACTERS + 1), 'encode')
    expect(!r.ok && r.error).toMatch(/terlalu panjang/)
  })
})
