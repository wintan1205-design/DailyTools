import { useEffect, useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatDateId, formatLongDateId, formatYmd, toIsoDate, todayLocal } from '@/lib/dates'
import { formatNumber } from '@/lib/format'
import { DateInput } from '@/components/tool-page/form/DateInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { IntegerInput } from '@/components/tool-page/form/IntegerInput'
import { OptionGroup } from '@/components/tool-page/form/OptionGroup'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculateDateDiff,
  shiftDate,
  validateDiffInput,
  validateShiftInput,
  type DateCalcErrors,
  type DateCalcInput,
  type DateMode,
  type DateOperation,
  type DateUnit,
} from './calc'

const EMPTY: DateCalcInput = { start: '', end: '', base: '', amount: '' }
const UNIT_LABEL: Record<DateUnit, string> = { hari: 'hari', minggu: 'minggu', bulan: 'bulan', tahun: 'tahun' }

type Evaluation =
  | { ok: false; errors: DateCalcErrors; outOfRange?: boolean }
  | { ok: true; rows: ResultRow[]; explanation: string; share: string[] }

function evaluate(mode: DateMode, input: DateCalcInput, operation: DateOperation, unit: DateUnit): Evaluation {
  if (mode === 'selisih') {
    const v = validateDiffInput(input)
    if (!v.ok) return v
    const r = calculateDateDiff(v.start, v.end)
    const ymd = formatYmd(r.diff)
    const total = `${formatNumber(r.diff.totalDays, 0)} hari`
    const weeks = `${formatNumber(r.weeks, 0)} minggu ${r.weekRemainderDays} hari`
    const work = `${formatNumber(r.workdays, 0)} hari`
    return {
      ok: true,
      rows: [
        { label: 'Total hari', value: total, primary: true },
        { label: 'Selisih kalender', value: ymd },
        { label: 'Dalam minggu', value: weeks },
        { label: 'Jika tanggal akhir ikut dihitung', value: `${formatNumber(r.totalDaysInclusive, 0)} hari` },
        { label: 'Perkiraan hari kerja (Senin–Jumat)', value: work },
      ],
      explanation:
        (r.swapped ? 'Tanggal akhir lebih awal dari tanggal mulai, jadi urutannya dibalik dan yang ditampilkan adalah selisih absolutnya. ' : '') +
        `Dari ${formatLongDateId(r.start)} sampai ${formatLongDateId(r.end)} berjarak ${total} (${ymd}). ` +
        'Total hari tidak menghitung tanggal akhir, sama seperti menghitung "berapa hari lagi". ' +
        'Hari kerja menghitung Senin–Jumat termasuk tanggal mulai dan akhir, belum dikurangi hari libur nasional atau cuti bersama.',
      share: [
        `Dari: ${formatLongDateId(r.start)}`,
        `Sampai: ${formatLongDateId(r.end)}`,
        `Total: ${total} (${weeks})`,
        `Selisih kalender: ${ymd}`,
        `Perkiraan hari kerja: ${work} (belum dikurangi libur nasional)`,
      ],
    }
  }

  const v = validateShiftInput(input)
  if (!v.ok) return v
  const r = shiftDate(v.base, operation, v.amount, unit)
  if (!r) return { ok: false, errors: { amount: 'Tanggal hasil di luar tahun 1000–9999. Kurangi jumlahnya.' }, outOfRange: true }
  const op = operation === 'tambah' ? '+' : '−'
  const change = `${op} ${formatNumber(r.amount, 0)} ${UNIT_LABEL[unit]}`
  const resultText = formatLongDateId(r.result)
  return {
    ok: true,
    rows: [
      { label: 'Tanggal hasil', value: resultText, primary: true },
      { label: 'Tanggal awal', value: formatLongDateId(r.start) },
      { label: 'Perubahan', value: change },
    ],
    explanation:
      `${formatDateId(r.start)} ${change} adalah ${resultText}.` +
      (unit === 'minggu' ? ` 1 minggu dihitung 7 hari, jadi ${formatNumber(r.amount * 7, 0)} hari.` : '') +
      (r.clamped
        ? ` Tanggal ${r.start.day} tidak ada di bulan tujuan, jadi dipakai tanggal terakhir bulan itu.`
        : ''),
    share: [`Tanggal awal: ${formatLongDateId(r.start)}`, `Perubahan: ${change}`, `Tanggal hasil: ${resultText}`],
  }
}

const FIELD_ORDER = ['start', 'end', 'base', 'amount'] as const

export function DateCalculator() {
  const [mode, setMode] = useState<DateMode>('selisih')
  const [operation, setOperation] = useState<DateOperation>('tambah')
  const [unit, setUnit] = useState<DateUnit>('hari')
  const [input, setInput] = useState<DateCalcInput>(EMPTY)
  const [errors, setErrors] = useState<DateCalcErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  // "Hari ini" diisi di browser (bukan saat prerender) agar sesuai tanggal perangkat.
  useEffect(() => {
    setInput((prev) => (prev.base ? prev : { ...prev, base: toIsoDate(todayLocal()) }))
  }, [])

  const evaluation = evaluate(mode, input, operation, unit)
  const result = submitted && evaluation.ok ? evaluation : null

  const revalidate = (nextMode: DateMode, next: DateCalcInput, nextOp: DateOperation, nextUnit: DateUnit) => {
    if (!submitted) return
    const e = evaluate(nextMode, next, nextOp, nextUnit)
    setErrors(e.ok ? {} : e.errors)
  }

  const update = (field: keyof DateCalcInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) revalidate(mode, next, operation, unit)
    else if (errors[field]) setErrors({ ...errors, [field]: undefined })
  }

  const changeMode = (m: DateMode) => {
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
      if (first) document.getElementById(`tanggal-${first}`)?.focus()
    }
  }

  const onReset = () => {
    setInput({ ...EMPTY, base: toIsoDate(todayLocal()) })
    setOperation('tambah')
    setUnit('hari')
    setErrors({})
    setSubmitted(false)
  }

  const title = mode === 'selisih' ? 'Hasil Selisih Tanggal' : 'Hasil Tambah / Kurangi Tanggal'
  const shareText = result
    ? [title, ...result.share, '', `Hitung di DailyToolsID: ${absoluteUrl('/date-calculator')}`].join('\n')
    : undefined

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator tanggal">
        <OptionGroup
          name="tanggal-mode"
          legend="Pilih perhitungan"
          value={mode}
          onChange={changeMode}
          options={[
            { value: 'selisih', label: 'Selisih Tanggal', description: 'Jarak 2 tanggal' },
            { value: 'tambah-kurangi', label: 'Tambah / Kurangi', description: 'Cari tanggal baru' },
          ]}
        />
        {mode === 'selisih' ? (
          <>
            <DateInput id="tanggal-start" label="Tanggal mulai" value={input.start} onChange={update('start')} error={errors.start} />
            <DateInput
              id="tanggal-end"
              label="Tanggal akhir"
              value={input.end}
              onChange={update('end')}
              error={errors.end}
              hint="Boleh lebih awal dari tanggal mulai; selisihnya tetap dihitung."
            />
          </>
        ) : (
          <>
            <DateInput
              id="tanggal-base"
              label="Tanggal awal"
              value={input.base}
              onChange={update('base')}
              error={errors.base}
              hint="Otomatis hari ini. Ubah jika perlu."
            />
            <OptionGroup
              name="tanggal-operasi"
              legend="Operasi"
              value={operation}
              onChange={(o) => {
                setOperation(o)
                revalidate(mode, input, o, unit)
              }}
              options={[
                { value: 'tambah', label: 'Tambah (+)' },
                { value: 'kurangi', label: 'Kurangi (−)' },
              ]}
            />
            <IntegerInput
              id="tanggal-amount"
              label="Jumlah"
              unit={UNIT_LABEL[unit]}
              value={input.amount}
              onChange={update('amount')}
              error={errors.amount}
              hint="Bilangan bulat 1 sampai 10.000."
              placeholder="Contoh: 30"
            />
            <OptionGroup
              name="tanggal-satuan"
              legend="Satuan waktu"
              value={unit}
              onChange={(u) => {
                setUnit(u)
                revalidate(mode, input, operation, u)
              }}
              options={[
                { value: 'hari', label: 'Hari' },
                { value: 'minggu', label: 'Minggu' },
                { value: 'bulan', label: 'Bulan' },
                { value: 'tahun', label: 'Tahun' },
              ]}
            />
          </>
        )}
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={result?.rows ?? null}
        explanation={result?.explanation}
        shareText={shareText}
        shareTitle={title}
        revealSignal={revealSignal}
      />
    </div>
  )
}
