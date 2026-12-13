import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { cn } from '@/lib/cn'
import { formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculateChange,
  calculatePercentOf,
  calculateShare,
  validateChangeInput,
  validatePercentOfInput,
  validateShareInput,
  type PercentMode,
} from './calc'

const MODES: { id: PercentMode; title: string; example: string }[] = [
  { id: 'nilai-dari-persen', title: 'Nilai dari persen', example: '20% dari 150.000 = ?' },
  { id: 'persen-dari-nilai', title: 'Berapa persen', example: '30.000 dari 150.000 = ?%' },
  { id: 'perubahan', title: 'Naik / turun', example: '100.000 → 125.000 = ?%' },
]

const FIELDS = {
  'nilai-dari-persen': ['percent', 'value'],
  'persen-dari-nilai': ['part', 'total'],
  perubahan: ['initial', 'final'],
} as const

type Inputs = Record<string, string>
const EMPTY: Inputs = { percent: '', value: '', part: '', total: '', initial: '', final: '' }
const PRESETS = [5, 10, 20, 25, 50]

type Evaluation = { errors: Inputs } | { title: string; rows: ResultRow[]; explanation: string }

/** Menjalankan validasi + rumus sesuai mode, dan menyusun teks hasil. */
function evaluate(mode: PercentMode, input: Inputs): Evaluation {
  if (mode === 'nilai-dari-persen') {
    const v = validatePercentOfInput({ percent: input.percent, value: input.value })
    if (!v.ok) return { errors: v.errors as Inputs }
    const r = calculatePercentOf(v.values.percent, v.values.value)
    const percent = formatPercent(r.percent)
    const value = formatRupiah(r.value)
    const result = formatRupiah(r.result)
    return {
      title: 'Nilai dari Persentase',
      rows: [
        { label: `${percent} dari ${value}`, value: result, primary: true },
        { label: 'Nilai', value },
        { label: 'Persentase', value: percent },
        { label: `Nilai + ${percent}`, value: formatRupiah(r.increased) },
        { label: `Nilai − ${percent}`, value: formatRupiah(r.decreased) },
      ],
      explanation: `${percent} dari ${value} adalah ${result}. Dihitung dari ${value} × ${percent.replace('%', '')} ÷ 100.`,
    }
  }

  if (mode === 'persen-dari-nilai') {
    const v = validateShareInput({ part: input.part, total: input.total })
    if (!v.ok) return { errors: v.errors as Inputs }
    const r = calculateShare(v.values.part, v.values.total)
    const part = formatRupiah(r.part)
    const total = formatRupiah(r.total)
    const percent = formatPercent(r.percent)
    const tiny = r.percent === 0 && r.part > 0
    return {
      title: 'Persentase dari Nilai',
      rows: [
        { label: `${part} dari ${total}`, value: tiny ? '< 0,01%' : percent, primary: true },
        { label: 'Nilai bagian', value: part },
        { label: 'Nilai total', value: total },
        r.remainder >= 0
          ? { label: 'Sisa dari total', value: formatRupiah(r.remainder) }
          : { label: 'Lebih besar dari total', value: formatRupiah(-r.remainder) },
      ],
      explanation: tiny
        ? `${part} kurang dari 0,01% dari ${total}, sehingga dibulatkan menjadi 0%.`
        : r.percent > 100
          ? `${part} adalah ${percent} dari ${total}. Hasilnya lebih dari 100% karena nilai bagian lebih besar dari nilai total.`
          : `${part} adalah ${percent} dari ${total}. Dihitung dari ${part} ÷ ${total} × 100.`,
    }
  }

  const v = validateChangeInput({ initial: input.initial, final: input.final })
  if (!v.ok) return { errors: v.errors as Inputs }
  const r = calculateChange(v.values.initial, v.values.final)
  const initial = formatRupiah(r.initial)
  const final = formatRupiah(r.final)
  const absPercent = formatPercent(Math.abs(r.percent))
  const absDiff = formatRupiah(Math.abs(r.difference))
  const tiny = r.direction !== 'tetap' && r.percent === 0
  const shown = tiny ? '< 0,01%' : absPercent
  const headline =
    r.direction === 'naik' ? `Naik ${shown}` : r.direction === 'turun' ? `Turun ${shown}` : 'Tetap (0%)'
  return {
    title: 'Perubahan Persentase',
    rows: [
      { label: 'Perubahan persentase', value: headline, primary: true },
      { label: 'Nilai awal', value: initial },
      { label: 'Nilai baru', value: final },
      {
        label: r.direction === 'naik' ? 'Selisih (naik)' : r.direction === 'turun' ? 'Selisih (turun)' : 'Selisih',
        value: r.direction === 'naik' ? `+${absDiff}` : r.direction === 'turun' ? `−${absDiff}` : absDiff,
      },
    ],
    explanation:
      r.direction === 'tetap'
        ? `Nilai awal dan nilai baru sama, ${initial}. Tidak ada kenaikan maupun penurunan.`
        : `Terjadi ${r.direction === 'naik' ? 'kenaikan' : 'penurunan'}: dari ${initial} menjadi ${final}, nilainya ${r.direction} ${absDiff} atau ${shown} dari nilai awal.`,
  }
}

export function PercentageCalculator() {
  const [mode, setMode] = useState<PercentMode>('nilai-dari-persen')
  const [input, setInput] = useState<Inputs>(EMPTY)
  const [errors, setErrors] = useState<Inputs>({})
  // Setelah tombol Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const evaluation = evaluate(mode, input)
  const result = submitted && 'rows' in evaluation ? evaluation : null

  const update = (field: string) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const e = evaluate(mode, next)
      setErrors('errors' in e ? e.errors : {})
    } else if (errors[field]) {
      setErrors({ ...errors, [field]: '' })
    }
  }

  const changeMode = (next: PercentMode) => {
    setMode(next)
    setErrors({})
    setSubmitted(false)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if ('errors' in evaluation) {
      setErrors(evaluation.errors)
      const first = FIELDS[mode].find((f) => evaluation.errors[f])
      if (first) document.getElementById(`persen-${first}`)?.focus()
    } else {
      setErrors({})
      setRevealSignal((n) => n + 1)
    }
  }

  const onReset = () => {
    setInput(EMPTY)
    setErrors({})
    setSubmitted(false)
  }

  const shareText = result
    ? [
        `Hasil Kalkulator Persentase (${result.title})`,
        ...result.rows.map((r) => `${r.label}: ${r.value}`),
        '',
        `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-persentase')}`,
      ].join('\n')
    : undefined

  const money = (field: string, label: string, hint: string, placeholder: string) => (
    <MoneyInput
      id={`persen-${field}`}
      label={label}
      value={input[field]}
      onChange={update(field)}
      error={errors[field] || undefined}
      hint={hint}
      placeholder={placeholder}
    />
  )

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator persentase">
        <fieldset>
          <legend className="mb-1.5 block text-sm font-semibold text-ink dark:text-slate-100">Pilih perhitungan</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {MODES.map((m) => {
              const active = m.id === mode
              return (
                <label
                  key={m.id}
                  className={cn(
                    'flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/15 sm:flex-col sm:gap-1',
                    active
                      ? 'border-navy bg-navy text-white dark:border-white dark:bg-white dark:text-navy'
                      : 'border-slate-200 bg-white text-ink hover:border-slate-300 dark:border-white/10 dark:bg-night-raised dark:text-slate-100',
                  )}
                >
                  <input
                    type="radio"
                    name="persen-mode"
                    value={m.id}
                    checked={active}
                    onChange={() => changeMode(m.id)}
                    className="sr-only"
                  />
                  <span className="text-[15px] font-semibold">{m.title}</span>
                  <span
                    className={cn(
                      'ml-auto text-sm tabular-nums sm:ml-0',
                      active ? 'text-white/80 dark:text-navy/70' : 'text-slate-500 dark:text-slate-400',
                    )}
                  >
                    {m.example}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        {mode === 'nilai-dari-persen' && (
          <>
            <PercentInput
              id="persen-percent"
              label="Persentase"
              value={input.percent}
              onChange={update('percent')}
              error={errors.percent || undefined}
              hint="Boleh desimal (12,5) dan boleh lebih dari 100."
              placeholder="Contoh: 20"
              presets={PRESETS}
              compactPresets
            />
            {money('value', 'Dari nilai', 'Nilai yang ingin diambil persentasenya.', 'Contoh: 150.000')}
          </>
        )}

        {mode === 'persen-dari-nilai' &&
          money('part', 'Nilai bagian', 'Nilai yang ingin dicari persentasenya.', 'Contoh: 30.000')}
        {mode === 'persen-dari-nilai' &&
          money('total', 'Nilai total', 'Nilai pembanding (100%). Tidak boleh nol.', 'Contoh: 150.000')}

        {mode === 'perubahan' && money('initial', 'Nilai awal', 'Nilai sebelum berubah. Tidak boleh nol.', 'Contoh: 100.000')}
        {mode === 'perubahan' && money('final', 'Nilai baru', 'Nilai setelah naik atau turun.', 'Contoh: 125.000')}

        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={result?.rows ?? null}
        explanation={result?.explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Persentase"
        revealSignal={revealSignal}
      />
    </div>
  )
}
