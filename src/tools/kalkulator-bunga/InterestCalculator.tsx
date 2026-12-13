import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { IntegerInput } from '@/components/tool-page/form/IntegerInput'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { OptionGroup } from '@/components/tool-page/form/OptionGroup'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculateInterest,
  COMPOUNDING_LABEL,
  describeTerm,
  TYPE_LABEL,
  validateInterestInput,
  type Compounding,
  type InterestErrors,
  type InterestInput,
  type InterestOptions,
  type InterestType,
  type TermUnit,
} from './calc'

const EMPTY: InterestInput = { principal: '', rate: '', term: '' }
const FIELD_ORDER = ['principal', 'rate', 'term'] as const
const UNIT_OPTIONS = [
  { value: 'tahun' as const, label: 'Tahun' },
  { value: 'bulan' as const, label: 'Bulan' },
]
const TYPE_OPTIONS = [
  { value: 'tunggal' as const, label: 'Bunga Tunggal', description: 'Dari modal awal saja' },
  { value: 'majemuk' as const, label: 'Bunga Majemuk', description: 'Bunga ikut berbunga' },
]
const COMPOUNDING_OPTIONS = [
  { value: 'bulanan' as const, label: 'Bulanan' },
  { value: 'tahunan' as const, label: 'Tahunan' },
]

export function InterestCalculator() {
  const [input, setInput] = useState<InterestInput>(EMPTY)
  const [unit, setUnit] = useState<TermUnit>('tahun')
  const [type, setType] = useState<InterestType>('tunggal')
  const [compounding, setCompounding] = useState<Compounding>('tahunan')
  const [errors, setErrors] = useState<InterestErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const options: InterestOptions = { unit, type, compounding }
  const validation = validateInterestInput(input, options)
  const result =
    submitted && validation.ok
      ? calculateInterest(validation.principal, validation.rate, validation.months, type, compounding)
      : null

  const revalidate = (next: InterestInput, nextOptions: InterestOptions) => {
    const v = validateInterestInput(next, nextOptions)
    setErrors(v.ok ? {} : v.errors)
  }

  const update = (field: keyof InterestInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) revalidate(next, options)
    else if (errors[field]) setErrors({ ...errors, [field]: undefined })
  }

  const changeUnit = (next: TermUnit) => {
    setUnit(next)
    if (submitted) revalidate(input, { ...options, unit: next })
  }
  const changeType = (next: InterestType) => {
    setType(next)
    if (submitted) revalidate(input, { ...options, type: next })
  }
  const changeCompounding = (next: Compounding) => {
    setCompounding(next)
    if (submitted) revalidate(input, { ...options, compounding: next })
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setErrors(validation.ok ? {} : validation.errors)
    if (validation.ok) {
      setRevealSignal((n) => n + 1)
    } else {
      const firstInvalid = FIELD_ORDER.find((f) => validation.errors[f])
      if (firstInvalid) document.getElementById(`bunga-${firstInvalid}`)?.focus()
    }
  }

  const onReset = () => {
    setInput(EMPTY)
    setUnit('tahun')
    setType('tunggal')
    setCompounding('tahunan')
    setErrors({})
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (result) {
    const interest = formatRupiah(result.interest)
    const final = formatRupiah(result.finalValue)
    const principal = formatRupiah(result.principal)
    const growth = formatPercent(result.growthPercent)
    const term = describeTerm(result.months, unit)
    const typeLabel =
      result.type === 'majemuk' && result.compounding
        ? `${TYPE_LABEL.majemuk} (${COMPOUNDING_LABEL[result.compounding]})`
        : TYPE_LABEL.tunggal
    rows = [
      { label: 'Nominal bunga', value: interest, primary: true },
      { label: 'Total nilai akhir', value: final },
      { label: 'Pertumbuhan dari modal', value: growth },
      { label: 'Modal pokok', value: principal },
      { label: 'Jenis bunga', value: typeLabel },
    ]
    const years = formatNumber(result.months / 12, 2)
    const periods =
      result.type === 'majemuk'
        ? result.compounding === 'bulanan'
          ? `${formatNumber(result.months, 0)} periode bulanan dengan bunga ${formatPercent(result.annualRate / 12, 4)} per bulan`
          : `${years} periode tahunan dengan bunga ${formatPercent(result.annualRate)} per tahun`
        : ''
    explanation =
      result.annualRate === 0
        ? `Dengan bunga 0%, modal ${principal} tidak bertambah selama ${term}.`
        : result.type === 'tunggal'
          ? `Bunga Tunggal: bunga ${formatPercent(result.annualRate)} per tahun hanya dihitung dari modal awal ${principal}, ` +
            `jadi selama ${term} (${years} tahun × ${formatPercent(result.annualRate)}) modal bertambah ${interest} (${growth}).`
          : `Bunga Majemuk ${COMPOUNDING_LABEL[result.compounding ?? 'tahunan'].toLowerCase()}: setiap periode, bunga ditambahkan ke modal lalu ikut berbunga. ` +
            `Selama ${term} dihitung ${periods}, sehingga ${principal} tumbuh menjadi ${final} (naik ${growth}). Hasil belum dipotong pajak atau biaya.`
    shareText = [
      'Hasil Kalkulator Bunga',
      `Modal pokok: ${principal}`,
      `Suku bunga: ${formatPercent(result.annualRate)} per tahun`,
      `Jangka waktu: ${term}`,
      `Jenis bunga: ${typeLabel}`,
      `Nominal bunga: ${interest}`,
      `Total nilai akhir: ${final}`,
      `Pertumbuhan: ${growth}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-bunga')}`,
    ].join('\n')
  }

  // [&>*]:min-w-0: kolom form dan hasil boleh menyempit di HP 320px, jadi tidak ada geser horizontal.
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator bunga">
        <MoneyInput
          id="bunga-principal"
          label="Modal pokok"
          value={input.principal}
          onChange={update('principal')}
          error={errors.principal}
          hint="Jumlah uang awal yang disimpan atau dipinjamkan."
          placeholder="Contoh: 10.000.000"
        />
        <PercentInput
          id="bunga-rate"
          label="Suku bunga per tahun (% p.a.)"
          value={input.rate}
          onChange={update('rate')}
          error={errors.rate}
          hint="0% sampai 100%."
          placeholder="Contoh: 6"
        />
        <IntegerInput
          id="bunga-term"
          label="Jangka waktu"
          unit={unit}
          value={input.term}
          onChange={update('term')}
          error={errors.term}
          hint={
            unit === 'tahun'
              ? 'Bilangan bulat 1–50 tahun.'
              : 'Bilangan bulat 1–600 bulan. Bunga tetap dihitung per tahun, misalnya 18 bulan = 1,5 tahun.'
          }
          placeholder={unit === 'tahun' ? 'Contoh: 2' : 'Contoh: 18'}
        />
        <OptionGroup name="bunga-satuan" legend="Satuan jangka waktu" value={unit} options={UNIT_OPTIONS} onChange={changeUnit} />
        <OptionGroup name="bunga-jenis" legend="Jenis bunga" value={type} options={TYPE_OPTIONS} onChange={changeType} />
        {type === 'majemuk' && (
          <OptionGroup
            name="bunga-frekuensi"
            legend="Frekuensi pemajemukan"
            value={compounding}
            options={COMPOUNDING_OPTIONS}
            onChange={changeCompounding}
            hint={
              compounding === 'bulanan'
                ? 'Bunga ditambahkan ke modal setiap bulan (12 kali setahun), masing-masing sebesar bunga tahunan ÷ 12.'
                : 'Bunga ditambahkan ke modal setahun sekali, sebesar bunga tahunan penuh.'
            }
          />
        )}
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Bunga"
        revealSignal={revealSignal}
      />
    </div>
  )
}
