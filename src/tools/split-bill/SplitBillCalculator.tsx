import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { IntegerInput } from '@/components/tool-page/form/IntegerInput'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateSplitBill, validateSplitBillInput, type SplitBillErrors, type SplitBillInput } from './calc'

const EMPTY: SplitBillInput = { subtotal: '', tax: '', service: '', people: '' }
const FIELD_ORDER = ['subtotal', 'tax', 'service', 'people'] as const
const TAX_PRESETS = [0, 5, 10, 15]
const SERVICE_PRESETS = [0, 5, 10, 15]

export function SplitBillCalculator() {
  const [input, setInput] = useState<SplitBillInput>(EMPTY)
  const [errors, setErrors] = useState<SplitBillErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateSplitBillInput(input)
  const result =
    submitted && validation.ok
      ? calculateSplitBill(validation.subtotal, validation.tax, validation.service, validation.people)
      : null

  const update = (field: keyof SplitBillInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateSplitBillInput(next)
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
      if (firstInvalid) document.getElementById(`split-${firstInvalid}`)?.focus()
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
    const per = formatRupiah(result.perPerson)
    const rounded = formatRupiah(result.perPersonRounded)
    const total = formatRupiah(result.total)
    const people = `${formatNumber(result.people, 0)} orang`
    rows = [
      { label: 'Patungan per orang', value: per, primary: true },
      { label: 'Saran pembulatan per orang', value: rounded },
      { label: 'Total tagihan akhir', value: total },
      { label: `Pajak (${formatPercent(result.taxRate)})`, value: formatRupiah(result.tax) },
      { label: `Service charge (${formatPercent(result.serviceRate)})`, value: formatRupiah(result.service) },
      { label: 'Jumlah orang', value: people },
    ]
    explanation =
      `Total ${total} dibagi rata untuk ${people}, jadi masing-masing membayar ${per}. ` +
      (result.roundingSurplus > 0
        ? `Jika semua membayar ${rounded} agar praktis, terkumpul ${formatRupiah(result.roundedCollected)}, ` +
          `lebih ${formatRupiah(result.roundingSurplus)} dari tagihan. Kelebihan ini bisa untuk tip atau dikembalikan.`
        : 'Nominal ini sudah bulat, jadi tidak perlu dibulatkan.')
    shareText = [
      'Hasil Split Bill',
      `Subtotal: ${formatRupiah(result.subtotal)}`,
      `Pajak ${formatPercent(result.taxRate)}: ${formatRupiah(result.tax)}`,
      `Service charge ${formatPercent(result.serviceRate)}: ${formatRupiah(result.service)}`,
      `Total tagihan: ${total}`,
      `Dibagi: ${people}`,
      `Patungan per orang: ${per}`,
      `Saran pembulatan: ${rounded} per orang`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/split-bill')}`,
    ].join('\n')
  }

  // [&>*]:min-w-0: kolom form dan hasil boleh menyempit di HP 320px, jadi tidak ada geser horizontal.
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form split bill">
        <MoneyInput
          id="split-subtotal"
          label="Subtotal tagihan"
          value={input.subtotal}
          onChange={update('subtotal')}
          error={errors.subtotal}
          hint="Total harga makanan atau belanja sebelum pajak dan service charge."
          placeholder="Contoh: 200.000"
        />
        <PercentInput
          id="split-tax"
          label="Pajak / PPN (opsional)"
          value={input.tax}
          onChange={update('tax')}
          error={errors.tax}
          hint="Lihat persentasenya di struk. Kosongkan jika tidak ada (dihitung 0%)."
          placeholder="Contoh: 10"
          presets={TAX_PRESETS}
        />
        <PercentInput
          id="split-service"
          label="Service charge (opsional)"
          value={input.service}
          onChange={update('service')}
          error={errors.service}
          hint="Biaya layanan. Kosongkan jika tidak ada (dihitung 0%)."
          placeholder="Contoh: 5"
          presets={SERVICE_PRESETS}
        />
        <IntegerInput
          id="split-people"
          label="Jumlah orang"
          unit="orang"
          value={input.people}
          onChange={update('people')}
          error={errors.people}
          hint="Bilangan bulat, minimal 2 orang."
          placeholder="Contoh: 4"
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Split Bill"
        revealSignal={revealSignal}
      />
    </div>
  )
}
