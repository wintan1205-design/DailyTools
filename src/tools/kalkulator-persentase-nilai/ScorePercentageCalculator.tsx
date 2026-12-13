import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatPercent } from '@/lib/format'
import { DecimalInput } from '@/components/tool-page/form/DecimalInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { OptionGroup } from '@/components/tool-page/form/OptionGroup'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculateMinimumScore,
  calculateScorePercentage,
  MODE_LABEL,
  validateScoreInput,
  type ScoreErrors,
  type ScoreInput,
  type ScoreMode,
} from './calc'

const EMPTY: ScoreInput = { obtained: '', max: '', target: '' }
const FIELD_ORDER: Record<ScoreMode, (keyof ScoreInput)[]> = {
  persentase: ['obtained', 'max'],
  target: ['max', 'target'],
}
const MODE_OPTIONS = [
  { value: 'persentase' as const, label: 'Hitung Persentase', description: 'Dari skor yang didapat' },
  { value: 'target' as const, label: 'Target Skor Minimal', description: 'Skor untuk lulus KKM' },
]
const pts = (v: number) => `${formatNumber(v, 2)} poin`

export function ScorePercentageCalculator() {
  const [input, setInput] = useState<ScoreInput>(EMPTY)
  const [mode, setMode] = useState<ScoreMode>('persentase')
  const [errors, setErrors] = useState<ScoreErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateScoreInput(input, mode)
  const result =
    submitted && validation.ok
      ? validation.mode === 'persentase'
        ? calculateScorePercentage(validation.obtained, validation.max)
        : calculateMinimumScore(validation.max, validation.target)
      : null

  const update = (field: keyof ScoreInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateScoreInput(next, mode)
      setErrors(v.ok ? {} : v.errors)
    } else if (errors[field]) {
      setErrors({ ...errors, [field]: undefined })
    }
  }

  const changeMode = (next: ScoreMode) => {
    setMode(next)
    if (submitted) {
      const v = validateScoreInput(input, next)
      setErrors(v.ok ? {} : v.errors)
    } else {
      setErrors({})
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setErrors(validation.ok ? {} : validation.errors)
    if (validation.ok) {
      setRevealSignal((n) => n + 1)
    } else {
      const first = FIELD_ORDER[mode].find((f) => validation.errors[f])
      if (first) document.getElementById(`skor-${first}`)?.focus()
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
  if (result?.mode === 'persentase') {
    const percent = formatPercent(result.percent)
    rows = [
      { label: 'Persentase nilai', value: percent, primary: true },
      { label: 'Skor diperoleh / skor maksimal', value: `${formatNumber(result.obtained, 2)} / ${formatNumber(result.max, 2)}` },
      { label: 'Selisih ke nilai sempurna', value: pts(result.gapToPerfect) },
    ]
    explanation =
      `${formatNumber(result.obtained, 2)} ÷ ${formatNumber(result.max, 2)} × 100 = ${percent}. ` +
      (result.gapToPerfect === 0
        ? 'Skormu sudah sempurna.'
        : `Kamu kurang ${pts(result.gapToPerfect)} untuk mendapat nilai sempurna.`)
    shareText = [
      'Hasil Kalkulator Persentase Nilai',
      `Skor: ${formatNumber(result.obtained, 2)} dari ${formatNumber(result.max, 2)}`,
      `Persentase nilai: ${percent}`,
      `Selisih ke nilai sempurna: ${pts(result.gapToPerfect)}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-persentase-nilai')}`,
    ].join('\n')
  } else if (result?.mode === 'target') {
    const min = formatNumber(result.minimumScore, 2)
    const target = formatPercent(result.target)
    rows = [
      { label: `Skor minimal untuk ${target}`, value: min, primary: true },
      ...(result.roundedUp !== null && result.roundedUp !== result.minimumScore
        ? [{ label: 'Saran skor bulat (dibulatkan ke atas)', value: formatNumber(result.roundedUp, 0) }]
        : []),
      { label: 'Skor maksimal', value: formatNumber(result.max, 2) },
      { label: 'Selisih dari skor maksimal', value: pts(result.gapFromMax) },
    ]
    explanation =
      `${formatNumber(result.max, 2)} × ${target} = ${min}. ` +
      (result.roundedUp !== null && result.roundedUp !== result.minimumScore
        ? `Jika skor hanya bisa bilangan bulat, kamu butuh minimal ${formatNumber(result.roundedUp, 0)} agar tidak kurang dari ${target}. `
        : '') +
      'Batas KKM atau nilai lulus ditentukan oleh sekolah atau pengajarmu.'
    shareText = [
      'Hasil Kalkulator Persentase Nilai (target skor)',
      `Skor maksimal: ${formatNumber(result.max, 2)}`,
      `Target: ${target}`,
      `Skor minimal: ${min}`,
      ...(result.roundedUp !== null && result.roundedUp !== result.minimumScore
        ? [`Saran skor bulat: ${formatNumber(result.roundedUp, 0)}`]
        : []),
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-persentase-nilai')}`,
    ].join('\n')
  }

  const maxField = (
    <DecimalInput
      id="skor-max"
      label="Skor maksimal"
      unit="poin"
      value={input.max}
      onChange={update('max')}
      error={errors.max}
      placeholder="Contoh: 50"
      hint="Lebih dari 0, maksimal 1.000.000."
    />
  )

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form kalkulator persentase nilai">
        <OptionGroup name="skor-mode" legend="Pilih perhitungan" value={mode} options={MODE_OPTIONS} onChange={changeMode} />
        {mode === 'persentase' ? (
          <>
            <DecimalInput
              id="skor-obtained"
              label="Skor diperoleh"
              unit="poin"
              value={input.obtained}
              onChange={update('obtained')}
              error={errors.obtained}
              placeholder="Contoh: 42"
              hint="Boleh desimal dengan koma, contoh: 42,5."
            />
            {maxField}
          </>
        ) : (
          <>
            {maxField}
            <PercentInput
              id="skor-target"
              label="Target persentase"
              value={input.target}
              onChange={update('target')}
              error={errors.target}
              placeholder="Contoh: 75"
              presets={[60, 70, 75, 80]}
              hint="Lebih dari 0% sampai 100%, misalnya batas KKM."
            />
          </>
        )}
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle={`Hasil Kalkulator Persentase Nilai: ${MODE_LABEL[mode]}`}
        revealSignal={revealSignal}
      />
    </div>
  )
}
