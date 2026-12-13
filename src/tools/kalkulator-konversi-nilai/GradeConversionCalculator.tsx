import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { cn } from '@/lib/cn'
import { formatNumber } from '@/lib/format'
import { formatFixed2, formatGpa } from '@/lib/grades'
import { DecimalInput } from '@/components/tool-page/form/DecimalInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { OptionGroup } from '@/components/tool-page/form/OptionGroup'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { CONVERSION_SCALES, convertScore, SCALE_LABEL, validateScore, type ConversionScale } from './calc'

const SCALE_OPTIONS = [
  { value: 'plus-minus' as const, label: 'Plus/Minus', description: 'A, A-, B+ … E' },
  { value: 'umum' as const, label: 'Umum 5 Tingkat', description: 'A, B, C, D, E' },
]

export function GradeConversionCalculator() {
  const [value, setValue] = useState('')
  const [scale, setScale] = useState<ConversionScale>('plus-minus')
  const [error, setError] = useState<string | undefined>()
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateScore(value)
  const result = submitted && validation.ok ? convertScore(validation.score, scale) : null

  const onChange = (next: string) => {
    setValue(next)
    if (submitted) {
      const v = validateScore(next)
      setError(v.ok ? undefined : v.error)
    } else if (error) {
      setError(undefined)
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setError(validation.ok ? undefined : validation.error)
    if (validation.ok) setRevealSignal((n) => n + 1)
    else document.getElementById('konversi-nilai')?.focus()
  }

  const onReset = () => {
    setValue('')
    setScale('plus-minus')
    setError(undefined)
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (result) {
    const score = formatNumber(result.score, 2)
    const range = `${formatFixed2(result.band.min)}–${formatFixed2(result.band.maxLabel)}`
    rows = [
      { label: 'Nilai huruf', value: result.letter, primary: true },
      { label: 'Bobot nilai (skala 4,00)', value: formatGpa(result.weight) },
      { label: 'Predikat', value: result.predicate },
      { label: 'Status umum', value: result.status },
      { label: 'Rentang nilai huruf ini', value: range },
    ]
    explanation =
      `Nilai ${score} berada di rentang ${range}, jadi menurut ${SCALE_LABEL[result.scale]} nilainya ${result.letter} dengan bobot ${formatGpa(result.weight)}. ` +
      'Skala ini referensi umum. Sekolah dan kampus bisa memakai batas nilai, bobot, dan aturan kelulusan sendiri.'
    shareText = [
      'Hasil Kalkulator Konversi Nilai',
      `Nilai angka: ${score}`,
      `Skala: ${SCALE_LABEL[result.scale]}`,
      `Nilai huruf: ${result.letter} (bobot ${formatGpa(result.weight)})`,
      `Predikat: ${result.predicate}, ${result.status}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-konversi-nilai')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form kalkulator konversi nilai">
        <DecimalInput
          id="konversi-nilai"
          label="Nilai angka (0–100)"
          unit="/ 100"
          value={value}
          onChange={onChange}
          error={error}
          placeholder="Contoh: 82"
          hint="Boleh desimal sampai 2 angka di belakang koma, contoh: 84,99."
        />
        <OptionGroup name="konversi-skala" legend="Skala konversi" value={scale} options={SCALE_OPTIONS} onChange={setScale} />
        <FormActions onReset={onReset} />
      </form>

      {/* Hasil + tabel referensi. ResultPanel dibuat setinggi isinya (bukan h-full) agar tabel tidak keluar dari kartu. */}
      <div className="space-y-4 [&>section:first-child]:h-auto">
        <ResultPanel
          rows={rows}
          explanation={explanation}
          shareText={shareText}
          shareTitle="Hasil Kalkulator Konversi Nilai"
          revealSignal={revealSignal}
        />
        <ScaleTable scale={scale} activeLetter={result?.scale === scale ? result.letter : undefined} />
      </div>
    </div>
  )
}

/** Tabel rentang nilai dari skala yang dipilih, agar batas tiap grade terlihat jelas. */
function ScaleTable({ scale, activeLetter }: { scale: ConversionScale; activeLetter?: string }) {
  return (
    <section aria-labelledby="tabel-skala" className="rounded-2xl border border-slate-200/90 p-3.5 sm:p-5 dark:border-white/[0.07]">
      <h2 id="tabel-skala" className="text-sm font-semibold text-ink dark:text-white">
        Tabel {SCALE_LABEL[scale]}
      </h2>
      <table className="mt-3 w-full text-sm tabular-nums">
        <thead>
          <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
            <th scope="col" className="pr-2 pb-2 font-medium">Rentang</th>
            <th scope="col" className="pr-2 pb-2 font-medium">Huruf</th>
            <th scope="col" className="pr-2 pb-2 font-medium">Bobot</th>
            <th scope="col" className="pb-2 text-right font-medium">Predikat</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200/80 dark:divide-white/[0.07]">
          {CONVERSION_SCALES[scale].map((b) => {
            const on = b.letter === activeLetter
            return (
              <tr
                key={b.letter}
                className={cn(on ? 'bg-primary/[0.06] font-semibold text-navy dark:bg-white/[0.06] dark:text-white' : 'text-slate-600 dark:text-slate-300')}
              >
                <td className="py-2 pr-2 whitespace-nowrap">
                  {formatFixed2(b.min)}–{formatFixed2(b.maxLabel)}
                </td>
                <td className="py-2 pr-2">
                  {b.letter}
                  {on && <span className="sr-only"> (hasilmu)</span>}
                </td>
                <td className="py-2 pr-2">{formatGpa(b.weight)}</td>
                <td className="py-2 text-right">{b.predicate}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Status umum: A sampai C = Lulus, D dan E = Mengulang / Bersyarat. Setiap institusi pendidikan dapat memiliki ambang batas dan aturan kelulusan sendiri.
      </p>
    </section>
  )
}
