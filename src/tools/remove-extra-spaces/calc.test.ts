import { describe, expect, it } from 'vitest'
import { MAX_TEXT_CHARACTERS } from '@/lib/text'
import { cleanSpaces, removeAllSpaces, SPACE_MODES, tidySpaces, validateSpaceInput } from './calc'

describe('cleanSpaces', () => {
  it('contoh di halaman: Rapikan Spasi & Baris', () => {
    expect(cleanSpaces('  Halo    dunia   ini  ', 'tidy')).toEqual({
      text: 'Halo dunia ini',
      originalCharacters: 23,
      finalCharacters: 14,
      removedCharacters: 9,
    })
  })

  it('Hapus Semua Spasi', () => {
    expect(cleanSpaces('  Halo    dunia   ini  ', 'remove-all')).toEqual({
      text: 'Haloduniaini',
      originalCharacters: 23,
      finalCharacters: 12,
      removedCharacters: 11,
    })
    expect(removeAllSpaces('a\tb\nc\r\nd e')).toBe('abcde')
  })

  it('Rapikan: tab dan spasi di tengah menjadi satu spasi, awal/akhir baris dipangkas', () => {
    expect(tidySpaces('\tsatu\t\tdua  \n   tiga   empat\t')).toBe('satu dua\ntiga empat')
    expect(tidySpaces('harga  Rp10.000')).toBe('harga Rp10.000')
  })

  it('Rapikan: baris kosong beruntun menjadi maksimal 1, baris kosong di awal/akhir dihapus', () => {
    expect(tidySpaces('\n\n  \nParagraf 1\n\n\n\n   \nParagraf 2\n\nParagraf 3\n \n\n')).toBe(
      'Paragraf 1\n\nParagraf 2\n\nParagraf 3',
    )
    expect(tidySpaces('a\nb')).toBe('a\nb')
    expect(tidySpaces('a\r\n\r\n\r\nb')).toBe('a\n\nb')
  })

  it('teks yang sudah rapi tidak berubah (0 karakter dihapus)', () => {
    const r = cleanSpaces('Halo dunia.\n\nParagraf baru.', 'tidy')
    expect(r.text).toBe('Halo dunia.\n\nParagraf baru.')
    expect(r.removedCharacters).toBe(0)
  })

  it('emoji dihitung 1 karakter', () => {
    expect(cleanSpaces(' 😀  😀 ', 'tidy')).toMatchObject({ text: '😀 😀', originalCharacters: 6, finalCharacters: 3, removedCharacters: 3 })
  })

  it('kosong, null, undefined tidak error dan tidak menghasilkan NaN', () => {
    for (const mode of SPACE_MODES) {
      for (const v of ['', null, undefined]) {
        const r = cleanSpaces(v, mode)
        expect(r).toEqual({ text: '', originalCharacters: 0, finalCharacters: 0, removedCharacters: 0 })
      }
    }
  })

  it('teks 200.000 karakter tetap diproses', () => {
    const t = 'a  b\n\n\n'.repeat(MAX_TEXT_CHARACTERS / 7)
    const r = cleanSpaces(t, 'tidy')
    expect(r.originalCharacters).toBe(t.length)
    expect(Number.isFinite(r.removedCharacters)).toBe(true)
    expect(r.finalCharacters + r.removedCharacters).toBe(r.originalCharacters)
  })
})

describe('validateSpaceInput', () => {
  it('kosong, hanya spasi, null, undefined ditolak', () => {
    for (const v of ['', '    ', '\n\t', null, undefined]) expect(validateSpaceInput(v).ok).toBe(false)
  })
  it('maksimal 200.000 karakter', () => {
    expect(validateSpaceInput(' a'.repeat(MAX_TEXT_CHARACTERS / 2)).ok).toBe(true)
    expect(validateSpaceInput(' a'.repeat(MAX_TEXT_CHARACTERS / 2) + 'b').ok).toBe(false)
  })
})
