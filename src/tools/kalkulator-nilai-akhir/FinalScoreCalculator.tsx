import { CircleAlert, CircleCheck } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { cn } from '@/lib/cn'
import { formatNumber } from '@/lib/format'
import { formatFixed2, formatGpa } from '@/lib/grades'
import { CompactInput } from '@/components/tool-page/form/CompactInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { AddRowButton, RowCard } from '@/components/tool-page/form/RowList'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculateFinalScore,
  DEFAULT_COMPONENT_NAMES,
  MAX_COMPONENT_NAME,
  MAX_COMPONENTS,
  sumWeights,
  validateComponentRows,
  weightStatus,
  type ComponentRowErrors,
} from './calc'

interface Row {
  id: number
  name: string
  score: string
  weight: string
}
type RowField = Exclude<keyof Row, 'id'>

const emptyRows = (): Row[] =>
  DEFAULT_COMPONENT_NAMES.map((name, i) => ({ id: i + 1, name, score: '', weight: '' }))
const FIELD_ORDER: (keyof ComponentRowErrors)[] = ['name', 'score', 'weight']

export function FinalScoreCalculator() {
  const [rows, setRows] = useState<Row[]>(emptyRows)
  const [rowErrors, setRowErrors] = useState<ComponentRowErrors[]>([])
  const [formError, setFormError] = useState<string | undefined>()
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)
  const nextId = useRef(DEFAULT_COMPONENT_NAMES.length + 1)

  const validation = validateComponentRows(rows)
  const result = submitted && validation.ok ? calculateFinalScore(validation.components) : null
  const totalWeight = sumWeights(rows)
  const status = weightStatus(totalWeight)

  const apply = (next: Row[], changed?: { index: number; field: RowField }) => {
    setRows(next)
    if (submitted) {
      const v = validateComponentRows(next)
      setRowErrors(v.ok ? [] : v.rowErrors)
      setFormError(v.ok ? undefined : v.formError)
    } else if (changed && rowErrors[changed.index]?.[changed.field]) {
      setRowErrors(rowErrors.map((e, i) => (i === changed.index ? { ...e, [changed.field]: undefined } : e)))
    } else if (!changed) {
      setRowErrors([])
      setFormError(undefined)
    }
  }

  const updateRow = (id: number, field: RowField) => (value: string) => {
    const index = rows.findIndex((r) => r.id === id)
    apply(
      rows.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
      { index, field },
    )
  }
  const addRow = () =>
    rows.length < MAX_COMPONENTS && apply([...rows, { id: nextId.current++, name: '', score: '', weight: '' }])
  const removeRow = (id: number) => rows.length > 1 && apply(rows.filter((r) => r.id !== id))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setRowErrors(validation.ok ? [] : validation.rowErrors)
    setFormError(validation.ok ? undefined : validation.formError)
    if (validation.ok) return setRevealSignal((n) => n + 1)
    const errs = validation.rowErrors
    const i = errs.findIndex((r) => FIELD_ORDER.some((f) => r[f]))
    if (i >= 0) {
      const field = FIELD_ORDER.find((f) => errs[i][f])
      document.getElementById(`nilai-${field}-${rows[i].id}`)?.focus()
    } else if (validation.formError) {
      document.getElementById('nilai-total-bobot')?.focus()
    }
  }

  const onReset = () => {
    setRows(emptyRows())
    nextId.current = DEFAULT_COMPONENT_NAMES.length + 1
    setRowErrors([])
    setFormError(undefined)
    setSubmitted(false)
  }

  let resultRows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (result) {
    const score = formatFixed2(result.finalScore)
    const label = (name: string, i: number) => name || `Komponen ${i + 1}`
    resultRows = [
      { label: 'Nilai akhir (skala 100)', value: score, primary: true },
      { label: 'Nilai huruf (referensi)', value: `${result.letter} (bobot ${formatGpa(result.weight)})` },
      { label: 'Predikat umum', value: result.predicate },
      ...result.lines.map((l, i) => ({
        label: `${label(l.name, i)}: ${formatNumber(l.score, 2)} × ${formatNumber(l.weight, 3)}%`,
        value: `${formatFixed2(l.contribution)} poin`,
      })),
    ]
    explanation =
      `Nilai akhir adalah jumlah kontribusi semua komponen (nilai × bobot ÷ 100) = ${score}. ` +
      'Nilai huruf memakai skala umum A ≥ 85, B ≥ 70, C ≥ 55, D ≥ 40, E < 40. Batas nilai huruf di sekolah atau kampusmu bisa berbeda.'
    shareText = [
      'Hasil Kalkulator Nilai Akhir',
      ...result.lines.map(
        (l, i) =>
          `- ${label(l.name, i)}: nilai ${formatNumber(l.score, 2)}, bobot ${formatNumber(l.weight, 3)}% = ${formatFixed2(l.contribution)} poin`,
      ),
      `Nilai akhir: ${score}`,
      `Nilai huruf (referensi): ${result.letter}, ${result.predicate}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-nilai-akhir')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form kalkulator nilai akhir">
        <div className="space-y-3">
          {rows.map((row, i) => {
            const err = rowErrors[i] ?? {}
            return (
              <RowCard
                key={row.id}
                title={row.name.trim() || `Komponen ${i + 1}`}
                onRemove={() => removeRow(row.id)}
                canRemove={rows.length > 1}
              >
                <div className="space-y-3">
                  <CompactInput
                    id={`nilai-name-${row.id}`}
                    label="Nama komponen (opsional)"
                    mode="text"
                    value={row.name}
                    onChange={updateRow(row.id, 'name')}
                    error={err.name}
                    placeholder="Contoh: Praktikum"
                    maxLength={MAX_COMPONENT_NAME}
                  />
                  <div className="grid grid-cols-2 gap-3 [&>*]:min-w-0">
                    <CompactInput
                      id={`nilai-score-${row.id}`}
                      label="Nilai (0–100)"
                      mode="decimal"
                      value={row.score}
                      onChange={updateRow(row.id, 'score')}
                      error={err.score}
                      placeholder="85"
                    />
                    <CompactInput
                      id={`nilai-weight-${row.id}`}
                      label="Bobot"
                      mode="decimal"
                      unit="%"
                      value={row.weight}
                      onChange={updateRow(row.id, 'weight')}
                      error={err.weight}
                      placeholder="30"
                    />
                  </div>
                </div>
              </RowCard>
            )
          })}

          <div
            id="nilai-total-bobot"
            tabIndex={-1}
            role="status"
            className={cn(
              'flex items-start gap-2 rounded-xl border px-3.5 py-3 text-sm outline-none',
              status.ok
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300'
                : formError
                  ? 'border-red-300 bg-red-50 text-red-700 dark:border-red-400/30 dark:bg-red-500/10 dark:text-red-300'
                  : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200',
            )}
          >
            {status.ok ? (
              <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
            ) : (
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
            )}
            <p>
              <span className="font-semibold">Total bobot saat ini: {formatNumber(totalWeight, 3)}%</span>
              <span> ({status.text})</span>
              {formError && !status.ok && <span className="block">Ubah bobot sampai totalnya tepat 100%, lalu tekan Hitung.</span>}
            </p>
          </div>

          <AddRowButton label="Tambah Komponen" onAdd={addRow} count={rows.length} max={MAX_COMPONENTS} noun="komponen" />
        </div>
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={resultRows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Nilai Akhir"
        revealSignal={revealSignal}
      />
    </div>
  )
}
