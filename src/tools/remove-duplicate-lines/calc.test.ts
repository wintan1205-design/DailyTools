import { describe, expect, it } from 'vitest'
import { MAX_TEXT_CHARACTERS } from '@/lib/text'
import { removeDuplicateLines, validateDedupeInput } from './calc'

describe('removeDuplicateLines', () => {
  it('contoh di halaman: Apel, Jeruk, Apel, Mangga', () => {
    expect(removeDuplicateLines('Apel\nJeruk\nApel\nMangga')).toEqual({
      text: 'Apel\nJeruk\nMangga',
      originalLines: 4,
      finalLines: 3,
      duplicatesRemoved: 1,
      emptyRemoved: 0,
    })
  })

  it('bawaan: huruf besar/kecil dibedakan, spasi tidak dipangkas, baris kosong dipertahankan (duplikatnya tetap dihapus)', () => {
    const r = removeDuplicateLines('Apel\napel\n Apel\n\nApel\n')
    expect(r.text).toBe('Apel\napel\n Apel\n')
    expect(r).toMatchObject({ originalLines: 6, finalLines: 4, duplicatesRemoved: 2, emptyRemoved: 0 })
  })

  it('opsi abaikan huruf besar/kecil: kemunculan pertama dipertahankan', () => {
    const r = removeDuplicateLines('apel\nApel\nAPEL\nJeruk', { ignoreCase: true })
    expect(r.text).toBe('apel\nJeruk')
    expect(r.duplicatesRemoved).toBe(2)
  })

  it('opsi pangkas spasi: baris hasil ikut dipangkas', () => {
    const r = removeDuplicateLines('  Apel\nApel  \n\tJeruk', { trimLines: true })
    expect(r.text).toBe('Apel\nJeruk')
    expect(r).toMatchObject({ originalLines: 3, finalLines: 2, duplicatesRemoved: 1 })
  })

  it('opsi hapus baris kosong: baris kosong dan hanya spasi dibuang dan dihitung terpisah', () => {
    const r = removeDuplicateLines('a\n\n  \nb\na\n\n', { removeEmpty: true })
    expect(r.text).toBe('a\nb')
    expect(r).toMatchObject({ originalLines: 7, finalLines: 2, duplicatesRemoved: 1, emptyRemoved: 4 })
  })

  it('semua opsi sekaligus', () => {
    const r = removeDuplicateLines(' Apel \r\nAPEL\r\n\r\njeruk\r\nJeruk ', { ignoreCase: true, trimLines: true, removeEmpty: true })
    expect(r.text).toBe('Apel\njeruk')
    expect(r.originalLines).toBe(r.finalLines + r.duplicatesRemoved + r.emptyRemoved)
  })

  it('baris awal = akhir + duplikat + kosong untuk semua kombinasi opsi', () => {
    const text = 'a\nA\n a\n\n \nb\nB\na\n'
    for (const ignoreCase of [false, true])
      for (const trimLines of [false, true])
        for (const removeEmpty of [false, true]) {
          const r = removeDuplicateLines(text, { ignoreCase, trimLines, removeEmpty })
          expect(r.originalLines).toBe(r.finalLines + r.duplicatesRemoved + r.emptyRemoved)
          expect(r.text.split('\n').length).toBe(r.finalLines || 1)
        }
  })

  it('null dan undefined tidak error', () => {
    expect(removeDuplicateLines(null)).toMatchObject({ text: '', originalLines: 0, finalLines: 0, duplicatesRemoved: 0 })
    expect(removeDuplicateLines(undefined).originalLines).toBe(0)
  })

  it('daftar panjang tanpa duplikat tetap cepat dan urutan terjaga', () => {
    const list = Array.from({ length: 20_000 }, (_, i) => `item ${i}`)
    const r = removeDuplicateLines([...list, ...list].join('\n'))
    expect(r.finalLines).toBe(20_000)
    expect(r.duplicatesRemoved).toBe(20_000)
    expect(r.text.split('\n')[19_999]).toBe('item 19999')
  })
})

describe('validateDedupeInput', () => {
  it('kosong, hanya spasi/Enter, null, undefined ditolak', () => {
    for (const v of ['', '  ', '\n\n', null, undefined]) expect(validateDedupeInput(v).ok).toBe(false)
  })
  it('maksimal 200.000 karakter', () => {
    expect(validateDedupeInput('a\n'.repeat(MAX_TEXT_CHARACTERS / 2)).ok).toBe(true)
    expect(validateDedupeInput('a\n'.repeat(MAX_TEXT_CHARACTERS / 2) + 'b').ok).toBe(false)
  })
})
