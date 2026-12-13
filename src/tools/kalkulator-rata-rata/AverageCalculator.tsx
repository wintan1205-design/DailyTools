import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { TextAreaField } from '@/components/tool-page/form/TextAreaField'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateStats, formatStat, validateNumberList } from './calc'

export function AverageCalculator() {
  const [text, setText] = useState('')
  const [error, setError] = useState<string | undefined>()
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateNumberList(text)
  const result = submitted && validation.ok ? calculateStats(validation.values) : null

  const onChange = (value: string) => {
    setText(value)
    if (submitted) {
      const v = validateNumberList(value)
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
    else document.getElementById('rata-angka')?.focus()
  }

  const onReset = () => {
    setText('')
    setError(undefined)
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (result) {
    const mean = formatStat(result.mean)
    const n = formatNumber(result.count, 0)
    rows = [
      { label: 'Rata-rata (mean)', value: mean, primary: true },
      { label: 'Nilai tengah (median)', value: formatStat(result.median) },
      { label: 'Nilai tertinggi', value: formatStat(result.max) },
      { label: 'Nilai terendah', value: formatStat(result.min) },
      { label: 'Total penjumlahan', value: formatStat(result.sum) },
      { label: 'Jumlah data (n)', value: n },
    ]
    explanation =
      `Rata-rata = total ÷ jumlah data = ${formatStat(result.sum)} ÷ ${n} = ${mean}. ` +
      (result.count % 2 === 1
        ? 'Jumlah data ganjil, jadi median adalah angka yang tepat di tengah setelah diurutkan.'
        : 'Jumlah data genap, jadi median adalah rata-rata dua angka di tengah setelah diurutkan.') +
      ' Hasil ditampilkan sampai 4 angka di belakang koma.'
    shareText = [
      'Hasil Kalkulator Rata-rata',
      `Jumlah data: ${n}`,
      `Rata-rata: ${mean}`,
      `Median: ${formatStat(result.median)}`,
      `Tertinggi: ${formatStat(result.max)}`,
      `Terendah: ${formatStat(result.min)}`,
      `Total: ${formatStat(result.sum)}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-rata-rata')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form kalkulator rata-rata">
        <TextAreaField
          id="rata-angka"
          label="Daftar angka"
          value={text}
          onChange={onChange}
          error={error}
          numeric
          rows={7}
          placeholder={'Contoh:\n80, 85, 90, 75, 95\natau satu angka per baris'}
          hint="Pisahkan dengan Enter, spasi, titik koma, atau koma + spasi. Desimal boleh pakai koma atau titik (85,5 atau 85.5). Maksimal 1.000 angka."
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Rata-rata"
        revealSignal={revealSignal}
      />
    </div>
  )
}
