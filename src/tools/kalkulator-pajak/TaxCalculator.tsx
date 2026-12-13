import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { OptionGroup } from '@/components/tool-page/form/OptionGroup'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateTax, MODE_LABEL, validateTaxInput, type TaxErrors, type TaxInput, type TaxMode } from './calc'

const EMPTY: TaxInput = { amount: '', rate: '' }
const FIELD_ORDER = ['amount', 'rate'] as const
const MODE_OPTIONS = [
  { value: 'tambah' as const, label: MODE_LABEL.tambah, description: 'Dari harga sebelum pajak' },
  { value: 'pisahkan' as const, label: MODE_LABEL.pisahkan, description: 'Dari harga termasuk pajak' },
]

export function TaxCalculator() {
  const [input, setInput] = useState<TaxInput>(EMPTY)
  const [mode, setMode] = useState<TaxMode>('tambah')
  const [errors, setErrors] = useState<TaxErrors>({})
  // Setelah tombol Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateTaxInput(input, mode)
  const result = submitted && validation.ok ? calculateTax(validation.amount, validation.rate, mode) : null

  const update = (field: keyof TaxInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateTaxInput(next, mode)
      setErrors(v.ok ? {} : v.errors)
    } else if (errors[field]) {
      setErrors({ ...errors, [field]: undefined })
    }
  }

  const changeMode = (next: TaxMode) => {
    setMode(next)
    if (submitted) {
      const v = validateTaxInput(input, next)
      setErrors(v.ok ? {} : v.errors)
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
      if (firstInvalid) document.getElementById(`pajak-${firstInvalid}`)?.focus()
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
    const base = formatRupiah(result.base)
    const tax = formatRupiah(result.tax)
    const total = formatRupiah(result.total)
    const rate = formatPercent(result.rate)
    const baseRow = { label: 'Harga dasar / sebelum pajak (DPP)', value: base }
    const taxRow = { label: `Nominal pajak (${rate})`, value: tax }
    const totalRow = { label: 'Harga total / termasuk pajak', value: total }
    const rateRow = { label: 'Tarif pajak yang dipakai', value: rate }
    if (result.mode === 'tambah') {
      rows = [{ ...totalRow, primary: true }, taxRow, baseRow, rateRow]
      explanation =
        result.rate === 0
          ? `Dengan tarif 0%, tidak ada pajak yang ditambahkan. Harga total sama dengan harga sebelum pajak, yaitu ${base}.`
          : `Pajak ${rate} dari harga sebelum pajak ${base} adalah ${tax}. Setelah pajak ditambahkan, harga totalnya menjadi ${total}.`
    } else {
      rows = [{ ...baseRow, primary: true }, taxRow, totalRow, rateRow]
      explanation =
        result.rate === 0
          ? `Dengan tarif 0%, tidak ada pajak di dalam harga. Harga dasarnya sama dengan harga total, yaitu ${total}.`
          : `Harga ${total} sudah termasuk pajak ${rate}. Harga dasarnya ${total} ÷ ${(1 + result.rate / 100).toLocaleString('id-ID', { maximumFractionDigits: 6 })} = ${base}, dan pajak di dalamnya ${tax}. Hasil dibulatkan sampai sen.`
    }
    shareText = [
      `Hasil Kalkulator Pajak (${MODE_LABEL[result.mode]})`,
      `Tarif pajak: ${rate}`,
      `Harga sebelum pajak (DPP): ${base}`,
      `Nominal pajak: ${tax}`,
      `Harga termasuk pajak: ${total}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-pajak')}`,
    ].join('\n')
  }

  // [&>*]:min-w-0: kolom form dan hasil boleh menyempit di HP 320px, jadi tidak ada geser horizontal.
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator pajak">
        <OptionGroup name="pajak-mode" legend="Mode perhitungan" value={mode} options={MODE_OPTIONS} onChange={changeMode} />
        <MoneyInput
          id="pajak-amount"
          label={mode === 'tambah' ? 'Harga sebelum pajak (DPP)' : 'Harga termasuk pajak'}
          value={input.amount}
          onChange={update('amount')}
          error={errors.amount}
          hint={
            mode === 'tambah'
              ? 'Harga dasar yang belum dikenai pajak. Pajak akan ditambahkan di atas harga ini.'
              : 'Harga yang sudah termasuk pajak, misalnya total di struk. Pajaknya akan dipisahkan.'
          }
          placeholder={mode === 'tambah' ? 'Contoh: 1.000.000' : 'Contoh: 1.110.000'}
        />
        <PercentInput
          id="pajak-rate"
          label="Tarif pajak"
          value={input.rate}
          onChange={update('rate')}
          error={errors.rate}
          hint="Isi sendiri sesuai tarif yang berlaku untukmu (0 sampai 100). Boleh desimal, contoh: 2,5."
          placeholder="Contoh: 11"
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Pajak"
        revealSignal={revealSignal}
      />
    </div>
  )
}
