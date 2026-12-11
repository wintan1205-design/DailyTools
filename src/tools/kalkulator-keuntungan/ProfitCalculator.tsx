import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateProfit, validateProfitInput, type ProfitErrors, type ProfitInput } from './calc'

const EMPTY: ProfitInput = { cost: '', revenue: '' }
const FIELD_ORDER = ['cost', 'revenue'] as const

/** Persen tanpa tanda minus; perubahan yang sangat kecil ditulis "< 0,01%". */
const percentText = (percent: number, profit: number) =>
  percent === 0 && profit !== 0 ? '< 0,01%' : formatPercent(Math.abs(percent))

export function ProfitCalculator() {
  const [input, setInput] = useState<ProfitInput>(EMPTY)
  const [errors, setErrors] = useState<ProfitErrors>({})
  // Setelah tombol Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateProfitInput(input)
  const result = submitted && validation.ok ? calculateProfit(validation.cost, validation.revenue) : null

  const update = (field: keyof ProfitInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateProfitInput(next)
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
      if (firstInvalid) document.getElementById(`untung-${firstInvalid}`)?.focus()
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
    const revenue = formatRupiah(result.revenue)
    const amount = formatRupiah(Math.abs(result.profit))
    const pct = percentText(result.percent, result.profit)

    if (result.status === 'untung') {
      rows = [
        { label: 'Keuntungan', value: amount, primary: true },
        { label: 'Status', value: 'Untung' },
        { label: 'Persentase keuntungan', value: pct },
        { label: 'Modal', value: cost },
        { label: 'Pendapatan', value: revenue },
      ]
      explanation = `Kamu untung ${amount}. Pendapatan ${revenue} dikurangi modal ${cost}, dan keuntungannya setara ${pct} dari modal.`
    } else if (result.status === 'rugi') {
      rows = [
        { label: 'Kerugian', value: amount, primary: true },
        { label: 'Status', value: 'Rugi' },
        { label: 'Persentase kerugian', value: pct },
        { label: 'Modal', value: cost },
        { label: 'Pendapatan', value: revenue },
      ]
      explanation = `Kamu rugi ${amount} karena pendapatan ${revenue} lebih kecil dari modal ${cost}. Kerugiannya setara ${pct} dari modal.`
    } else {
      rows = [
        { label: 'Hasil', value: 'Impas', primary: true },
        { label: 'Keuntungan', value: formatRupiah(0) },
        { label: 'Persentase keuntungan', value: formatPercent(0) },
        { label: 'Modal', value: cost },
        { label: 'Pendapatan', value: revenue },
      ]
      explanation = `Pendapatan sama dengan modal, ${cost}. Kamu impas: tidak untung dan tidak rugi.`
    }

    const headline =
      result.status === 'untung'
        ? `Keuntungan: ${amount} (${pct} dari modal)`
        : result.status === 'rugi'
          ? `Kerugian: ${amount} (${pct} dari modal)`
          : 'Hasil: Impas (tidak untung, tidak rugi)'
    shareText = [
      'Hasil Kalkulator Keuntungan',
      `Modal: ${cost}`,
      `Pendapatan: ${revenue}`,
      headline,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-keuntungan')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator keuntungan">
        <MoneyInput
          id="untung-cost"
          label="Modal atau total biaya"
          value={input.cost}
          onChange={update('cost')}
          error={errors.cost}
          hint="Semua uang yang dikeluarkan, misalnya harga beli barang dan ongkos."
          placeholder="Contoh: 100.000"
        />
        <MoneyInput
          id="untung-revenue"
          label="Harga jual atau total pendapatan"
          value={input.revenue}
          onChange={update('revenue')}
          error={errors.revenue}
          hint="Uang yang diterima dari penjualan. Boleh lebih kecil dari modal."
          placeholder="Contoh: 150.000"
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Keuntungan"
        revealSignal={revealSignal}
      />
    </div>
  )
}
