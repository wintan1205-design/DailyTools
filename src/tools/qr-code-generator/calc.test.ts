import { describe, expect, it } from 'vitest'
import { QR_LEVELS, QR_MAX_CHARACTERS, QR_QUIET_ZONE, QR_SIZES, qrModulePixels, validateQrInput } from './calc'
import { buildQr } from './qr'

describe('validateQrInput', () => {
  it('teks, link, dan nomor WhatsApp diterima', () => {
    for (const t of ['Halo', 'https://dailytoolsid.netlify.app', 'https://wa.me/6281234567890', 'a']) {
      expect(validateQrInput(t)).toEqual({ ok: true, text: t })
    }
  })
  it('kosong, hanya spasi, null ditolak', () => {
    for (const v of ['', '   ', '\n\t', null, undefined]) {
      const r = validateQrInput(v)
      expect(r.ok).toBe(false)
      if (!r.ok) expect(r.error).toMatch(/kosong|spasi/)
    }
  })
  it('batas 2.000 karakter (emoji dihitung 1 karakter)', () => {
    expect(validateQrInput('a'.repeat(QR_MAX_CHARACTERS)).ok).toBe(true)
    const r = validateQrInput('a'.repeat(QR_MAX_CHARACTERS + 1))
    expect(!r.ok && r.error).toMatch(/2\.001 karakter.*Maksimal 2\.000/)
    expect(validateQrInput('😀'.repeat(QR_MAX_CHARACTERS)).ok).toBe(true)
  })
})

describe('opsi ukuran dan tingkat koreksi', () => {
  it('ukuran 200, 300, 400 piksel', () => {
    expect(QR_SIZES.small.px).toBe(200)
    expect(QR_SIZES.medium.px).toBe(300)
    expect(QR_SIZES.large.px).toBe(400)
  })
  it('tingkat koreksi L 7%, M 15%, Q 25%, H 30%', () => {
    expect(Object.entries(QR_LEVELS).map(([k, v]) => `${k}${v.percent}`)).toEqual(['L7', 'M15', 'Q25', 'H30'])
  })
  it('ukuran kotak bilangan bulat dan selalu menyisakan margin putih minimal 4 kotak', () => {
    for (const { px } of Object.values(QR_SIZES)) {
      for (const modules of [21, 25, 57, 97, 177]) {
        const m = qrModulePixels(modules, px)
        expect(Number.isInteger(m)).toBe(true)
        expect(m).toBeGreaterThanOrEqual(1)
        expect(px - modules * m).toBeGreaterThanOrEqual(QR_QUIET_ZONE * 2 * m)
      }
    }
    expect(qrModulePixels(21, 300)).toBe(10) // 300 / (21 + 8) = 10,3
    expect(qrModulePixels(21, 200)).toBe(6)
  })
})

describe('buildQr', () => {
  it('teks pendek menghasilkan QR versi 1 (21×21)', () => {
    const r = buildQr('Halo', 'M')
    expect(r.ok).toBe(true)
    if (r.ok) {
      expect(r.qr.version).toBe(1)
      expect(r.qr.size).toBe(21)
      // Pola penanda sudut kiri atas: baris pertama 7 kotak hitam, lalu putih.
      expect(Array.from({ length: 8 }, (_, c) => r.qr.isDark(0, c))).toEqual([true, true, true, true, true, true, true, false])
    }
  })
  it('tingkat koreksi lebih tinggi membuat QR lebih padat', () => {
    const text = 'https://dailytoolsid.netlify.app/qr-code-generator'
    const sizes = (['L', 'M', 'Q', 'H'] as const).map((l) => {
      const r = buildQr(text, l)
      return r.ok ? r.qr.size : 0
    })
    for (let i = 1; i < sizes.length; i++) expect(sizes[i]).toBeGreaterThanOrEqual(sizes[i - 1])
    expect(sizes[3]).toBeGreaterThan(sizes[0])
  })
  it('2.000 karakter muat di tingkat L dan M, tetapi terlalu padat untuk H (ditolak dengan pesan jelas)', () => {
    const t = 'a'.repeat(QR_MAX_CHARACTERS)
    expect(buildQr(t, 'L').ok).toBe(true)
    expect(buildQr(t, 'M').ok).toBe(true)
    const h = buildQr(t, 'H')
    expect(h.ok).toBe(false)
    expect(!h.ok && h.error).toMatch(/tingkat koreksi H/)
  })
  it('huruf beraksen dan emoji didukung', () => {
    expect(buildQr('Kafe ☕ Bu Siti — café', 'M').ok).toBe(true)
  })
  it('hasil sama untuk teks yang sama (tidak acak)', () => {
    const a = buildQr('DailyToolsID', 'Q')
    const b = buildQr('DailyToolsID', 'Q')
    if (a.ok && b.ok) {
      for (let r = 0; r < a.qr.size; r++) for (let c = 0; c < a.qr.size; c++) expect(a.qr.isDark(r, c)).toBe(b.qr.isDark(r, c))
    }
  })
})
