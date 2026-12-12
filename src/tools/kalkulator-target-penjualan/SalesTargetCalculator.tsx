import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { DaysInput } from './DaysInput'
import { calculateSalesTarget, validateSalesTargetInput, type SalesTargetErrors, type SalesTargetInput } from './calc'

const EMPTY: SalesTargetInput = { targetRevenue: '', price: '', days: '' }
const FIELD_ORDER = ['targetRevenue', 'price', 'days'] as const

export function SalesTargetCalculator() {
  const [input, setInput] = useState<SalesTargetInput>(EMPTY)
  const [errors, setErrors] = useState<SalesTargetErrors>({})
  // Setelah tombol Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateSalesTargetInput(input)
  const result =
    submitted && validation.ok
      ? calculateSalesTarget(validation.targetRevenue, validation.price, validation.days)
      : null

  const update = (field: keyof SalesTargetInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateSalesTargetInput(next)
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
      if (firstInvalid) document.getElementById(`target-${firstInvalid}`)?.focus()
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
    const units = `${formatNumber(result.units, 0)} unit`
    const daily = `${formatNumber(result.dailyUnits, 0)} unit/hari`
    const dailyRevenue = `${formatRupiah(result.dailyRevenue)}/hari`
    const achieved = formatRupiah(result.achievedRevenue)
    const target = formatRupiah(result.targetRevenue)
    const price = formatRupiah(result.price)
    const days = `${formatNumber(result.days, 0)} hari`
    rows = [
      { label: 'Jumlah produk yang harus terjual', value: units, primary: true },
      { label: 'Target per hari', value: `${formatNumber(result.dailyUnits, 0)} unit` },
      { label: 'Omzet per hari', value: formatRupiah(result.dailyRevenue) },
      { label: 'Omzet jika tercapai', value: achieved },
    ]
    const extra = result.achievedRevenue - result.targetRevenue
    explanation =
      `Untuk omzet ${target} dengan harga ${price} per produk, kamu perlu menjual ${units} dalam ${days}, ` +
      `atau sekitar ${daily}. ` +
      (extra > 0
        ? `Jumlah produk dibulatkan ke atas, jadi omzetmu sedikit melebihi target (${achieved}).`
        : `Jika semua terjual, omzetmu tepat ${achieved}.`) +
      (result.dailyUnits * result.days > result.units
        ? ' Target harian juga dibulatkan ke atas agar target tetap tercapai.'
        : '')
    shareText = [
      'Hasil Kalkulator Target Penjualan',
      `Target omzet: ${target}`,
      `Harga jual per produk: ${price}`,
      `Hari penjualan: ${days}`,
      `Produk yang harus terjual: ${units}`,
      `Target per hari: ${daily}`,
      `Omzet rata-rata per hari: ${dailyRevenue}`,
      `Omzet jika target tercapai: ${achieved}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-target-penjualan')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator target penjualan">
        <MoneyInput
          id="target-targetRevenue"
          label="Target omzet"
          value={input.targetRevenue}
          onChange={update('targetRevenue')}
          error={errors.targetRevenue}
          hint="Total pendapatan yang ingin dicapai dalam periode ini."
          placeholder="Contoh: 10.000.000"
        />
        <MoneyInput
          id="target-price"
          label="Harga jual per produk"
          value={input.price}
          onChange={update('price')}
          error={errors.price}
          placeholder="Contoh: 100.000"
        />
        <DaysInput
          id="target-days"
          label="Jumlah hari penjualan"
          value={input.days}
          onChange={update('days')}
          error={errors.days}
          hint="Bilangan bulat, misalnya 30 untuk sebulan atau 26 hari kerja."
          placeholder="Contoh: 20"
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Target Penjualan"
        revealSignal={revealSignal}
      />
    </div>
  )
}
