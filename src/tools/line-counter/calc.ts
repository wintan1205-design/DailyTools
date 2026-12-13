import { roundTo } from '@/lib/format'
import { checkTextInput, countCharacters, splitLines, type TextInputCheck } from '@/lib/text'

/**
 * Logika Line Counter (murni, tanpa tampilan) agar mudah diuji.
 *
 *   Jika teks benar-benar kosong (length === 0): semua 0.
 *   Baris            = teks dipecah dengan /\r\n|\r|\n/
 *   Baris kosong     = baris dengan line.trim().length === 0 (kosong atau hanya spasi/tab)
 *   Baris berisi     = Total baris − Baris kosong
 *   Baris terpanjang = jumlah karakter baris terpanjang (tanpa karakter Enter)
 *   Rata-rata        = total karakter semua baris (tanpa Enter) ÷ Total baris, dibulatkan 1 desimal
 */

export interface LineStats {
  totalLines: number
  nonEmptyLines: number
  emptyLines: number
  longestLine: number
  /** Nomor baris terpanjang (pertama jika ada yang sama panjang), 0 jika tidak ada baris. */
  longestLineNumber: number
  /** Dibulatkan 1 desimal. */
  averageLength: number
  /** Total karakter semua baris, tanpa karakter Enter. */
  totalLength: number
}

export const EMPTY_LINE_STATS: LineStats = {
  totalLines: 0,
  nonEmptyLines: 0,
  emptyLines: 0,
  longestLine: 0,
  longestLineNumber: 0,
  averageLength: 0,
  totalLength: 0,
}

/** Menghitung statistik baris. Teks kosong/null/undefined = nol semua. Lebih dari 200.000 karakter = RangeError. */
export function analyzeLines(raw: string | null | undefined): LineStats {
  const check = validateLineText(raw)
  if (!check.ok) throw new RangeError(check.error)
  const lines = splitLines(check.text)
  if (lines.length === 0) return { ...EMPTY_LINE_STATS }
  let emptyLines = 0
  let longestLine = 0
  let longestLineNumber = 1
  let totalLength = 0
  lines.forEach((line, i) => {
    if (line.trim().length === 0) emptyLines++
    const len = countCharacters(line)
    totalLength += len
    if (len > longestLine) {
      longestLine = len
      longestLineNumber = i + 1
    }
  })
  return {
    totalLines: lines.length,
    nonEmptyLines: lines.length - emptyLines,
    emptyLines,
    longestLine,
    longestLineNumber,
    averageLength: roundTo(totalLength / lines.length, 1),
    totalLength,
  }
}

/** Kosong tetap sah (hasilnya 0). Hanya panjang teks yang diperiksa. */
export function validateLineText(raw: string | null | undefined): TextInputCheck {
  return checkTextInput(raw)
}
