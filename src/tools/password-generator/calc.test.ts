import { describe, expect, it } from 'vitest'
import {
  AMBIGUOUS,
  CHARSET_KEYS,
  CHARSETS,
  DEFAULT_OPTIONS,
  generatePassword,
  MAX_LENGTH,
  MIN_LENGTH,
  passwordStrength,
  validateLength,
  validateOptions,
  type PasswordOptions,
} from './calc'

const opts = (o: Partial<PasswordOptions>): PasswordOptions => ({ upper: false, lower: false, digits: false, symbols: false, avoidAmbiguous: false, ...o })

/** Semua 15 kombinasi jenis karakter (minimal satu aktif). */
const combos: PasswordOptions[] = []
for (let mask = 1; mask < 16; mask++) {
  combos.push(opts(Object.fromEntries(CHARSET_KEYS.map((k, i) => [k, Boolean(mask & (1 << i))]))))
}

describe('generatePassword', () => {
  it('panjang default 16 dengan semua jenis karakter', () => {
    const p = generatePassword(16, DEFAULT_OPTIONS)
    expect([...p]).toHaveLength(16)
    for (const k of CHARSET_KEYS) expect([...p].some((c) => CHARSETS[k].includes(c)), k).toBe(true)
  })

  it('setiap kombinasi jenis: hanya karakter yang dipilih, dan setiap jenis muncul minimal 1 kali', () => {
    for (const o of combos) {
      for (let run = 0; run < 30; run++) {
        const p = generatePassword(MIN_LENGTH, o)
        expect(p).toHaveLength(MIN_LENGTH)
        const allowed = CHARSET_KEYS.filter((k) => o[k]).map((k) => CHARSETS[k]).join('')
        for (const c of p) expect(allowed).toContain(c)
        for (const k of CHARSET_KEYS) if (o[k]) expect([...p].some((c) => CHARSETS[k].includes(c)), `${k} di ${p}`).toBe(true)
      }
    }
  })

  it('hindari karakter ambigu: 0, O, 1, l, I tidak pernah muncul', () => {
    const o = { ...DEFAULT_OPTIONS, avoidAmbiguous: true }
    for (let run = 0; run < 50; run++) {
      const p = generatePassword(MAX_LENGTH, o)
      for (const c of AMBIGUOUS) expect(p).not.toContain(c)
    }
    // Hanya angka tanpa ambigu: tetap bisa dibuat dari 2–9.
    expect(generatePassword(10, opts({ digits: true, avoidAmbiguous: true }))).toMatch(/^[2-9]{10}$/)
  })

  it('panjang 6 dan 128 (batas) bisa dibuat', () => {
    expect(generatePassword(6, DEFAULT_OPTIONS)).toHaveLength(6)
    expect(generatePassword(128, DEFAULT_OPTIONS)).toHaveLength(128)
  })

  it('menolak panjang di luar batas dan tanpa jenis karakter', () => {
    expect(() => generatePassword(5, DEFAULT_OPTIONS)).toThrow()
    expect(() => generatePassword(129, DEFAULT_OPTIONS)).toThrow()
    expect(() => generatePassword(16, opts({}))).toThrow()
  })

  it('memakai crypto.getRandomValues (sumber acak bisa diganti di tes)', () => {
    let calls = 0
    const fill = (b: Uint32Array) => {
      calls++
      b[0] = 0
      return b
    }
    // Sumber acak selalu 0: hasilnya pasti dan bisa ditebak, membuktikan sumber acak dipakai.
    expect(generatePassword(6, opts({ digits: true }), fill)).toBe('000000')
    expect(calls).toBeGreaterThan(0)
  })

  it('hasil berbeda setiap kali dibuat', () => {
    const set = new Set(Array.from({ length: 50 }, () => generatePassword(16, DEFAULT_OPTIONS)))
    expect(set.size).toBe(50)
  })

  it('sebaran karakter merata (tidak bias)', () => {
    const counts = new Map<string, number>()
    const o = opts({ digits: true })
    for (let i = 0; i < 2000; i++) for (const c of generatePassword(10, o)) counts.set(c, (counts.get(c) ?? 0) + 1)
    // 20.000 digit / 10 = 2.000 per digit. Toleransi lebar agar tes tidak gagal secara acak.
    for (const d of '0123456789') expect(counts.get(d)).toBeGreaterThan(1700)
  })
})

describe('validateLength', () => {
  it('menerima 6 sampai 128', () => {
    expect(validateLength('6')).toEqual({ ok: true, length: 6 })
    expect(validateLength('16')).toEqual({ ok: true, length: 16 })
    expect(validateLength(' 128 ')).toEqual({ ok: true, length: 128 })
  })
  it('menolak di luar batas, desimal, kosong, dan bukan angka', () => {
    for (const v of ['5', '0', '-8', '129', '1000', '12,5', '12.5', '', ' ', 'abc', null, undefined]) {
      expect(validateLength(v).ok, String(v)).toBe(false)
    }
  })
})

describe('validateOptions', () => {
  it('menolak jika semua jenis karakter dimatikan', () => {
    expect(validateOptions(opts({}))).toMatch(/minimal satu/)
    expect(validateOptions(opts({ avoidAmbiguous: true }))).toBeDefined()
  })
  it('menerima setiap kombinasi yang punya minimal satu jenis', () => {
    for (const o of combos) expect(validateOptions(o)).toBeUndefined()
  })
})

describe('passwordStrength', () => {
  it('jumlah karakter yang mungkin sesuai opsi', () => {
    expect(passwordStrength(16, DEFAULT_OPTIONS).poolSize).toBe(26 + 26 + 10 + 26)
    expect(passwordStrength(16, { ...DEFAULT_OPTIONS, avoidAmbiguous: true }).poolSize).toBe(88 - 5)
    expect(passwordStrength(16, opts({ digits: true })).poolSize).toBe(10)
  })
  it('tingkat kekuatan', () => {
    expect(passwordStrength(6, opts({ digits: true })).level).toBe('Lemah') // ≈ 19,9 bit
    expect(passwordStrength(8, opts({ lower: true, digits: true })).level).toBe('Sedang') // ≈ 41,4 bit
    expect(passwordStrength(12, opts({ upper: true, lower: true })).level).toBe('Kuat') // ≈ 68,4 bit
    expect(passwordStrength(16, DEFAULT_OPTIONS).level).toBe('Sangat Kuat') // ≈ 103,4 bit
    expect(passwordStrength(16, DEFAULT_OPTIONS).bits).toBeCloseTo(103.36, 1)
  })
})
