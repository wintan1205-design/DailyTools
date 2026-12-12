import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculateSellingPrice,
  validateSellingPriceInput,
  type SellingPriceErrors,
  type SellingPriceInput,
} from './calc'

const EMPTY: SellingPriceInput = { hpp: '', margin: '' }
const FIELD_ORDER = ['hpp', 'margin'] as const
const PRESETS = [20, 30, 40, 50]

export function SellingPriceCalculator() {
  const [input, setInput] = useState<SellingPriceInput>(EMPTY)
  const [errors, setErrors] = useState<SellingPriceErrors>({})
  // Setelah tombol Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateSellingPriceInput(input)
  const result = submitted && validation.ok ? calculateSellingPrice(validation.hpp, validation.margin) : null

  const update = (field: keyof SellingPriceInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateSellingPriceInput(next)
      setErrors(v.ok ? {} : v.errors)
    } else if (errors[field]) {
      setErrors({ ...errors, [field]: undefined })
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setErrors(validation.ok ? {} : validation.errors)
    if (validation.ok) {
      setRevealSignal((n) => n + 1)
    } else {
      const firstInvalid = FIELD_ORDER.find((f) => validation.errors[f])
      if (firstInvalid) document.getElementById(`harga-jual-${firstInvalid}`)?.focus()
    }
  }

  const onReset = () => {
    setInput(EMPTY)
    setErrors({})
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (result) {
    const hpp = formatRupiah(result.hpp)
    const price = formatRupiah(result.price)
    const profit = formatRupiah(result.profit)
    const margin = formatPercent(result.margin)
    const markup = formatPercent(result.markup)
    const rounded = formatRupiah(result.roundedUpHundred)
    rows = [
      { label: 'Harga jual yang disarankan', value: price, primary: true },
      { label: 'Keuntungan', value: profit },
      { label: 'Profit margin', value: margin },
      { label: 'HPP / modal', value: hpp },
      { label: 'Setara markup', value: markup },
    ]
    explanation =
      `Dari harga jual ${price}, sebanyak ${margin} adalah keuntungan (${profit}) dan sisanya menutup HPP ${hpp}. ` +
      `Harga jual ini ${formatNumber(result.priceToCostRatio)}× HPP, atau naik ${markup} dari modal: itulah markup-nya, jadi margin ${margin} tidak sama dengan markup.` +
      (result.roundedUpHundred !== result.price
        ? ` Agar praktis, kamu bisa membulatkan harga ke atas menjadi ${rounded}.`
        : '')
    shareText = [
      'Hasil Kalkulator Harga Jual',
      `HPP / modal: ${hpp}`,
      `Target margin: ${formatPercent(result.targetMargin)}`,
      `Harga jual: ${price}`,
      `Keuntungan: ${profit}`,
      `Setara markup: ${markup}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-harga-jual')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator harga jual">
        <MoneyInput
          id="harga-jual-hpp"
          label="HPP atau modal per produk"
          value={input.hpp}
          onChange={update('hpp')}
          error={errors.hpp}
          hint="Semua biaya untuk satu produk sampai siap dijual."
          placeholder="Contoh: 100.000"
        />
        <PercentInput
          id="harga-jual-margin"
          label="Target profit margin"
          value={input.margin}
          onChange={update('margin')}
          error={errors.margin}
          hint="Persen keuntungan dari harga jual. Lebih dari 0 dan kurang dari 100."
          placeholder="Contoh: 30"
          presets={PRESETS}
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Harga Jual"
        revealSignal={revealSignal}
      />
    </div>
  )
}
