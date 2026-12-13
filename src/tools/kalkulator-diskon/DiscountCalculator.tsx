import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateDiscount, validateDiscountInput, type DiscountErrors, type DiscountInput } from './calc'

const EMPTY: DiscountInput = { price: '', percent: '' }
const PRESETS = [10, 20, 25, 30, 50]

export function DiscountCalculator() {
  const [input, setInput] = useState<DiscountInput>(EMPTY)
  const [errors, setErrors] = useState<DiscountErrors>({})
  // Setelah tombol Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateDiscountInput(input)
  const result = submitted && validation.ok ? calculateDiscount(validation.price, validation.percent) : null

  const update = (field: keyof DiscountInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateDiscountInput(next)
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
      const firstInvalid = (['price', 'percent'] as const).find((f) => validation.errors[f])
      if (firstInvalid) document.getElementById(`diskon-${firstInvalid}`)?.focus()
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
    const percent = formatPercent(result.percent)
    const discount = formatRupiah(result.discount)
    const finalPrice = formatRupiah(result.finalPrice)
    rows = [
      { label: 'Harga setelah diskon', value: finalPrice, primary: true },
      { label: 'Harga awal', value: price },
      { label: 'Diskon', value: percent },
      { label: 'Kamu hemat', value: discount },
    ]
    explanation =
      result.percent === 0
        ? `Tanpa diskon, harga tetap ${price}.`
        : result.percent === 100
          ? `Diskon 100% berarti barang gratis: potongannya sama dengan harga awal, ${price}.`
          : `Diskon ${percent} dari ${price} adalah ${discount}. Jadi kamu cukup membayar ${finalPrice}.`
    shareText = [
      'Hasil Kalkulator Diskon',
      `Harga awal: ${price}`,
      `Diskon: ${percent}`,
      `Potongan: ${discount}`,
      `Harga setelah diskon: ${finalPrice}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-diskon')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator diskon">
        <MoneyInput
          id="diskon-price"
          label="Harga awal"
          value={input.price}
          onChange={update('price')}
          error={errors.price}
          hint="Harga normal sebelum diskon."
          placeholder="Contoh: 150.000"
        />
        <PercentInput
          id="diskon-percent"
          label="Persentase diskon"
          value={input.percent}
          onChange={update('percent')}
          error={errors.percent}
          hint="Antara 0 dan 100. Boleh desimal, contoh: 12,5."
          placeholder="Contoh: 20"
          presets={PRESETS}
          compactPresets
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Diskon"
        revealSignal={revealSignal}
      />
    </div>
  )
}
