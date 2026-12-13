import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatRupiah } from '@/lib/format'
import { DecimalInput } from '@/components/tool-page/form/DecimalInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { OptionGroup } from '@/components/tool-page/form/OptionGroup'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculateEfficiency,
  calculateTripCost,
  DEFAULT_PRICE,
  validateEfficiencyInput,
  validateTripInput,
  type FuelErrors,
  type FuelInput,
  type FuelMode,
} from './calc'

const EMPTY: FuelInput = { distance: '', efficiency: '', fuel: '', price: DEFAULT_PRICE }
const FIELD_ORDER = ['distance', 'efficiency', 'fuel', 'price'] as const

const liters = (v: number) => `${formatNumber(v, 2)} liter`
const km = (v: number) => `${formatNumber(v, 2)} km`

type Evaluation = { ok: false; errors: FuelErrors } | { ok: true; rows: ResultRow[]; explanation: string; share: string[] }

function evaluate(mode: FuelMode, input: FuelInput): Evaluation {
  if (mode === 'biaya') {
    const v = validateTripInput(input)
    if (!v.ok) return v
    const r = calculateTripCost(v.distance, v.efficiency, v.price)
    const need = liters(r.liters)
    const rows: ResultRow[] =
      r.cost !== null && r.costPerKm !== null
        ? [
            { label: 'Estimasi total biaya BBM', value: formatRupiah(r.cost), primary: true },
            { label: 'Total kebutuhan BBM', value: need },
            { label: 'Biaya per kilometer', value: `${formatRupiah(r.costPerKm)}/km` },
            { label: 'Harga BBM', value: `${formatRupiah(r.price ?? 0)}/liter` },
          ]
        : [{ label: 'Total kebutuhan BBM', value: need, primary: true }]
    rows.push({ label: 'Jarak tempuh', value: km(r.distance) }, { label: 'Konsumsi kendaraan', value: `${formatNumber(r.efficiency, 2)} km/liter` })
    return {
      ok: true,
      rows,
      explanation:
        `Perjalanan ${km(r.distance)} dengan kendaraan ${formatNumber(r.efficiency, 2)} km/liter membutuhkan sekitar ${need} BBM` +
        (r.cost !== null ? `, dengan biaya ${formatRupiah(r.cost)} (${formatRupiah(r.costPerKm ?? 0)} per km).` : '. Isi harga BBM untuk melihat biayanya.') +
        ' Hasil ini perkiraan; konsumsi nyata dipengaruhi kemacetan, muatan, kecepatan, dan kondisi kendaraan.',
      share: [
        `Jarak: ${km(r.distance)}`,
        `Konsumsi: ${formatNumber(r.efficiency, 2)} km/liter`,
        `Kebutuhan BBM: ${need}`,
        ...(r.cost !== null ? [`Harga BBM: ${formatRupiah(r.price ?? 0)}/liter`, `Estimasi biaya: ${formatRupiah(r.cost)}`] : []),
      ],
    }
  }

  const v = validateEfficiencyInput(input)
  if (!v.ok) return v
  const r = calculateEfficiency(v.distance, v.fuel, v.price)
  const ratio = `${formatNumber(r.kmPerLiter, 2)} km/liter`
  const per100 = `${formatNumber(r.litersPer100Km, 2)} liter/100 km`
  const rows: ResultRow[] = [
    { label: 'Rasio efisiensi', value: ratio, primary: true },
    { label: 'Konsumsi per 100 km', value: per100 },
  ]
  if (r.cost !== null) rows.push({ label: 'Total biaya BBM', value: formatRupiah(r.cost) })
  rows.push({ label: 'Jarak tempuh', value: km(r.distance) }, { label: 'BBM terpakai', value: liters(r.fuel) })
  return {
    ok: true,
    rows,
    explanation:
      `Kendaraanmu menempuh ${km(r.distance)} dengan ${liters(r.fuel)}, jadi 1 liter BBM cukup untuk sekitar ${formatNumber(r.kmPerLiter, 2)} km (${per100}).` +
      (r.cost !== null ? ` Biaya BBM yang terpakai ${formatRupiah(r.cost)}.` : '') +
      ' Semakin besar angka km/liter, semakin irit kendaraanmu.',
    share: [
      `Jarak: ${km(r.distance)}`,
      `BBM terpakai: ${liters(r.fuel)}`,
      `Rasio: ${ratio}`,
      `Konsumsi: ${per100}`,
      ...(r.cost !== null ? [`Total biaya BBM: ${formatRupiah(r.cost)}`] : []),
    ],
  }
}

export function FuelCalculator() {
  const [mode, setMode] = useState<FuelMode>('biaya')
  const [input, setInput] = useState<FuelInput>(EMPTY)
  const [errors, setErrors] = useState<FuelErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const evaluation = evaluate(mode, input)
  const result = submitted && evaluation.ok ? evaluation : null

  const update = (field: keyof FuelInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const e = evaluate(mode, next)
      setErrors(e.ok ? {} : e.errors)
    } else if (errors[field]) setErrors({ ...errors, [field]: undefined })
  }

  const changeMode = (m: FuelMode) => {
    setMode(m)
    setErrors({})
    setSubmitted(false)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setErrors(evaluation.ok ? {} : evaluation.errors)
    if (evaluation.ok) setRevealSignal((n) => n + 1)
    else {
      const first = FIELD_ORDER.find((f) => !evaluation.ok && evaluation.errors[f])
      if (first) document.getElementById(`bbm-${first}`)?.focus()
    }
  }

  const onReset = () => {
    setInput(EMPTY)
    setErrors({})
    setSubmitted(false)
  }

  const title = mode === 'biaya' ? 'Estimasi Biaya BBM Perjalanan' : 'Rasio Konsumsi BBM'
  const shareText = result ? [title, ...result.share, '', `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-konsumsi-bbm')}`].join('\n') : undefined

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator konsumsi BBM">
        <OptionGroup
          name="bbm-mode"
          legend="Pilih perhitungan"
          value={mode}
          onChange={changeMode}
          options={[
            { value: 'biaya', label: 'Biaya Perjalanan', description: 'Butuh berapa liter?' },
            { value: 'rasio', label: 'Rasio km/L', description: 'Seberapa irit?' },
          ]}
        />
        <DecimalInput
          id="bbm-distance"
          label="Jarak tempuh"
          unit="km"
          value={input.distance}
          onChange={update('distance')}
          error={errors.distance}
          hint="Boleh desimal, contoh: 12,5."
          placeholder="Contoh: 150"
        />
        {mode === 'biaya' ? (
          <DecimalInput
            id="bbm-efficiency"
            label="Konsumsi rata-rata kendaraan"
            unit="km/L"
            value={input.efficiency}
            onChange={update('efficiency')}
            error={errors.efficiency}
            hint="Berapa km yang bisa ditempuh dengan 1 liter BBM."
            placeholder="Contoh: 15"
          />
        ) : (
          <DecimalInput
            id="bbm-fuel"
            label="Jumlah BBM terpakai"
            unit="liter"
            value={input.fuel}
            onChange={update('fuel')}
            error={errors.fuel}
            hint="Contoh: dari isi penuh ke isi penuh berikutnya."
            placeholder="Contoh: 10"
          />
        )}
        <MoneyInput
          id="bbm-price"
          label="Harga BBM per liter (opsional)"
          value={input.price}
          onChange={update('price')}
          error={errors.price}
          hint="Sesuaikan dengan harga di SPBU. Kosongkan jika tidak perlu menghitung biaya."
          placeholder="Contoh: 10.000"
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel rows={result?.rows ?? null} explanation={result?.explanation} shareText={shareText} shareTitle={title} revealSignal={revealSignal} />
    </div>
  )
}
