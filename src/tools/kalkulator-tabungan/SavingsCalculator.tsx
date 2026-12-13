import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { IntegerInput } from '@/components/tool-page/form/IntegerInput'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { OptionGroup } from '@/components/tool-page/form/OptionGroup'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateSavings, describeTerm, validateSavingsInput, type SavingsErrors, type SavingsInput, type TermUnit } from './calc'

const EMPTY: SavingsInput = { initial: '', deposit: '', rate: '', term: '' }
const FIELD_ORDER = ['initial', 'deposit', 'rate', 'term'] as const
const UNIT_OPTIONS = [
  { value: 'bulan' as const, label: 'Bulan' },
  { value: 'tahun' as const, label: 'Tahun' },
]

export function SavingsCalculator() {
  const [input, setInput] = useState<SavingsInput>(EMPTY)
  const [unit, setUnit] = useState<TermUnit>('bulan')
  const [errors, setErrors] = useState<SavingsErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateSavingsInput(input, unit)
  const result =
    submitted && validation.ok
      ? calculateSavings(validation.initial, validation.deposit, validation.rate, validation.months)
      : null

  const revalidate = (next: SavingsInput, nextUnit: TermUnit) => {
    const v = validateSavingsInput(next, nextUnit)
    setErrors(v.ok ? {} : v.errors)
  }

  const update = (field: keyof SavingsInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) revalidate(next, unit)
    else if (errors[field]) setErrors({ ...errors, [field]: undefined })
  }

  const changeUnit = (next: TermUnit) => {
    setUnit(next)
    if (submitted) revalidate(input, next)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setErrors(validation.ok ? {} : validation.errors)
    if (validation.ok) {
      setRevealSignal((n) => n + 1)
    } else {
      const firstInvalid = FIELD_ORDER.find((f) => validation.errors[f])
      if (firstInvalid) document.getElementById(`tabungan-${firstInvalid}`)?.focus()
    }
  }

  const onReset = () => {
    setInput(EMPTY)
    setUnit('bulan')
    setErrors({})
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (result) {
    const final = formatRupiah(result.finalBalance)
    const deposited = formatRupiah(result.totalDeposited)
    const interest = formatRupiah(result.totalInterest)
    const term = describeTerm(result.months, unit)
    rows = [
      { label: 'Estimasi saldo akhir', value: final, primary: true },
      { label: 'Total uang disetor', value: deposited },
      { label: 'Total bunga diperoleh', value: interest },
      { label: 'Jangka waktu', value: term },
    ]
    explanation =
      `Selama ${term}, kamu menyetor total ${deposited} (saldo awal ${formatRupiah(result.initial)} + ` +
      `${formatRupiah(result.monthlyDeposit)} × ${formatNumber(result.months, 0)} bulan). ` +
      (result.annualRate === 0
        ? 'Tanpa bunga, saldo akhir sama dengan total yang disetor.'
        : `Dengan bunga ${formatPercent(result.annualRate)} per tahun yang dimajemukkan tiap bulan, uangmu bertambah ${interest}. `) +
      'Asumsi: setoran masuk di akhir setiap bulan, jadi setoran bulan terakhir belum sempat berbunga.' +
      (result.annualRate === 0 ? '' : ' Estimasi ini belum dipotong pajak bunga dan biaya admin bank.')
    shareText = [
      'Hasil Kalkulator Tabungan',
      `Saldo awal: ${formatRupiah(result.initial)}`,
      `Setoran per bulan: ${formatRupiah(result.monthlyDeposit)}`,
      `Bunga: ${formatPercent(result.annualRate)} per tahun`,
      `Jangka waktu: ${term}`,
      `Total disetor: ${deposited}`,
      `Total bunga: ${interest}`,
      `Estimasi saldo akhir: ${final}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-tabungan')}`,
    ].join('\n')
  }

  // [&>*]:min-w-0: kolom form dan hasil boleh menyempit di HP 320px, jadi tidak ada geser horizontal.
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator tabungan">
        <MoneyInput
          id="tabungan-initial"
          label="Saldo awal"
          value={input.initial}
          onChange={update('initial')}
          error={errors.initial}
          hint="Uang yang sudah ada di tabungan sekarang. Boleh 0."
          placeholder="Contoh: 10.000.000"
        />
        <MoneyInput
          id="tabungan-deposit"
          label="Setoran rutin per bulan"
          value={input.deposit}
          onChange={update('deposit')}
          error={errors.deposit}
          hint="Dianggap disetor di akhir setiap bulan. Boleh 0 jika hanya ingin melihat pertumbuhan saldo awal."
          placeholder="Contoh: 1.000.000"
        />
        <PercentInput
          id="tabungan-rate"
          label="Estimasi bunga per tahun (% p.a.)"
          value={input.rate}
          onChange={update('rate')}
          error={errors.rate}
          hint="0% sampai 100%. Bunga dimajemukkan setiap bulan (bunga tahunan ÷ 12 per bulan). Isi 0 jika tanpa bunga."
          placeholder="Contoh: 6"
        />
        <IntegerInput
          id="tabungan-term"
          label="Jangka waktu"
          unit={unit}
          value={input.term}
          onChange={update('term')}
          error={errors.term}
          hint={unit === 'tahun' ? 'Bilangan bulat 1–50 tahun.' : 'Bilangan bulat 1–600 bulan.'}
          placeholder={unit === 'tahun' ? 'Contoh: 5' : 'Contoh: 12'}
        />
        <OptionGroup name="tabungan-satuan" legend="Satuan jangka waktu" value={unit} options={UNIT_OPTIONS} onChange={changeUnit} />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Tabungan"
        revealSignal={revealSignal}
      />
    </div>
  )
}
