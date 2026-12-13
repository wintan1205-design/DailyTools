import { checkTextInput, splitLines, type TextInputCheck } from '@/lib/text'

/**
 * Logika Remove Duplicate Lines (murni, tanpa tampilan) agar mudah diuji.
 *
 *   1. Teks dipecah menjadi baris (/\r\n|\r|\n/).
 *   2. Jika "Pangkas spasi" aktif, spasi/tab di awal dan akhir setiap baris dihapus.
 *   3. Jika "Hapus baris kosong" aktif, baris kosong (atau hanya spasi) dibuang.
 *   4. Baris yang sudah pernah muncul dibuang; kemunculan PERTAMA yang dipertahankan, urutan tetap.
 *      Jika "Abaikan huruf besar/kecil" aktif, "Apel" dan "apel" dianggap sama.
 *
 *   Baris awal = Baris akhir + Duplikat dihapus + Baris kosong dihapus
 */

export interface DedupeOptions {
  ignoreCase: boolean
  trimLines: boolean
  removeEmpty: boolean
}

export const DEFAULT_DEDUPE_OPTIONS: DedupeOptions = { ignoreCase: false, trimLines: false, removeEmpty: false }

export interface DedupeResult {
  text: string
  originalLines: number
  finalLines: number
  duplicatesRemoved: number
  emptyRemoved: number
}

export function removeDuplicateLines(raw: string | null | undefined, options: Partial<DedupeOptions> = {}): DedupeResult {
  const opts = { ...DEFAULT_DEDUPE_OPTIONS, ...options }
  const lines = splitLines(raw)
  const seen = new Set<string>()
  const kept: string[] = []
  let duplicatesRemoved = 0
  let emptyRemoved = 0
  for (const original of lines) {
    const line = opts.trimLines ? original.trim() : original
    if (opts.removeEmpty && line.trim() === '') {
      emptyRemoved++
      continue
    }
    const key = opts.ignoreCase ? line.toLowerCase() : line
    if (seen.has(key)) {
      duplicatesRemoved++
      continue
    }
    seen.add(key)
    kept.push(line)
  }
  return {
    text: kept.join('\n'),
    originalLines: lines.length,
    finalLines: kept.length,
    duplicatesRemoved,
    emptyRemoved,
  }
}

/** Teks wajib diisi (bukan hanya spasi/Enter), maksimal 200.000 karakter. */
export function validateDedupeInput(raw: string | null | undefined): TextInputCheck {
  return checkTextInput(raw, { required: true })
}
