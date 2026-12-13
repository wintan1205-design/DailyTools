import { describe, expect, it } from 'vitest'
import {
  calculateAnnuity,
  calculateFlat,
  calculateInstallment,
  validateInstallmentInput,
  type InstallmentResult,
} from './calc'

function expectFinite(r: InstallmentResult) {
  for (const v of Object.values(r)) {
    if (typeof v === 'number') {
      expect(Number.isFinite(v)).toBe(true)
      expect(Object.is(v, -0)).toBe(false)
    }
  }
}

describe('calculateFlat', () => {
  it('contoh di halaman: Rp12.000.000, 10% p.a., 12 bulan', () => {
    const r = calculateFlat(12_000_000, 10, 12)
    expect(r.monthly).toBe(1_100_000)
    expect(r.totalInterest).toBe(1_200_000)
    expect(r.totalPayment).toBe(13_200_000)
    expect(r.flatPrincipalPart).toBe(1_000_000)
    expect(r.flatInterestPart).toBe(100_000)
    expect(r.method).toBe('flat')
  })

  it.each([
    // [pokok, bunga, tenor, cicilan, total bunga, total bayar]
    [20_000_000, 12, 24, 1_033_333.33, 4_800_000, 24_800_000],
    [10_000_000, 7.5, 36, 340_277.78, 2_250_000, 12_250_000],
    [1_000_000, 100, 1, 1_083_333.33, 83_333.33, 1_083_333.33],
  ])('pokok %s, %s%%, %s bulan', (p, rate, n, monthly, interest, total) => {
    const r = calculateFlat(p, rate, n)
    expect(r.monthly).toBe(monthly)
    expect(r.totalInterest).toBe(interest)
    expect(r.totalPayment).toBe(total)
  })

  it('bunga 0%: cicilan = pokok ÷ tenor, tanpa bunga', () => {
    const r = calculateFlat(6_000_000, 0, 6)
    expect(r.monthly).toBe(1_000_000)
    expect(r.totalInterest).toBe(0)
    expect(r.totalPayment).toBe(6_000_000)
    expectFinite(r)
  })
})

describe('calculateAnnuity', () => {
  it('contoh di halaman: Rp12.000.000, 12% p.a., 12 bulan', () => {
    const r = calculateAnnuity(12_000_000, 12, 12)
    expect(r.monthly).toBe(1_066_185.46)
    expect(r.totalPayment).toBe(12_794_225.57)
    expect(r.totalInterest).toBe(794_225.57)
    expect(r.firstInterestPart).toBe(120_000)
    expect(r.firstPrincipalPart).toBe(946_185.46)
    expect(r.method).toBe('anuitas')
  })

  it('bunga 0%: tidak ada pembagian dengan nol', () => {
    const r = calculateAnnuity(6_000_000, 0, 6)
    expect(r.monthly).toBe(1_000_000)
    expect(r.totalInterest).toBe(0)
    expect(r.totalPayment).toBe(6_000_000)
    expectFinite(r)
  })

  it('tenor 1 bulan: cicilan = pokok + bunga satu bulan', () => {
    const r = calculateAnnuity(1_000_000, 12, 1)
    expect(r.monthly).toBe(1_010_000)
    expect(r.totalInterest).toBe(10_000)
  })

  it('KPR panjang: Rp500 juta, 9% p.a., 240 bulan', () => {
    const r = calculateAnnuity(500_000_000, 9, 240)
    expect(r.monthly).toBe(4_498_629.78) // dicek terpisah dengan presisi 40 digit
    expect(r.totalInterest).toBeCloseTo(r.monthly * 240 - 500_000_000, -1)
  })

  it('pada bunga yang sama, total bunga Anuitas lebih kecil dari Flat', () => {
    const flat = calculateFlat(12_000_000, 12, 12)
    const ann = calculateAnnuity(12_000_000, 12, 12)
    expect(ann.totalInterest).toBeLessThan(flat.totalInterest)
  })
})

describe('calculateInstallment', () => {
  it('memilih rumus sesuai metode dan tidak mencampurnya', () => {
    expect(calculateInstallment('flat', 12_000_000, 10, 12)).toEqual(calculateFlat(12_000_000, 10, 12))
    expect(calculateInstallment('anuitas', 12_000_000, 12, 12)).toEqual(calculateAnnuity(12_000_000, 12, 12))
    expect(calculateInstallment('flat', 12_000_000, 12, 12).monthly).not.toBe(
      calculateInstallment('anuitas', 12_000_000, 12, 12).monthly,
    )
  })

  it('nilai ekstrem tetap angka terhingga', () => {
    for (const m of ['flat', 'anuitas'] as const) {
      for (const [p, rate, n] of [
        [1, 0, 1],
        [1, 100, 600],
        [1_000_000_000_000, 100, 600],
        [1_000_000_000_000, 0, 600],
        [1_000_000_000_000, 0.01, 1],
        [7, 33.33, 7],
      ]) {
        expectFinite(calculateInstallment(m, p, rate, n))
      }
    }
  })

  it('menolak angka tidak sah', () => {
    for (const f of [calculateFlat, calculateAnnuity]) {
      expect(() => f(0, 10, 12)).toThrow(RangeError)
      expect(() => f(-1, 10, 12)).toThrow(RangeError)
      expect(() => f(Number.NaN, 10, 12)).toThrow(RangeError)
      expect(() => f(Number.POSITIVE_INFINITY, 10, 12)).toThrow(RangeError)
      expect(() => f(1000, -1, 12)).toThrow(RangeError)
      expect(() => f(1000, 100.01, 12)).toThrow(RangeError)
      expect(() => f(1000, Number.NaN, 12)).toThrow(RangeError)
      expect(() => f(1000, 10, 0)).toThrow(RangeError)
      expect(() => f(1000, 10, 1.5)).toThrow(RangeError)
      expect(() => f(1000, 10, 601)).toThrow(RangeError)
    }
  })
})

describe('validateInstallmentInput', () => {
  const ok = { principal: '12.000.000', rate: '10', tenor: '12' }

  it('menerima input sah, termasuk koma desimal, bunga 0%, dan batas', () => {
    expect(validateInstallmentInput(ok)).toEqual({ ok: true, principal: 12_000_000, rate: 10, tenor: 12 })
    expect(validateInstallmentInput({ ...ok, rate: '7,5' })).toMatchObject({ ok: true, rate: 7.5 })
    expect(validateInstallmentInput({ ...ok, rate: '0' })).toMatchObject({ ok: true, rate: 0 })
    expect(validateInstallmentInput({ ...ok, rate: '100' })).toMatchObject({ ok: true, rate: 100 })
    expect(validateInstallmentInput({ ...ok, tenor: '1' })).toMatchObject({ ok: true, tenor: 1 })
    expect(validateInstallmentInput({ ...ok, tenor: '600' })).toMatchObject({ ok: true, tenor: 600 })
    expect(validateInstallmentInput({ ...ok, principal: '1.000.000.000.000' })).toMatchObject({ ok: true })
  })

  it('kosong, null, dan undefined', () => {
    for (const v of ['', null, undefined]) {
      const r = validateInstallmentInput({ principal: v, rate: v, tenor: v })
      expect(r.ok).toBe(false)
      if (!r.ok) {
        expect(r.errors.principal).toMatch(/Masukkan/)
        expect(r.errors.rate).toMatch(/Masukkan/)
        expect(r.errors.tenor).toMatch(/Masukkan/)
      }
    }
    expect(validateInstallmentInput({}).ok).toBe(false)
  })

  it('bukan angka', () => {
    const r = validateInstallmentInput({ principal: 'abc', rate: 'x', tenor: 'dua' })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors.principal).toMatch(/angka/)
      expect(r.errors.rate).toMatch(/angka/)
      expect(r.errors.tenor).toMatch(/angka/)
    }
  })

  it.each([
    ['principal', '0', /lebih dari Rp0/],
    ['principal', '-5.000', /negatif/],
    ['principal', '1.000.000.000.001', /Maksimal Rp1 triliun/],
    ['rate', '-1', /negatif/],
    ['rate', '100,01', /maksimal 100%/],
    ['tenor', '0', /minimal 1/],
    ['tenor', '-12', /negatif/],
    ['tenor', '601', /maksimal 600/],
    ['tenor', '12,5', /bilangan bulat/],
    ['tenor', '1.5', /bilangan bulat/],
  ])('%s = %s ditolak', (field, value, message) => {
    const r = validateInstallmentInput({ ...ok, [field]: value })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors[field as keyof typeof r.errors]).toMatch(message)
  })
})
