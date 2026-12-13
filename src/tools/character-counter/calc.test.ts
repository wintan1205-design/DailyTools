import { describe, expect, it } from 'vitest'
import { MAX_TEXT_CHARACTERS } from '@/lib/text'
import { analyzeCharacters, EMPTY_CHARACTER_STATS, validateCharacterText, type CharacterStats } from './calc'

function expectFinite(s: CharacterStats) {
  for (const v of Object.values(s)) {
    expect(Number.isFinite(v)).toBe(true)
    expect(v).toBeGreaterThanOrEqual(0)
  }
}

describe('analyzeCharacters', () => {
  it('contoh di halaman: "DailyToolsID 2026"', () => {
    expect(analyzeCharacters('DailyToolsID 2026')).toEqual({
      characters: 17,
      charactersNoSpaces: 16,
      letters: 12,
      digits: 4,
      whitespace: 1,
      words: 2,
      lines: 1,
    })
  })

  it('kosong, null, undefined → semua 0 tanpa error', () => {
    expect(analyzeCharacters('')).toEqual(EMPTY_CHARACTER_STATS)
    expect(analyzeCharacters(null)).toEqual(EMPTY_CHARACTER_STATS)
    expect(analyzeCharacters(undefined)).toEqual(EMPTY_CHARACTER_STATS)
  })

  it('hanya spasi: tidak error, kata dan huruf 0, spasi tetap dihitung', () => {
    const s = analyzeCharacters('  \t\n ')
    expect(s).toEqual({ characters: 5, charactersNoSpaces: 0, letters: 0, digits: 0, whitespace: 5, words: 0, lines: 2 })
    expectFinite(s)
  })

  it('huruf Unicode, emoji, tanda baca, dan banyak baris', () => {
    const s = analyzeCharacters('Café ñoño 😀!\nBaris 2\r\n３')
    expect(s.characters).toBe(Array.from('Café ñoño 😀!\nBaris 2\r\n３').length)
    expect(s.letters).toBe(4 + 4 + 5)
    expect(s.digits).toBe(2) // "2" dan angka lebar "３"
    expect(s.whitespace).toBe(6) // 3 spasi, \n, \r, \n
    expect(s.charactersNoSpaces).toBe(s.characters - 6)
    expect(s.words).toBe(6)
    expect(s.lines).toBe(3)
    expectFinite(s)
  })

  it('contoh kedua di halaman: caption dengan emoji', () => {
    const s = analyzeCharacters('Promo 12.12 🎉 Diskon 50%!')
    expect(s).toMatchObject({ characters: 25, letters: 11, digits: 6, whitespace: 4 })
    expect(s.characters - s.letters - s.digits - s.whitespace).toBe(4)
  })

  it('emoji dihitung 1 karakter', () => {
    expect(analyzeCharacters('😀😀').characters).toBe(2)
  })

  it('batas 200.000 karakter: tepat batas dihitung, lebih dari itu ditolak', () => {
    const max = 'a '.repeat(MAX_TEXT_CHARACTERS / 2)
    const s = analyzeCharacters(max)
    expect(s.characters).toBe(MAX_TEXT_CHARACTERS)
    expect(s.letters).toBe(100_000)
    expectFinite(s)
    expect(() => analyzeCharacters(max + 'b')).toThrow(RangeError)
    const v = validateCharacterText(max + 'b')
    expect(v.ok).toBe(false)
    if (!v.ok) expect(v.error).toMatch(/Maksimal 200.000/)
  })

  it('validasi: kosong tetap sah', () => {
    expect(validateCharacterText('')).toEqual({ ok: true, text: '' })
    expect(validateCharacterText(null)).toEqual({ ok: true, text: '' })
    expect(validateCharacterText('   ')).toEqual({ ok: true, text: '   ' })
  })
})
