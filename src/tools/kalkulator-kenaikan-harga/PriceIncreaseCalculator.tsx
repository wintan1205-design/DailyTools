import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculatePriceIncrease,
  validatePriceIncreaseInput,
  type PriceIncreaseErrors,
  type PriceIncreaseInput,
} from './calc'

const EMPTY: PriceIncreaseInput = { price: '', rate: '' }
const FIELD_ORDER = ['price', 'rate'] as const
const PRESETS = [5, 10, 15, 25]

export function PriceIncreaseCalculator() {
  const [input, setInput] = useState<PriceIncreaseInput>(EMPTY)
  const [errors, setErrors] = useState<PriceIncreaseErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validatePriceIncreaseInput(input)
  const result = submitted && validation.ok ? calculatePriceIncrease(validation.price, validation.rate) : null

  const update = (field: keyof PriceIncreaseInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validatePriceIncreaseInput(next)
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
      if (firstInvalid) document.getElementById(`kenaikan-${firstInvalid}`)?.focus()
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
    const increase = formatRupiah(result.increase)
    const newPrice = formatRupiah(result.newPrice)
    const rate = formatPercent(result.rate)
    rows = [
      { label: 'Harga baru setelah kenaikan', value: newPrice, primary: true },
      { label: 'Nominal kenaikan', value: increase },
      { label: 'Harga awal', value: price },
      { label: 'Persentase kenaikan', value: rate },
    ]
    explanation = `Harga ${price} naik ${rate}, yaitu bertambah ${increase}. Harga barunya menjadi ${newPrice}.`
    shareText = [
      'Hasil Kalkulator Kenaikan Harga',
      `Harga awal: ${price}`,
      `Kenaikan: ${rate}`,
      `Nominal kenaikan: ${increase}`,
      `Harga baru: ${newPrice}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-kenaikan-harga')}`,
    ].join('\n')
  }

  // [&>*]:min-w-0: kolom form dan hasil boleh menyempit di HP 320px, jadi tidak ada geser horizontal.
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator kenaikan harga">
        <MoneyInput
          id="kenaikan-price"
          label="Harga awal / lama"
          value={input.price}
          onChange={update('price')}
          error={errors.price}
          hint="Harga sebelum naik."
          placeholder="Contoh: 50.000"
        />
        <PercentInput
          id="kenaikan-rate"
          label="Persentase kenaikan harga"
          value={input.rate}
          onChange={update('rate')}
          error={errors.rate}
          hint="Lebih dari 0, maksimal 10.000. Boleh desimal, contoh: 7,5."
          placeholder="Contoh: 15"
          presets={PRESETS}
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Kenaikan Harga"
        revealSignal={revealSignal}
      />
    </div>
  )
}
