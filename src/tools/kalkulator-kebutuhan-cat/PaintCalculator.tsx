import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber } from '@/lib/format'
import { DecimalInput } from '@/components/tool-page/form/DecimalInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { IntegerInput } from '@/components/tool-page/form/IntegerInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculatePaint,
  DEFAULT_COATS,
  DEFAULT_COVERAGE,
  validatePaintInput,
  type PaintErrors,
  type PaintInput,
} from './calc'

const EMPTY: PaintInput = { length: '', height: '', coats: DEFAULT_COATS, coverage: DEFAULT_COVERAGE, openings: '0' }
const FIELD_ORDER = ['length', 'height', 'coats', 'coverage', 'openings'] as const

const m2 = (v: number) => `${formatNumber(v, 2)} m²`

export function PaintCalculator() {
  const [input, setInput] = useState<PaintInput>(EMPTY)
  const [errors, setErrors] = useState<PaintErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validatePaintInput(input)
  const result =
    submitted && validation.ok
      ? calculatePaint(validation.length, validation.height, validation.coats, validation.coverage, validation.openings)
      : null

  const update = (field: keyof PaintInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validatePaintInput(next)
      setErrors(v.ok ? {} : v.errors)
    } else if (errors[field]) setErrors({ ...errors, [field]: undefined })
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setErrors(validation.ok ? {} : validation.errors)
    if (validation.ok) setRevealSignal((n) => n + 1)
    else {
      const first = FIELD_ORDER.find((f) => validation.errors[f])
      if (first) document.getElementById(`cat-${first}`)?.focus()
    }
  }

  const onReset = () => {
    setInput(EMPTY)
    setErrors({})
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let explanation: string | undefined
  let shareText: string | undefined
  if (result) {
    const liters = `${formatNumber(result.liters, 2)} liter`
    const cans = `${formatNumber(result.cans, 0)} kaleng 2,5 L`
    const pails = `${formatNumber(result.pails, 0)} pail 20 L`
    rows = [
      { label: 'Total kebutuhan cat', value: liters, primary: true },
      { label: 'Kemasan kaleng 2,5 liter', value: `${formatNumber(result.cans, 0)} kaleng` },
      { label: 'Atau kemasan pail 20 liter', value: `${formatNumber(result.pails, 0)} pail` },
      { label: 'Luas dinding (kotor)', value: m2(result.grossArea) },
      { label: 'Luas bersih yang dicat', value: m2(result.netArea) },
      { label: `Total luas pengecatan (${result.coats} lapis)`, value: m2(result.paintedArea) },
    ]
    explanation =
      `Dinding ${formatNumber(result.length, 2)} m × ${formatNumber(result.height, 2)} m = ${m2(result.grossArea)}` +
      (result.openings > 0 ? `, dikurangi pintu/jendela ${m2(result.openings)} menjadi ${m2(result.netArea)}` : '') +
      `. Dicat ${result.coats} lapis = ${m2(result.paintedArea)}, dibagi daya sebar ${formatNumber(result.coverage, 2)} m²/liter = ${liters}. ` +
      `Jumlah kaleng dan pail dibulatkan ke atas agar cat tidak kurang. Daya sebar tiap merek berbeda, jadi cek angka di kemasan cat dan siapkan sedikit cadangan untuk dinding kasar atau warna yang kontras.`
    shareText = [
      'Estimasi Kebutuhan Cat',
      `Luas bersih: ${m2(result.netArea)}`,
      `Jumlah lapisan: ${result.coats} lapis`,
      `Daya sebar: ${formatNumber(result.coverage, 2)} m²/liter`,
      `Total cat: ${liters}`,
      `Setara: ${cans} atau ${pails}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-kebutuhan-cat')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator kebutuhan cat">
        <DecimalInput
          id="cat-length"
          label="Total panjang dinding"
          unit="meter"
          value={input.length}
          onChange={update('length')}
          error={errors.length}
          hint="Jumlahkan panjang semua sisi dinding yang dicat. Contoh ruangan 4 × 3 m: 4 + 3 + 4 + 3 = 14."
          placeholder="Contoh: 12"
        />
        <DecimalInput
          id="cat-height"
          label="Tinggi dinding"
          unit="meter"
          value={input.height}
          onChange={update('height')}
          error={errors.height}
          hint="Boleh desimal, contoh: 2,8."
          placeholder="Contoh: 3"
        />
        <IntegerInput
          id="cat-coats"
          label="Jumlah lapisan pengecatan"
          unit="lapis"
          value={input.coats}
          onChange={update('coats')}
          error={errors.coats}
          hint="1 sampai 5 lapis. Umumnya 2 lapis."
          placeholder="Contoh: 2"
        />
        <DecimalInput
          id="cat-coverage"
          label="Daya sebar cat"
          unit="m²/L"
          value={input.coverage}
          onChange={update('coverage')}
          error={errors.coverage}
          hint="Lihat di kemasan cat. Jika tidak tahu, pakai 10 m² per liter."
          placeholder="Contoh: 10"
        />
        <DecimalInput
          id="cat-openings"
          label="Luas pintu / jendela yang tidak dicat"
          unit="m²"
          value={input.openings}
          onChange={update('openings')}
          error={errors.openings}
          hint="Isi 0 jika tidak ada. Contoh pintu 0,9 × 2 m = 1,8 m²."
          placeholder="Contoh: 1,8"
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel rows={rows} explanation={explanation} shareText={shareText} shareTitle="Estimasi Kebutuhan Cat" revealSignal={revealSignal} />
    </div>
  )
}
