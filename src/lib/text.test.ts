import { describe, expect, it } from 'vitest'
import { checkTextInput, countCharacters, countLines, countWords, MAX_TEXT_CHARACTERS, splitLines } from './text'

describe('lib/text', () => {
  it('countCharacters sama dengan Array.from(teks).length, termasuk emoji', () => {
    for (const t of ['', 'abc', 'Halo 😀', '👨‍👩‍👧', 'é', '\uD800', 'a\uDC00b']) {
      expect(countCharacters(t)).toBe(Array.from(t).length)
    }
    expect(countCharacters(null)).toBe(0)
    expect(countCharacters(undefined)).toBe(0)
  })

  it('countWords dan countLines', () => {
    expect(countWords('  satu dua\ttiga\nempat ')).toBe(4)
    expect(countWords('   ')).toBe(0)
    expect(countWords(null)).toBe(0)
    expect(countLines('')).toBe(0)
    expect(countLines('a')).toBe(1)
    expect(countLines('a\r\nb\rc\nd')).toBe(4)
    expect(splitLines(undefined)).toEqual([])
  })

  it('checkTextInput: wajib isi menolak kosong dan hanya spasi', () => {
    expect(checkTextInput('', { required: true }).ok).toBe(false)
    expect(checkTextInput(null, { required: true }).ok).toBe(false)
    expect(checkTextInput(undefined, { required: true }).ok).toBe(false)
    const spaces = checkTextInput(' \n\t ', { required: true })
    expect(spaces.ok).toBe(false)
    if (!spaces.ok) expect(spaces.error).toMatch(/hanya berisi spasi/)
    expect(checkTextInput(' a ', { required: true })).toEqual({ ok: true, text: ' a ' })
    expect(checkTextInput('')).toEqual({ ok: true, text: '' })
    expect(checkTextInput(null)).toEqual({ ok: true, text: '' })
    // Nilai bukan teks dianggap kosong.
    expect(checkTextInput(123 as unknown as string)).toEqual({ ok: true, text: '' })
  })

  it('batas 200.000 karakter dihitung per karakter (emoji = 1)', () => {
    expect(checkTextInput('x'.repeat(MAX_TEXT_CHARACTERS)).ok).toBe(true)
    const over = checkTextInput('x'.repeat(MAX_TEXT_CHARACTERS + 1))
    expect(over.ok).toBe(false)
    if (!over.ok) expect(over.error).toMatch(/200.001 karakter. Maksimal 200.000/)
    // 200.000 emoji = 400.000 unit UTF-16 tetapi tetap 200.000 karakter → sah.
    expect(checkTextInput('😀'.repeat(MAX_TEXT_CHARACTERS)).ok).toBe(true)
    expect(checkTextInput('😀'.repeat(MAX_TEXT_CHARACTERS + 1)).ok).toBe(false)
  })
})
