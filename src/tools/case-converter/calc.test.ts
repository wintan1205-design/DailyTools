import { describe, expect, it } from 'vitest'
import { MAX_TEXT_CHARACTERS } from '@/lib/text'
import { CASE_MODES, convertCase, toSentenceCase, toTitleCase, validateCaseInput } from './calc'

describe('convertCase', () => {
  it('contoh di halaman: Title Case', () => {
    expect(convertCase('belajar pemrograman web', 'title')).toBe('Belajar Pemrograman Web')
  })

  it('UPPERCASE dan lowercase', () => {
    expect(convertCase('Halo Dunia', 'upper')).toBe('HALO DUNIA')
    expect(convertCase('HaLo DUNIA', 'lower')).toBe('halo dunia')
    expect(convertCase('café ñoño 123!', 'upper')).toBe('CAFÉ ÑOÑO 123!')
  })

  it('Title Case: sisa huruf menjadi kecil, tanda baca pembuka dilewati, spasi dan Enter tetap', () => {
    expect(toTitleCase('hALO dUNIA')).toBe('Halo Dunia')
    expect(toTitleCase('  satu   dua\ntiga\tempat ')).toBe('  Satu   Dua\nTiga\tEmpat ')
    expect(toTitleCase('"halo" (dunia) [ini]')).toBe('"Halo" (Dunia) [Ini]')
    expect(toTitleCase('anak-anak bermain')).toBe('Anak-anak Bermain')
    expect(toTitleCase('2026 tahun baru')).toBe('2026 Tahun Baru')
    expect(toTitleCase('3d printer')).toBe('3d Printer')
  })

  it('Sentence case: awal teks dan setelah . ! ? menjadi kapital', () => {
    expect(toSentenceCase('HALO DUNIA. APA KABAR? baik! terima kasih')).toBe('Halo dunia. Apa kabar? Baik! Terima kasih')
    expect(toSentenceCase('  "halo" kata dia. "ya" jawabnya.')).toBe('  "Halo" kata dia. "Ya" jawabnya.')
    expect(toSentenceCase('satu.\ndua!!  tiga?')).toBe('Satu.\nDua!!  Tiga?')
    // Titik desimal / singkatan tanpa spasi bukan akhir kalimat.
    expect(toSentenceCase('nilainya 3.5 dari 4. bagus')).toBe('Nilainya 3.5 dari 4. Bagus')
    expect(toSentenceCase('www.contoh.com itu situs')).toBe('Www.contoh.com itu situs')
    expect(toSentenceCase('1. pertama')).toBe('1. Pertama')
  })

  it('semua mode tidak error untuk kosong, null, undefined, emoji', () => {
    for (const mode of CASE_MODES) {
      expect(convertCase('', mode)).toBe('')
      expect(convertCase(null, mode)).toBe('')
      expect(convertCase(undefined, mode)).toBe('')
      expect(convertCase('😀 halo', mode)).toContain('😀')
    }
  })

  it('teks panjang tetap diproses', () => {
    const long = 'halo dunia. '.repeat(16_000)
    expect(convertCase(long, 'sentence').startsWith('Halo dunia. Halo dunia.')).toBe(true)
    expect(convertCase(long, 'title').length).toBe(long.length)
  })
})

describe('validateCaseInput', () => {
  it('kosong, hanya spasi, null, undefined ditolak dengan pesan ramah', () => {
    for (const v of ['', '   ', '\n\t', null, undefined]) {
      const r = validateCaseInput(v)
      expect(r.ok).toBe(false)
      if (!r.ok) expect(r.error.length).toBeGreaterThan(10)
    }
  })

  it('maksimal 200.000 karakter', () => {
    expect(validateCaseInput('a'.repeat(MAX_TEXT_CHARACTERS)).ok).toBe(true)
    const r = validateCaseInput('a'.repeat(MAX_TEXT_CHARACTERS + 1))
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toMatch(/Maksimal 200.000/)
  })

  it('teks sah dikembalikan apa adanya', () => {
    expect(validateCaseInput(' halo ')).toEqual({ ok: true, text: ' halo ' })
  })
})
