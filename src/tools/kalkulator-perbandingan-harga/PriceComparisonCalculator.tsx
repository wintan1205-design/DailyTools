import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatPercent, formatRupiah } from '@/lib/format'
import { DecimalInput } from '@/components/tool-page/form/DecimalInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { OptionGroup } from '@/components/tool-page/form/OptionGroup'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  comparePrices,
  formatUnitPrice,
  validatePriceComparisonInput,
  type PriceComparisonErrors,
  type PriceComparisonInput,
} from './calc'

type Unit = 'satuan' | 'gram' | 'ml' | 'pcs'

const EMPTY: PriceComparisonInput = { priceA: '', qtyA: '', priceB: '', qtyB: '' }
const FIELD_ORDER = ['priceA', 'qtyA', 'priceB', 'qtyB'] as const
const UNIT_OPTIONS = [
  { value: 'satuan' as const, label: 'Satuan' },
  { value: 'gram' as const, label: 'Gram' },
  { value: 'ml' as const, label: 'ml' },
  { value: 'pcs' as const, label: 'pcs' },
]

export function PriceComparisonCalculator() {
  const [input, setInput] = useState<PriceComparisonInput>(EMPTY)
  const [unit, setUnit] = useState<Unit>('satuan')
  const [errors, setErrors] = useState<PriceComparisonErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validatePriceComparisonInput(input)
  const result =
    submitted && validation.ok ? comparePrices(validation.priceA, validation.qtyA, validation.priceB, validation.qtyB) : null

  const update = (field: keyof PriceComparisonInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validatePriceComparisonInput(next)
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
      if (firstInvalid) document.getElementById(`banding-${firstInvalid}`)?.focus()
    }
  }

  const onReset = () => {
    setInput(EMPTY)
    setUnit('satuan')
    setErrors({})
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (result) {
    const per = `per ${unit}`
    const unitA = `${formatUnitPrice(result.unitA)} ${per}`
    const unitB = `${formatUnitPrice(result.unitB)} ${per}`
    const qtyA = `${formatNumber(result.qtyA, 6)} ${unit}`
    const qtyB = `${formatNumber(result.qtyB, 6)} ${unit}`
    const diff = `${formatUnitPrice(result.difference)} ${per}`
    const savings = formatPercent(result.savingsPercent)
    const verdict =
      result.cheaper === 'sama' ? 'Harga per satuan sama' : `Produk ${result.cheaper} lebih hemat`
    rows = [
      { label: 'Kesimpulan', value: verdict, primary: true },
      { label: 'Harga satuan Produk A', value: unitA },
      { label: 'Harga satuan Produk B', value: unitB },
      { label: 'Selisih harga satuan', value: diff },
      { label: 'Persentase lebih hemat', value: savings },
      { label: 'Produk A', value: `${formatRupiah(result.priceA)} / ${qtyA}` },
      { label: 'Produk B', value: `${formatRupiah(result.priceB)} / ${qtyB}` },
    ]
    if (result.cheaper === 'sama') {
      explanation = `Produk A dan Produk B sama-sama ${unitA}, jadi tidak ada yang lebih hemat. Pilih sesuai kebutuhan, misalnya ukuran yang pas agar tidak terbuang.`
    } else {
      const winner = result.cheaper
      const loser = winner === 'A' ? 'B' : 'A'
      explanation =
        `Produk ${winner} lebih murah ${diff} dibanding Produk ${loser}, atau ${savings} lebih hemat. ` +
        'Pastikan kedua produk diisi dengan satuan yang sama (misalnya sama-sama gram). Kemasan lebih hemat hanya untung jika isinya benar-benar terpakai.'
    }
    shareText = [
      'Hasil Kalkulator Perbandingan Harga',
      `Produk A: ${formatRupiah(result.priceA)} / ${qtyA} = ${unitA}`,
      `Produk B: ${formatRupiah(result.priceB)} / ${qtyB} = ${unitB}`,
      `Kesimpulan: ${verdict}`,
      ...(result.cheaper === 'sama' ? [] : [`Selisih: ${diff} (lebih hemat ${savings})`]),
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-perbandingan-harga')}`,
    ].join('\n')
  }

  const productFields = (key: 'A' | 'B') => {
    const priceField = `price${key}` as const
    const qtyField = `qty${key}` as const
    return (
      <fieldset className="space-y-4">
        <legend className="mb-3 text-base font-bold text-ink dark:text-white">Produk {key}</legend>
        <MoneyInput
          id={`banding-${priceField}`}
          label={`Harga Produk ${key}`}
          value={input[priceField]}
          onChange={update(priceField)}
          error={errors[priceField]}
          placeholder={key === 'A' ? 'Contoh: 10.000' : 'Contoh: 20.000'}
        />
        <DecimalInput
          id={`banding-${qtyField}`}
          label={`Isi / jumlah Produk ${key}`}
          unit={unit}
          value={input[qtyField]}
          onChange={update(qtyField)}
          error={errors[qtyField]}
          hint={key === 'A' ? 'Boleh desimal dengan koma, contoh: 0,5 atau 1,5.' : undefined}
          placeholder={key === 'A' ? 'Contoh: 200' : 'Contoh: 500'}
        />
      </fieldset>
    )
  }

  // [&>*]:min-w-0: kolom form dan hasil boleh menyempit di HP 320px, jadi tidak ada geser horizontal.
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form kalkulator perbandingan harga">
        <OptionGroup
          name="banding-satuan"
          legend="Satuan ukuran (berlaku untuk kedua produk)"
          value={unit}
          options={UNIT_OPTIONS}
          onChange={setUnit}
          hint="Hanya label. Pastikan isi kedua produk ditulis dalam satuan yang sama."
        />
        {productFields('A')}
        {productFields('B')}
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Perbandingan Harga"
        revealSignal={revealSignal}
      />
    </div>
  )
}
