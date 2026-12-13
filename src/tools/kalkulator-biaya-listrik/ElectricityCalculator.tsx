import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatRupiah } from '@/lib/format'
import { formatUnitNumber } from '@/lib/units'
import { DecimalInput } from '@/components/tool-page/form/DecimalInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { IntegerInput } from '@/components/tool-page/form/IntegerInput'
import { OptionGroup } from '@/components/tool-page/form/OptionGroup'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculateElectricity,
  TARIFF_PRESETS,
  validateElectricityInput,
  type ElectricityErrors,
  type ElectricityInput,
  type TariffChoice,
} from './calc'

const EMPTY: ElectricityInput = { watt: '', hours: '', units: '1', tariff: '' }
const DEFAULT_TARIFF: TariffChoice = '1444.70'
const FIELD_ORDER = ['watt', 'hours', 'units', 'tariff'] as const

const kwh = (v: number) => `${formatUnitNumber(Math.round(v * 1000) / 1000)} kWh`

export function ElectricityCalculator() {
  const [input, setInput] = useState<ElectricityInput>(EMPTY)
  const [choice, setChoice] = useState<TariffChoice>(DEFAULT_TARIFF)
  const [errors, setErrors] = useState<ElectricityErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateElectricityInput(input, choice)
  const result = submitted && validation.ok ? calculateElectricity(validation.watt, validation.hours, validation.units, validation.tariff) : null

  const recheck = (next: ElectricityInput, nextChoice: TariffChoice) => {
    const v = validateElectricityInput(next, nextChoice)
    setErrors(v.ok ? {} : v.errors)
  }

  const update = (field: keyof ElectricityInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) recheck(next, choice)
    else if (errors[field]) setErrors({ ...errors, [field]: undefined })
  }

  const onChoice = (c: TariffChoice) => {
    setChoice(c)
    if (submitted) recheck(input, c)
    else if (errors.tariff) setErrors({ ...errors, tariff: undefined })
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setErrors(validation.ok ? {} : validation.errors)
    if (validation.ok) setRevealSignal((n) => n + 1)
    else {
      const first = FIELD_ORDER.find((f) => validation.errors[f])
      if (first) document.getElementById(`listrik-${first}`)?.focus()
    }
  }

  const onReset = () => {
    setInput(EMPTY)
    setChoice(DEFAULT_TARIFF)
    setErrors({})
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let explanation: string | undefined
  let shareText: string | undefined
  if (result) {
    const tariff = `${formatRupiah(result.tariff)}/kWh`
    const device = `${formatNumber(result.watt, 2)} W × ${formatNumber(result.hours, 2)} jam × ${formatNumber(result.units, 0)} unit`
    rows = [
      { label: 'Estimasi biaya bulanan (30 hari)', value: formatRupiah(result.monthlyCost), primary: true },
      { label: 'Estimasi biaya harian', value: formatRupiah(result.dailyCost) },
      { label: 'Estimasi biaya tahunan (365 hari)', value: formatRupiah(result.yearlyCost) },
      { label: 'Pemakaian energi harian', value: kwh(result.dailyKwh) },
      { label: 'Pemakaian energi bulanan', value: kwh(result.monthlyKwh) },
      { label: 'Tarif yang dipakai', value: tariff },
    ]
    explanation =
      `${device} = ${kwh(result.dailyKwh)} per hari, atau ${kwh(result.monthlyKwh)} per 30 hari. ` +
      `Dengan tarif ${tariff}, biayanya sekitar ${formatRupiah(result.dailyCost)} per hari dan ${formatRupiah(result.monthlyCost)} per bulan. ` +
      'Ini perkiraan pemakaian energi saja: belum termasuk pajak penerangan jalan (PPJ), biaya admin token, atau biaya beban, ' +
      'dan daya nyata perangkat bisa lebih kecil dari angka di label (misalnya kulkas atau AC yang kompresornya hidup-mati).'
    shareText = [
      'Estimasi Biaya Listrik',
      `Perangkat: ${device}`,
      `Tarif: ${tariff}`,
      `Pemakaian: ${kwh(result.dailyKwh)}/hari, ${kwh(result.monthlyKwh)}/bulan`,
      `Biaya harian: ${formatRupiah(result.dailyCost)}`,
      `Biaya bulanan (30 hari): ${formatRupiah(result.monthlyCost)}`,
      `Biaya tahunan (365 hari): ${formatRupiah(result.yearlyCost)}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-biaya-listrik')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator biaya listrik">
        <DecimalInput
          id="listrik-watt"
          label="Daya perangkat"
          unit="watt"
          value={input.watt}
          onChange={update('watt')}
          error={errors.watt}
          hint="Lihat label di belakang perangkat, contoh: 100 W."
          placeholder="Contoh: 100"
        />
        <DecimalInput
          id="listrik-hours"
          label="Lama pemakaian per hari"
          unit="jam"
          value={input.hours}
          onChange={update('hours')}
          error={errors.hours}
          hint="Lebih dari 0 sampai 24 jam. Boleh desimal, contoh: 1,5."
          placeholder="Contoh: 10"
        />
        <IntegerInput
          id="listrik-units"
          label="Jumlah unit perangkat"
          unit="unit"
          value={input.units}
          onChange={update('units')}
          error={errors.units}
          hint="Bilangan bulat 1 sampai 1.000."
          placeholder="Contoh: 1"
        />
        <OptionGroup
          name="listrik-tarif"
          legend="Tarif listrik per kWh"
          value={choice}
          onChange={onChoice}
          options={[
            ...TARIFF_PRESETS.map((p) => ({ value: p.id, label: p.label, description: p.description })),
            { value: 'manual' as const, label: 'Input manual', description: 'Isi tarif sendiri' },
          ]}
          hint="Tarif referensi rumah tangga PLN (sebelum pajak) yang bisa berubah sewaktu-waktu. Cek tarif resmi terbaru di PLN Mobile atau situs PLN."
        />
        {choice === 'manual' && (
          <DecimalInput
            id="listrik-tariff"
            label="Tarif manual"
            unit="Rp/kWh"
            value={input.tariff}
            onChange={update('tariff')}
            error={errors.tariff}
            hint="Lebih dari 0 sampai 100.000. Contoh: 1.444,70."
            placeholder="Contoh: 1.444,70"
          />
        )}
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel rows={rows} explanation={explanation} shareText={shareText} shareTitle="Estimasi Biaya Listrik" revealSignal={revealSignal} />
    </div>
  )
}
