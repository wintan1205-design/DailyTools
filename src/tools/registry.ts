import { DiscountCalculator } from './kalkulator-diskon/DiscountCalculator'
import { discountContent } from './kalkulator-diskon/content'
import type { ToolPageDefinition } from './types'

/**
 * Daftar halaman tools yang SUDAH berfungsi.
 * Menambah tools baru:
 *   1. Buat folder src/tools/<slug>/ berisi calc.ts (+ test), komponen, dan content.ts.
 *   2. Daftarkan di sini.
 *   3. Ubah status tools di src/data/tools.ts menjadi 'available'.
 * Tes otomatis memastikan langkah 2 dan 3 selalu sinkron.
 */
export const TOOL_PAGES: ToolPageDefinition[] = [{ content: discountContent, Component: DiscountCalculator }]
