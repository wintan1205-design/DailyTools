import { HppCalculator } from './kalkulator-hpp/HppCalculator'
import { hppContent } from './kalkulator-hpp/content'
import { DiscountCalculator } from './kalkulator-diskon/DiscountCalculator'
import { discountContent } from './kalkulator-diskon/content'
import { PercentageCalculator } from './kalkulator-persentase/PercentageCalculator'
import { percentageContent } from './kalkulator-persentase/content'
import { ProfitCalculator } from './kalkulator-keuntungan/ProfitCalculator'
import { profitContent } from './kalkulator-keuntungan/content'
import { MarginCalculator } from './kalkulator-margin/MarginCalculator'
import { marginContent } from './kalkulator-margin/content'
import { MarkupCalculator } from './kalkulator-markup/MarkupCalculator'
import { markupContent } from './kalkulator-markup/content'
import type { ToolPageDefinition } from './types'

/**
 * Daftar halaman tools yang SUDAH berfungsi.
 * Menambah tools baru:
 *   1. Buat folder src/tools/<slug>/ berisi calc.ts (+ test), komponen, dan content.ts.
 *   2. Daftarkan di sini.
 *   3. Ubah status tools di src/data/tools.ts menjadi 'available'.
 * Tes otomatis memastikan langkah 2 dan 3 selalu sinkron.
 */
export const TOOL_PAGES: ToolPageDefinition[] = [
  { content: discountContent, Component: DiscountCalculator },
  { content: percentageContent, Component: PercentageCalculator },
  { content: hppContent, Component: HppCalculator },
  { content: profitContent, Component: ProfitCalculator },
  { content: marginContent, Component: MarginCalculator },
  { content: markupContent, Component: MarkupCalculator },
]
