import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateMarkup, validateMarkupInput, type MarkupErrors, type MarkupInput } from './calc'

const EMPTY: MarkupInput = { cost: '', markup: '' }
const FIELD_ORDER = ['cost', 'markup'] as const
const PRESETS = [20, 30, 50, 100]

export function MarkupCalculator() {
  const [input, setInput] = useState<MarkupInput>(EMPTY)
  const [errors, setErrors] = useState<MarkupErrors>({})
  // Setelah tombol Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateMarkupInput(input)
  const result = submitted && validation.ok ? calculateMarkup(validation.cost, validation.markup) : null

  const update = (field: keyof MarkupInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateMarkupInput(next)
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
      if (firstInvalid) document.getElementById(`markup-${firstInvalid}`)?.focus()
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
    const cost = formatRupiah(result.cost)
    const price = formatRupiah(result.price)
    const profit = formatRupiah(result.profit)
    const markup = formatPercent(result.markup)
    const margin = result.margin === 0 && result.profit > 0 ? '< 0,01%' : formatPercent(result.margin)
    rows = [
      { label: 'Harga jual yang disarankan', value: price, primary: true },
      { label: 'Keuntungan per produk', value: profit },
      { label: 'Markup', value: markup },
      { label: 'Profit margin', value: margin },
      { label: 'Modal', value: cost },
    ]
    explanation =
      result.markup === 0
        ? `Dengan markup 0%, harga jual sama dengan modal, ${cost}. Kamu impas: tidak ada keuntungan.`
        : `Modal ${cost} dinaikkan ${markup} menjadi ${price}, jadi untung ${profit} per produk. Karena dihitung dari harga jual, profit margin-nya ${margin}, bukan ${markup}.`
    shareText = [
      'Hasil Kalkulator Markup',
      `Modal: ${cost}`,
      `Markup: ${markup}`,
      `Keuntungan: ${profit}`,
      `Harga jual: ${price}`,
      `Profit margin: ${margin}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-markup')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator markup">
        <MoneyInput
          id="markup-cost"
          label="Modal per produk"
          value={input.cost}
          onChange={update('cost')}
          error={errors.cost}
          hint="Total biaya untuk satu produk (HPP atau harga beli)."
          placeholder="Contoh: 100.000"
        />
        <PercentInput
          id="markup-markup"
          label="Markup yang diinginkan"
          value={input.markup}
          onChange={update('markup')}
          error={errors.markup}
          hint="Persen kenaikan dari modal. Boleh desimal, contoh: 12,5."
          placeholder="Contoh: 50"
          presets={PRESETS}
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Markup"
        revealSignal={revealSignal}
      />
    </div>
  )
}
