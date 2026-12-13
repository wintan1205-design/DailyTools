import { useRef, useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber } from '@/lib/format'
import { formatFixed2, formatGpa, LETTER_WEIGHTS } from '@/lib/grades'
import { CompactInput } from '@/components/tool-page/form/CompactInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { AddRowButton, RowCard } from '@/components/tool-page/form/RowList'
import { SelectField } from '@/components/tool-page/form/SelectField'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculateSemesterGpa,
  DEFAULT_COURSES,
  MANUAL,
  MAX_COURSE_NAME,
  MAX_COURSES,
  validateCourseRows,
  type CourseRowErrors,
} from './calc'

interface Row {
  id: number
  name: string
  sks: string
  grade: string
  manualWeight: string
}
type RowField = Exclude<keyof Row, 'id'>

const emptyRow = (id: number): Row => ({ id, name: '', sks: '', grade: '', manualWeight: '' })
const emptyRows = (): Row[] => Array.from({ length: DEFAULT_COURSES }, (_, i) => emptyRow(i + 1))
const FIELD_ORDER: (keyof CourseRowErrors)[] = ['name', 'sks', 'grade', 'manualWeight']
const GRADE_OPTIONS = [
  ...LETTER_WEIGHTS.map((l) => ({ value: l.letter, label: `${l.letter} (${formatGpa(l.weight)})` })),
  { value: MANUAL, label: 'Bobot manual' },
]

export function SemesterGpaCalculator() {
  const [rows, setRows] = useState<Row[]>(emptyRows)
  const [rowErrors, setRowErrors] = useState<CourseRowErrors[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)
  const nextId = useRef(DEFAULT_COURSES + 1)

  const validation = validateCourseRows(rows)
  const result = submitted && validation.ok ? calculateSemesterGpa(validation.courses) : null

  const apply = (next: Row[], changed?: { index: number; field: RowField }) => {
    setRows(next)
    if (submitted) {
      const v = validateCourseRows(next)
      setRowErrors(v.ok ? [] : v.rowErrors)
    } else if (changed) {
      const { index, field } = changed
      const key = field as keyof CourseRowErrors
      if (rowErrors[index]?.[key] || (field === 'grade' && rowErrors[index]?.manualWeight)) {
        setRowErrors(
          rowErrors.map((e, i) =>
            i === index ? { ...e, [key]: undefined, ...(field === 'grade' ? { manualWeight: undefined } : {}) } : e,
          ),
        )
      }
    } else {
      setRowErrors([])
    }
  }

  const updateRow = (id: number, field: RowField) => (value: string) => {
    const index = rows.findIndex((r) => r.id === id)
    apply(
      rows.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
      { index, field },
    )
  }
  const addRow = () => rows.length < MAX_COURSES && apply([...rows, emptyRow(nextId.current++)])
  const removeRow = (id: number) => rows.length > 1 && apply(rows.filter((r) => r.id !== id))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setRowErrors(validation.ok ? [] : validation.rowErrors)
    if (validation.ok) return setRevealSignal((n) => n + 1)
    const errs = validation.rowErrors
    const i = errs.findIndex((r) => FIELD_ORDER.some((f) => r[f]))
    if (i >= 0) {
      const field = FIELD_ORDER.find((f) => errs[i][f])
      document.getElementById(`ips-${field}-${rows[i].id}`)?.focus()
    }
  }

  const onReset = () => {
    setRows(emptyRows())
    nextId.current = DEFAULT_COURSES + 1
    setRowErrors([])
    setSubmitted(false)
  }

  let resultRows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (result) {
    const ips = formatGpa(result.ips)
    const points = formatFixed2(result.totalPoints)
    const sks = `${formatNumber(result.totalSks, 0)} SKS`
    resultRows = [
      { label: 'IPS (skala 4,00)', value: ips, primary: true },
      { label: 'Total SKS diambil', value: sks },
      { label: 'Total bobot mutu', value: points },
      { label: 'Jumlah mata kuliah', value: formatNumber(result.courseCount, 0) },
    ]
    explanation =
      `IPS = total bobot mutu ÷ total SKS = ${points} ÷ ${formatNumber(result.totalSks, 0)} = ${ips}. ` +
      'Bobot huruf memakai skala umum (A = 4,00 sampai E = 0,00). Jika kampusmu memakai bobot berbeda, pilih Bobot manual.'
    const lines = result.lines.map((l, i) => {
      const name = l.name || `Mata kuliah ${i + 1}`
      const grade = l.letter ? `${l.letter} (${formatGpa(l.weight)})` : `bobot ${formatGpa(l.weight)}`
      return `- ${name}: ${l.sks} SKS, ${grade}, mutu ${formatFixed2(l.points)}`
    })
    shareText = [
      'Hasil Kalkulator IPS',
      ...lines,
      `IPS: ${ips}`,
      `Total SKS: ${sks}`,
      `Total bobot mutu: ${points}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-ips')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form kalkulator IPS">
        <div className="space-y-3">
          {rows.map((row, i) => {
            const err = rowErrors[i] ?? {}
            return (
              <RowCard key={row.id} title={`Mata kuliah ${i + 1}`} onRemove={() => removeRow(row.id)} canRemove={rows.length > 1}>
                <div className="space-y-3">
                  <CompactInput
                    id={`ips-name-${row.id}`}
                    label="Nama mata kuliah (opsional)"
                    mode="text"
                    value={row.name}
                    onChange={updateRow(row.id, 'name')}
                    error={err.name}
                    placeholder="Contoh: Kalkulus"
                    maxLength={MAX_COURSE_NAME}
                  />
                  <div className="grid grid-cols-2 gap-3 [&>*]:min-w-0">
                    <CompactInput
                      id={`ips-sks-${row.id}`}
                      label="SKS"
                      mode="numeric"
                      unit="SKS"
                      value={row.sks}
                      onChange={updateRow(row.id, 'sks')}
                      error={err.sks}
                      placeholder="3"
                    />
                    <SelectField
                      id={`ips-grade-${row.id}`}
                      label="Nilai"
                      value={row.grade}
                      onChange={updateRow(row.id, 'grade')}
                      options={GRADE_OPTIONS}
                      placeholder="Pilih"
                      error={err.grade}
                    />
                  </div>
                  {row.grade === MANUAL && (
                    <CompactInput
                      id={`ips-manualWeight-${row.id}`}
                      label="Bobot manual (0,00–4,00)"
                      mode="decimal"
                      value={row.manualWeight}
                      onChange={updateRow(row.id, 'manualWeight')}
                      error={err.manualWeight}
                      placeholder="Contoh: 3,25"
                    />
                  )}
                </div>
              </RowCard>
            )
          })}
          <AddRowButton label="Tambah Mata Kuliah" onAdd={addRow} count={rows.length} max={MAX_COURSES} noun="mata kuliah" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            SKS bilangan bulat 1–12. Pilih nilai huruf, atau Bobot manual jika kampusmu memakai bobot lain.
          </p>
        </div>
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={resultRows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator IPS"
        revealSignal={revealSignal}
      />
    </div>
  )
}
