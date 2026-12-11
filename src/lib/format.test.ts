import { describe, expect, it } from 'vitest'
import {
  formatNumber,
  formatPercent,
  formatRupiah,
  formatRupiahTyping,
  parseDecimalInput,
  parseRupiahInput,
  roundTo,
} from './format'

describe('roundTo', () => {
  it('membulatkan dengan benar', () => {
    expect(roundTo(1.005, 2)).toBe(1.01)
    expect(roundTo(2.675, 2)).toBe(2.68)
    expect(roundTo(0.1 + 0.2, 2)).toBe(0.3)
    expect(roundTo(-1.005, 2)).toBe(-1.01)
    expect(roundTo(-0.001, 2)).toBe(0)
  })
})

describe('format', () => {
  it('formatRupiah memakai titik ribuan dan tanpa sen jika bulat', () => {
    expect(formatRupiah(1_500_000)).toBe('Rp1.500.000')
    expect(formatRupiah(0)).toBe('Rp0')
    expect(formatRupiah(1999.875)).toBe('Rp1.999,88')
    expect(formatRupiah(0.5)).toBe('Rp0,50')
    expect(formatRupiah(-20_000)).toBe('-Rp20.000')
  })

  it('formatPercent dan formatNumber memakai koma desimal', () => {
    expect(formatPercent(12.5)).toBe('12,5%')
    expect(formatPercent(20)).toBe('20%')
    expect(formatNumber(1234567.891)).toBe('1.234.567,89')
  })
})

describe('parseRupiahInput', () => {
  it('membaca angka dengan atau tanpa titik ribuan', () => {
    expect(parseRupiahInput('150.000')).toEqual({ status: 'ok', value: 150_000 })
    expect(parseRupiahInput('150000')).toEqual({ status: 'ok', value: 150_000 })
    expect(parseRupiahInput('Rp 1.000.000')).toEqual({ status: 'ok', value: 1_000_000 })
    expect(parseRupiahInput('-5.000')).toEqual({ status: 'ok', value: -5_000 })
  })
  it('mengenali kosong dan tidak sah', () => {
    expect(parseRupiahInput('')).toEqual({ status: 'empty' })
    expect(parseRupiahInput('   ')).toEqual({ status: 'empty' })
    for (const bad of ['abc', '1.50', '15,5', '1..000', '12a', '-', '99999999999999999999']) {
      expect(parseRupiahInput(bad).status).toBe('invalid')
    }
  })
})

describe('parseDecimalInput', () => {
  it('menerima koma atau titik sebagai desimal', () => {
    expect(parseDecimalInput('12,5')).toEqual({ status: 'ok', value: 12.5 })
    expect(parseDecimalInput('12.5')).toEqual({ status: 'ok', value: 12.5 })
    expect(parseDecimalInput('20%')).toEqual({ status: 'ok', value: 20 })
    expect(parseDecimalInput(',5')).toEqual({ status: 'ok', value: 0.5 })
    expect(parseDecimalInput('10,')).toEqual({ status: 'ok', value: 10 })
  })
  it('mengenali kosong dan tidak sah', () => {
    expect(parseDecimalInput('')).toEqual({ status: 'empty' })
    for (const bad of ['abc', '1,2,3', '1.2.3', 'Infinity', 'NaN', '1e3', '--1', ',']) {
      expect(parseDecimalInput(bad).status).toBe('invalid')
    }
  })
})

describe('formatRupiahTyping', () => {
  it('memberi titik ribuan saat mengetik', () => {
    expect(formatRupiahTyping('1500000')).toBe('1.500.000')
    expect(formatRupiahTyping('1.5000')).toBe('15.000')
    expect(formatRupiahTyping('00012')).toBe('12')
    expect(formatRupiahTyping('0')).toBe('0')
    expect(formatRupiahTyping('Rp 2.000')).toBe('2.000')
    expect(formatRupiahTyping('')).toBe('')
    expect(formatRupiahTyping('-5000')).toBe('-5.000')
  })
})
