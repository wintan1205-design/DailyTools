import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateCommission, validateCommissionInput, type CommissionErrors, type CommissionInput } from './calc'

const EMPTY: CommissionInput = { sales: '', rate: '' }
const FIELD_ORDER = ['sales', 'rate'] as const
const PRESETS = [2.5, 5, 10, 15]

export function CommissionCalculator() {
  const [input, setInput] = useState<CommissionInput>(EMPTY)
  const [errors, setErrors] = useState<CommissionErrors>({})
  // Setelah tombol Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateCommissionInput(input)
  const result = submitted && validation.ok ? calculateCommission(validation.sales, validation.rate) : null

  const update = (field: keyof CommissionInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateCommissionInput(next)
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
      if (firstInvalid) document.getElementById(`komisi-${firstInvalid}`)?.focus()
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
    const sales = formatRupiah(result.sales)
    const commission = formatRupiah(result.commission)
    const net = formatRupiah(result.net)
    const rate = formatPercent(result.rate)
    rows = [
      { label: 'Nominal komisi', value: commission, primary: true },
      { label: 'Sisa setelah komisi', value: net },
      { label: 'Persentase komisi', value: rate },
      { label: 'Nilai transaksi', value: sales },
    ]
    explanation =
      result.rate === 0
        ? `Dengan komisi 0%, tidak ada komisi yang dibayarkan. Seluruh nilai transaksi ${sales} tetap utuh.`
        : result.rate === 100
          ? `Dengan komisi 100%, seluruh nilai transaksi ${sales} menjadi komisi dan tidak ada sisa penjualan.`
          : `Komisi ${rate} dari ${sales} adalah ${commission}. Setelah komisi dibayarkan, sisa penjualan bersihnya ${net}.`
    shareText = [
      'Hasil Kalkulator Komisi',
      `Nilai transaksi: ${sales}`,
      `Komisi: ${rate}`,
      `Nominal komisi: ${commission}`,
      `Sisa penjualan: ${net}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-komisi')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator komisi">
        <MoneyInput
          id="komisi-sales"
          label="Total nilai transaksi atau penjualan"
          value={input.sales}
          onChange={update('sales')}
          error={errors.sales}
          placeholder="Contoh: 10.000.000"
        />
        <PercentInput
          id="komisi-rate"
          label="Persentase komisi"
          value={input.rate}
          onChange={update('rate')}
          error={errors.rate}
          hint="Antara 0 dan 100. Boleh desimal, contoh: 2,5."
          placeholder="Contoh: 5"
          presets={PRESETS}
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Komisi"
        revealSignal={revealSignal}
      />
    </div>
  )
}
