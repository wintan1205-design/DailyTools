import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateMargin, validateMarginInput, type MarginErrors, type MarginInput } from './calc'

const EMPTY: MarginInput = { price: '', cost: '' }
const FIELD_ORDER = ['price', 'cost'] as const

/** Persen bertanda; nilai yang sangat kecil (bukan nol) ditulis "< 0,01%". */
const signedPercent = (percent: number, profit: number) => {
  if (percent === 0 && profit !== 0) return profit > 0 ? '< 0,01%' : '> −0,01%'
  return percent < 0 ? `−${formatPercent(-percent)}` : formatPercent(percent)
}

export function MarginCalculator() {
  const [input, setInput] = useState<MarginInput>(EMPTY)
  const [errors, setErrors] = useState<MarginErrors>({})
  // Setelah tombol Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateMarginInput(input)
  const result = submitted && validation.ok ? calculateMargin(validation.price, validation.cost) : null

  const update = (field: keyof MarginInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateMarginInput(next)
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
      if (firstInvalid) document.getElementById(`margin-${firstInvalid}`)?.focus()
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
    const price = formatRupiah(result.price)
    const cost = formatRupiah(result.cost)
    const amount = formatRupiah(Math.abs(result.profit))
    const margin = signedPercent(result.margin, result.profit)
    const markup = signedPercent(result.markup, result.profit)
    const profitRow: ResultRow =
      result.status === 'rugi'
        ? { label: 'Rugi per produk', value: `−${amount}` }
        : { label: 'Keuntungan per produk', value: amount }

    rows = [
      { label: 'Profit margin', value: margin, primary: true },
      profitRow,
      { label: 'Markup (info tambahan)', value: markup },
      { label: 'Harga jual', value: price },
      { label: 'Modal', value: cost },
    ]
    explanation =
      result.status === 'untung'
        ? `Dari setiap ${price} penjualan, ${amount} adalah keuntungan, yaitu margin ${margin} dari harga jual. Jika dihitung dari modal ${cost}, keuntungan itu sama dengan markup ${markup}.`
        : result.status === 'rugi'
          ? `Harga jual ${price} lebih rendah dari modal ${cost}, jadi setiap produk rugi ${amount}. Margin dan markup bernilai negatif.`
          : `Harga jual sama dengan modal, ${cost}. Kamu impas: margin dan markup sama-sama 0%.`
    shareText = [
      'Hasil Kalkulator Margin',
      `Harga jual: ${price}`,
      `Modal: ${cost}`,
      `${profitRow.label}: ${profitRow.value}`,
      `Profit margin: ${margin}`,
      `Markup: ${markup}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-margin')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator margin">
        <MoneyInput
          id="margin-price"
          label="Harga jual per produk"
          value={input.price}
          onChange={update('price')}
          error={errors.price}
          hint="Harga yang dibayar pembeli untuk satu produk."
          placeholder="Contoh: 150.000"
        />
        <MoneyInput
          id="margin-cost"
          label="Modal per produk"
          value={input.cost}
          onChange={update('cost')}
          error={errors.cost}
          hint="Total biaya untuk satu produk (HPP atau harga beli)."
          placeholder="Contoh: 100.000"
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Margin"
        revealSignal={revealSignal}
      />
    </div>
  )
}
