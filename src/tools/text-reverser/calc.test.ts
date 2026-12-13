import { describe, expect, it } from 'vitest'
import { MAX_TEXT_CHARACTERS } from '@/lib/text'
import { REVERSE_MODES, reverseCharacters, reverseLines, reverseText, reverseWords, splitCharacters, validateReverseInput } from './calc'

describe('reverseText', () => {
  it('contoh di halaman', () => {
    expect(reverseText('DailyToolsID', 'characters')).toBe('DIslooTyliaD')
    expect(reverseText('Halo Dunia', 'characters')).toBe('ainuD olaH')
    expect(reverseText('Halo Dunia', 'words')).toBe('Dunia Halo')
    expect(reverseText('satu\ndua\ntiga', 'lines')).toBe('tiga\ndua\nsatu')
  })

  it('balik karakter: emoji dan simbol tidak rusak', () => {
    expect(reverseCharacters('a😀b')).toBe('b😀a')
    expect(reverseCharacters('Hai 👋🏽!')).toBe('!👋🏽 iaH')
    expect(reverseCharacters('🇮🇩 ok')).toBe('ko 🇮🇩')
    expect(reverseCharacters('keluarga 👨‍👩‍👧')).toBe('👨‍👩‍👧 agraulek')
    expect(reverseCharacters('café')).toBe('éfac')
    expect(reverseCharacters('café')).toBe('éfac') // é dari dua code point tetap utuh
    expect(reverseCharacters('a\r\nb')).toBe('b\na')
  })

  it('cara cadangan (browser tanpa Intl.Segmenter) memakai Array.from: emoji tunggal tetap utuh', () => {
    expect(splitCharacters('a😀b', false)).toEqual(['a', '😀', 'b'])
    expect(reverseCharacters('a😀b', false)).toBe('b😀a')
    expect(reverseCharacters('DailyToolsID', false)).toBe('DIslooTyliaD')
  })

  it('balik urutan kata: spasi dan Enter tetap di tempatnya', () => {
    expect(reverseWords('  satu  dua tiga ')).toBe('  tiga  dua satu ')
    expect(reverseWords('Halo Dunia\nApa kabar')).toBe('kabar Apa\nDunia Halo')
    expect(reverseWords('satu')).toBe('satu')
    expect(reverseWords('saya 😀 senang!')).toBe('senang! 😀 saya')
  })

  it('balik urutan baris: baris kosong ikut, \\r\\n dikenali', () => {
    expect(reverseLines('a\r\n\r\nb\rc')).toBe('c\nb\n\na')
    expect(reverseLines('a\nb\n')).toBe('\nb\na')
    expect(reverseLines('satu baris')).toBe('satu baris')
  })

  it('dua kali dibalik kembali ke teks semula', () => {
    const t = 'Halo 😀 dunia\nbaris 🇮🇩 dua  spasi'
    for (const mode of REVERSE_MODES) expect(reverseText(reverseText(t, mode), mode)).toBe(t)
  })

  it('kosong, null, undefined tidak error', () => {
    for (const mode of REVERSE_MODES) {
      expect(reverseText('', mode)).toBe('')
      expect(reverseText(null, mode)).toBe('')
      expect(reverseText(undefined, mode)).toBe('')
    }
  })

  it('teks 200.000 karakter tetap diproses', () => {
    const t = 'ab cd\n'.repeat(MAX_TEXT_CHARACTERS / 6)
    expect(reverseText(t, 'characters').length).toBe(t.length)
    expect(reverseText(t, 'words').length).toBe(t.length)
  })
})

describe('validateReverseInput', () => {
  it('kosong, hanya spasi, null, undefined ditolak', () => {
    for (const v of ['', ' ', '\n', null, undefined]) expect(validateReverseInput(v).ok).toBe(false)
  })
  it('maksimal 200.000 karakter', () => {
    expect(validateReverseInput('a'.repeat(MAX_TEXT_CHARACTERS)).ok).toBe(true)
    expect(validateReverseInput('a'.repeat(MAX_TEXT_CHARACTERS + 1)).ok).toBe(false)
  })
})
