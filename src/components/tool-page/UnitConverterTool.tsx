import { ArrowDownUp, Repeat } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { findUnit, formatUnitNumber, formatWithUnit, unitLabel, type UnitConverter, type UnitDef } from '@/lib/units'
import { DecimalInput } from './form/DecimalInput'
import { FormActions } from './form/FormActions'
import { SelectField } from './form/SelectField'
import { ResultPanel, type ResultRow } from './ResultPanel'

export interface UnitConverterConfig<Id extends string> {
  converter: UnitConverter<Id>
  /** Awalan id elemen form, unik per tools (misalnya "panjang"). */
  idPrefix: string
  /** Path halaman, untuk tautan di teks yang dibagikan. */
  path: string
  /** Nama tools, misalnya "Konversi Panjang". */
  toolName: string
  /** Label kolom nilai, misalnya "Nilai panjang". */
  valueLabel: string
  hint: string
  placeholder: string
  defaultFrom: Id
  defaultTo: Id
  /** Satuan populer untuk ringkasan padanan (satuan asal dan tujuan otomatis dilewati). */
  popular: Id[]
  /**
   * Penjelasan khusus (misalnya rumus suhu). Jika tidak diisi, dipakai penjelasan
   * rasio "1 km = 1.000 m" yang berlaku untuk satuan linear.
   */
  explain?: (value: number, from: UnitDef<Id>, to: UnitDef<Id>, result: number) => string
}

/**
 * Form + hasil bersama untuk keenam tools Unit Converter.
 * Pola sama dengan kalkulator lain: isi → Hitung → hasil, Reset, Salin hasil, Bagikan.
 */
export function UnitConverterTool<Id extends string>({
  converter,
  idPrefix,
  path,
  toolName,
  valueLabel,
  hint,
  placeholder,
  defaultFrom,
  defaultTo,
  popular,
  explain,
}: UnitConverterConfig<Id>) {
  const [value, setValue] = useState('')
  const [from, setFrom] = useState<Id>(defaultFrom)
  const [to, setTo] = useState<Id>(defaultTo)
  const [error, setError] = useState<string | undefined>()
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const valueId = `${idPrefix}-nilai`
  const validation = converter.validate(value, from)
  const fromUnit = findUnit(converter.units, from)
  const toUnit = findUnit(converter.units, to)
  const result =
    submitted && validation.ok && fromUnit && toUnit ? converter.convert(validation.value, from, to) : null

  const revalidate = (nextValue: string, nextFrom: Id) => {
    if (submitted) {
      const v = converter.validate(nextValue, nextFrom)
      setError(v.ok ? undefined : v.error)
    } else if (error) {
      setError(undefined)
    }
  }

  const onValueChange = (next: string) => {
    setValue(next)
    revalidate(next, from)
  }

  const onFromChange = (next: string) => {
    const id = next as Id
    setFrom(id)
    revalidate(value, id)
  }

  const onSwap = () => {
    setFrom(to)
    setTo(from)
    revalidate(value, to)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setError(validation.ok ? undefined : validation.error)
    if (validation.ok) setRevealSignal((n) => n + 1)
    else document.getElementById(valueId)?.focus()
  }

  const onReset = () => {
    setValue('')
    setFrom(defaultFrom)
    setTo(defaultTo)
    setError(undefined)
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (result !== null && validation.ok && fromUnit && toUnit) {
    const input = validation.value
    const inputText = formatWithUnit(input, fromUnit)
    const resultText = formatWithUnit(result, toUnit)
    const others = popular
      .filter((id) => id !== from && id !== to)
      .map((id) => findUnit(converter.units, id))
      .filter((u): u is UnitDef<Id> => u !== null)
      .map((u) => ({ unit: u, text: formatWithUnit(converter.convert(input, from, u.id), u) }))

    rows = [
      { label: `${inputText} sama dengan`, value: resultText, primary: true },
      ...others.map((o) => ({ label: unitLabel(o.unit), value: o.text })),
    ]

    if (from === to) {
      explanation = 'Satuan asal dan tujuan sama, jadi nilainya tidak berubah.'
    } else if (explain) {
      explanation = explain(input, fromUnit, toUnit, result)
    } else {
      const ratio = formatUnitNumber(converter.convert(1, from, to))
      explanation = `Karena 1 ${fromUnit.symbol} = ${ratio} ${toUnit.symbol}, maka ${inputText} = ${resultText}.`
    }

    shareText = [
      `Hasil ${toolName}`,
      `${inputText} = ${resultText}`,
      ...(others.length > 0 ? ['', 'Padanan lain:', ...others.map((o) => `${inputText} = ${o.text}`)] : []),
      '',
      `Konversi di DailyToolsID: ${absoluteUrl(path)}`,
    ].join('\n')
  }

  const options = converter.units.map((u) => ({ value: u.id, label: unitLabel(u) }))

  // [&>*]:min-w-0: kolom form dan hasil boleh menyempit di HP 320px, jadi tidak ada geser horizontal.
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label={`Form ${toolName.toLowerCase()}`}>
        <DecimalInput
          id={valueId}
          label={valueLabel}
          value={value}
          onChange={onValueChange}
          unit={fromUnit?.symbol ?? ''}
          error={error}
          hint={hint}
          placeholder={placeholder}
        />
        <div>
          <SelectField id={`${idPrefix}-dari`} label="Dari satuan" value={from} onChange={onFromChange} options={options} />
          <div className="mt-3 flex justify-center">
            <button
              type="button"
              onClick={onSwap}
              aria-label="Tukar satuan asal dan satuan tujuan"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-slate-50 active:scale-[0.98] dark:border-white/10 dark:bg-night-raised dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <ArrowDownUp className="size-4 shrink-0" aria-hidden />
              Tukar satuan
            </button>
          </div>
          <div className="mt-1">
            <SelectField
              id={`${idPrefix}-ke`}
              label="Ke satuan"
              value={to}
              onChange={(v) => setTo(v as Id)}
              options={options}
            />
          </div>
        </div>
        <FormActions onReset={onReset} submitLabel="Konversi" submitIcon={Repeat} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle={`Hasil ${toolName}`}
        emptyText="Isi nilai dan pilih satuan, lalu tekan Konversi. Hasilnya akan muncul di sini."
        revealSignal={revealSignal}
      />
    </div>
  )
}
