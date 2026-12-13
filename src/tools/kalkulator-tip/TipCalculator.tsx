import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { IntegerInput } from '@/components/tool-page/form/IntegerInput'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateTip, validateTipInput, type TipErrors, type TipInput } from './calc'

/** Jumlah orang otomatis 1 (dibayar sendiri), bisa diubah. */
const EMPTY: TipInput = { bill: '', rate: '', people: '1' }
const FIELD_ORDER = ['bill', 'rate', 'people'] as const
const PRESETS = [5, 10, 15, 20]

export function TipCalculator() {
  const [input, setInput] = useState<TipInput>(EMPTY)
  const [errors, setErrors] = useState<TipErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateTipInput(input)
  const result = submitted && validation.ok ? calculateTip(validation.bill, validation.rate, validation.people) : null

  const update = (field: keyof TipInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateTipInput(next)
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
      if (firstInvalid) document.getElementById(`tip-${firstInvalid}`)?.focus()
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
    const bill = formatRupiah(result.bill)
    const tip = formatRupiah(result.tip)
    const total = formatRupiah(result.total)
    const rate = formatPercent(result.rate)
    const people = `${formatNumber(result.people, 0)} orang`
    const tipPer = formatRupiah(result.tipPerPerson)
    const totalPer = formatRupiah(result.totalPerPerson)
    const shared = result.people > 1
    rows = shared
      ? [
          { label: 'Total bayar per orang', value: totalPer, primary: true },
          { label: 'Tip per orang', value: tipPer },
          { label: `Nominal tip (${rate})`, value: tip },
          { label: 'Total pembayaran (tagihan + tip)', value: total },
          { label: 'Total tagihan', value: bill },
          { label: 'Jumlah orang', value: people },
        ]
      : [
          { label: 'Total pembayaran (tagihan + tip)', value: total, primary: true },
          { label: `Nominal tip (${rate})`, value: tip },
          { label: 'Total tagihan', value: bill },
          { label: 'Jumlah orang', value: people },
        ]
    const roundedNote =
      shared && (result.tipPerPerson * result.people !== result.tip || result.totalPerPerson * result.people !== result.total)
        ? ' Angka per orang dibulatkan sampai sen, jadi jika dikalikan kembali bisa beda sedikit dari total.'
        : ''
    explanation =
      (result.rate === 0
        ? `Tanpa tip (0%), total pembayaran sama dengan tagihan, yaitu ${total}.`
        : `Tip ${rate} dihitung dari total tagihan ${bill}, yaitu ${tip}. Total yang dibayar menjadi ${total}.`) +
      (shared ? ` Dibagi ${people}, masing-masing membayar ${totalPer} (termasuk tip ${tipPer}).` : '') +
      roundedNote
    shareText = [
      'Hasil Kalkulator Tip',
      `Total tagihan: ${bill}`,
      `Tip ${rate}: ${tip}`,
      `Total pembayaran: ${total}`,
      ...(shared ? [`Dibagi: ${people}`, `Tip per orang: ${tipPer}`, `Total per orang: ${totalPer}`] : []),
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-tip')}`,
    ].join('\n')
  }

  // [&>*]:min-w-0: kolom form dan hasil boleh menyempit di HP 320px, jadi tidak ada geser horizontal.
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator tip">
        <MoneyInput
          id="tip-bill"
          label="Total tagihan"
          value={input.bill}
          onChange={update('bill')}
          error={errors.bill}
          hint="Tip dihitung dari angka yang kamu masukkan di sini."
          placeholder="Contoh: 200.000"
        />
        <PercentInput
          id="tip-rate"
          label="Persentase tip"
          value={input.rate}
          onChange={update('rate')}
          error={errors.rate}
          hint="Antara 0 dan 100. Boleh desimal, contoh: 7,5."
          placeholder="Contoh: 10"
          presets={PRESETS}
        />
        <IntegerInput
          id="tip-people"
          label="Jumlah orang"
          unit="orang"
          value={input.people}
          onChange={update('people')}
          error={errors.people}
          hint="Bilangan bulat 1 sampai 1.000. Biarkan 1 jika dibayar sendiri."
          placeholder="Contoh: 2"
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Tip"
        revealSignal={revealSignal}
      />
    </div>
  )
}
