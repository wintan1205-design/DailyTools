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
import { BepCalculator } from './kalkulator-bep/BepCalculator'
import { bepContent } from './kalkulator-bep/content'
import { SellingPriceCalculator } from './kalkulator-harga-jual/SellingPriceCalculator'
import { sellingPriceContent } from './kalkulator-harga-jual/content'
import { CommissionCalculator } from './kalkulator-komisi/CommissionCalculator'
import { commissionContent } from './kalkulator-komisi/content'
import { SalesTargetCalculator } from './kalkulator-target-penjualan/SalesTargetCalculator'
import { salesTargetContent } from './kalkulator-target-penjualan/content'
import { InstallmentCalculator } from './kalkulator-cicilan/InstallmentCalculator'
import { installmentContent } from './kalkulator-cicilan/content'
import { SavingsCalculator } from './kalkulator-tabungan/SavingsCalculator'
import { savingsContent } from './kalkulator-tabungan/content'
import { InterestCalculator } from './kalkulator-bunga/InterestCalculator'
import { interestContent } from './kalkulator-bunga/content'
import { SplitBillCalculator } from './split-bill/SplitBillCalculator'
import { splitBillContent } from './split-bill/content'
import { TaxCalculator } from './kalkulator-pajak/TaxCalculator'
import { taxContent } from './kalkulator-pajak/content'
import { TipCalculator } from './kalkulator-tip/TipCalculator'
import { tipContent } from './kalkulator-tip/content'
import { PriceIncreaseCalculator } from './kalkulator-kenaikan-harga/PriceIncreaseCalculator'
import { priceIncreaseContent } from './kalkulator-kenaikan-harga/content'
import { PriceComparisonCalculator } from './kalkulator-perbandingan-harga/PriceComparisonCalculator'
import { priceComparisonContent } from './kalkulator-perbandingan-harga/content'
import { GpaCalculator } from './kalkulator-ipk/GpaCalculator'
import { gpaContent } from './kalkulator-ipk/content'
import { SemesterGpaCalculator } from './kalkulator-ips/SemesterGpaCalculator'
import { semesterGpaContent } from './kalkulator-ips/content'
import { FinalScoreCalculator } from './kalkulator-nilai-akhir/FinalScoreCalculator'
import { finalScoreContent } from './kalkulator-nilai-akhir/content'
import { AverageCalculator } from './kalkulator-rata-rata/AverageCalculator'
import { averageContent } from './kalkulator-rata-rata/content'
import { ScorePercentageCalculator } from './kalkulator-persentase-nilai/ScorePercentageCalculator'
import { scorePercentageContent } from './kalkulator-persentase-nilai/content'
import { GradeConversionCalculator } from './kalkulator-konversi-nilai/GradeConversionCalculator'
import { gradeConversionContent } from './kalkulator-konversi-nilai/content'
import { WordCounter } from './word-counter/WordCounter'
import { wordCounterContent } from './word-counter/content'
import { CharacterCounter } from './character-counter/CharacterCounter'
import { characterCounterContent } from './character-counter/content'
import { CaseConverter } from './case-converter/CaseConverter'
import { caseConverterContent } from './case-converter/content'
import { RemoveDuplicateLines } from './remove-duplicate-lines/RemoveDuplicateLines'
import { removeDuplicateLinesContent } from './remove-duplicate-lines/content'
import { TextReverser } from './text-reverser/TextReverser'
import { textReverserContent } from './text-reverser/content'
import { RemoveExtraSpaces } from './remove-extra-spaces/RemoveExtraSpaces'
import { removeExtraSpacesContent } from './remove-extra-spaces/content'
import { LineCounter } from './line-counter/LineCounter'
import { lineCounterContent } from './line-counter/content'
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
  { content: bepContent, Component: BepCalculator },
  { content: sellingPriceContent, Component: SellingPriceCalculator },
  { content: commissionContent, Component: CommissionCalculator },
  { content: salesTargetContent, Component: SalesTargetCalculator },
  { content: installmentContent, Component: InstallmentCalculator },
  { content: savingsContent, Component: SavingsCalculator },
  { content: interestContent, Component: InterestCalculator },
  { content: splitBillContent, Component: SplitBillCalculator },
  { content: taxContent, Component: TaxCalculator },
  { content: tipContent, Component: TipCalculator },
  { content: priceIncreaseContent, Component: PriceIncreaseCalculator },
  { content: priceComparisonContent, Component: PriceComparisonCalculator },
  { content: gpaContent, Component: GpaCalculator },
  { content: semesterGpaContent, Component: SemesterGpaCalculator },
  { content: finalScoreContent, Component: FinalScoreCalculator },
  { content: averageContent, Component: AverageCalculator },
  { content: scorePercentageContent, Component: ScorePercentageCalculator },
  { content: gradeConversionContent, Component: GradeConversionCalculator },
  { content: wordCounterContent, Component: WordCounter },
  { content: characterCounterContent, Component: CharacterCounter },
  { content: caseConverterContent, Component: CaseConverter },
  { content: removeDuplicateLinesContent, Component: RemoveDuplicateLines },
  { content: textReverserContent, Component: TextReverser },
  { content: removeExtraSpacesContent, Component: RemoveExtraSpaces },
  { content: lineCounterContent, Component: LineCounter },
]
