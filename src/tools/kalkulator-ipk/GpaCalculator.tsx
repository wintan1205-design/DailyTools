import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber } from '@/lib/format'
import { formatFixed2, formatGpa, GPA_PREDICATES } from '@/lib/grades'
import { CompactInput } from '@/components/tool-page/form/CompactInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { OptionGroup } from '@/components/tool-page/form/OptionGroup'
import { AddRowButton, RowCard } from '@/components/tool-page/form/RowList'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculateCombinedGpa,
  calculateGpaFromSemesters,
  DEFAULT_SEMESTERS,
  MAX_SEMESTERS,
  MODE_LABEL,
  validateCombinedInput,
  validateSemesterRows,
  type CombinedErrors,
  type CombinedInput,
  type GpaMode,
  type SemesterRowErrors,
} from './calc'

interface Row {
  id: number
  sks: string
  ips: string
}

const emptyRows = (): Row[] => Array.from({ length: DEFAULT_SEMESTERS }, (_, i) => ({ id: i + 1, sks: '', ips: '' }))
const EMPTY_COMBINED: CombinedInput = { prevGpa: '', prevSks: '', newIps: '', newSks: '' }
const COMBINED_ORDER = ['prevGpa', 'prevSks', 'newIps', 'newSks'] as const
const MODE_OPTIONS = [
  { value: 'semester' as const, label: 'Daftar Semester', description: 'IPS + SKS tiap semester' },
  { value: 'gabung' as const, label: 'Gabung IPK Lama', description: 'IPK lama + semester baru' },
]

export function GpaCalculator() {
  const [mode, setMode] = useState<GpaMode>('semester')
  const [rows, setRows] = useState<Row[]>(emptyRows)
  const [combined, setCombined] = useState<CombinedInput>(EMPTY_COMBINED)
  const [rowErrors, setRowErrors] = useState<SemesterRowErrors[]>([])
  const [combinedErrors, setCombinedErrors] = useState<CombinedErrors>({})
  // Setelah Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)
  const nextId = useRef(DEFAULT_SEMESTERS + 1)

  const semesterCheck = validateSemesterRows(rows)
  const combinedCheck = validateCombinedInput(combined)
  const result = !submitted
    ? null
    : mode === 'semester'
      ? semesterCheck.ok
        ? calculateGpaFromSemesters(semesterCheck.semesters)
        : null
      : combinedCheck.ok
        ? calculateCombinedGpa(combinedCheck.prevGpa, combinedCheck.prevSks, combinedCheck.newIps, combinedCheck.newSks)
        : null

  const refreshErrors = (nextRows: Row[], nextCombined: CombinedInput) => {
    const s = validateSemesterRows(nextRows)
    const c = validateCombinedInput(nextCombined)
    setRowErrors(s.ok ? [] : s.rowErrors)
    setCombinedErrors(c.ok ? {} : c.errors)
  }

  const setRowsAndCheck = (next: Row[]) => {
    setRows(next)
    if (submitted) refreshErrors(next, combined)
    else setRowErrors([])
  }

  const updateRow = (id: number, field: 'sks' | 'ips') => (value: string) => {
    const index = rows.findIndex((r) => r.id === id)
    const next = rows.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    setRows(next)
    if (submitted) refreshErrors(next, combined)
    else if (rowErrors[index]?.[field]) {
      setRowErrors(rowErrors.map((e, i) => (i === index ? { ...e, [field]: undefined } : e)))
    }
  }

  const addRow = () => {
    if (rows.length >= MAX_SEMESTERS) return
    setRowsAndCheck([...rows, { id: nextId.current++, sks: '', ips: '' }])
  }
  const removeRow = (id: number) => {
    if (rows.length <= 1) return
    setRowsAndCheck(rows.filter((r) => r.id !== id))
  }

  const updateCombined = (field: keyof CombinedInput) => (value: string) => {
    const next = { ...combined, [field]: value }
    setCombined(next)
    if (submitted) refreshErrors(rows, next)
    else if (combinedErrors[field]) setCombinedErrors({ ...combinedErrors, [field]: undefined })
  }

  const changeMode = (next: GpaMode) => {
    setMode(next)
    if (submitted) refreshErrors(rows, combined)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    refreshErrors(rows, combined)
    if (mode === 'semester') {
      if (semesterCheck.ok) return setRevealSignal((n) => n + 1)
      const errs = semesterCheck.rowErrors
      const i = errs.findIndex((r) => r.sks || r.ips)
      if (i >= 0) document.getElementById(`ipk-${errs[i].sks ? 'sks' : 'ips'}-${rows[i].id}`)?.focus()
    } else {
      if (combinedCheck.ok) return setRevealSignal((n) => n + 1)
      const first = COMBINED_ORDER.find((f) => combinedCheck.errors[f])
      if (first) document.getElementById(`ipk-${first}`)?.focus()
    }
  }

  const onReset = () => {
    setRows(emptyRows())
    nextId.current = DEFAULT_SEMESTERS + 1
    setCombined(EMPTY_COMBINED)
    setRowErrors([])
    setCombinedErrors({})
    setSubmitted(false)
  }

  let resultRows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (result) {
    const gpa = formatGpa(result.gpa)
    const points = formatFixed2(result.totalPoints)
    const sks = `${formatNumber(result.totalSks, 0)} SKS`
    resultRows = [
      { label: 'IPK akhir (skala 4,00)', value: gpa, primary: true },
      { label: 'Total SKS kumulatif', value: sks },
      { label: 'Total bobot mutu', value: points },
      { label: 'Predikat umum (referensi)', value: result.predicate },
    ]
    explanation =
      `IPK = total bobot mutu ÷ total SKS = ${points} ÷ ${formatNumber(result.totalSks, 0)} = ${gpa}. ` +
      `Predikat "${result.predicate}" hanya referensi umum. Syarat predikat kelulusan (termasuk cum laude dan batas masa studi) bisa berbeda di tiap kampus, jadi cek buku pedoman akademik kampusmu.`
    shareText = [
      'Hasil Kalkulator IPK',
      `Metode: ${MODE_LABEL[result.mode]}`,
      `IPK akhir: ${gpa}`,
      `Total SKS: ${sks}`,
      `Total bobot mutu: ${points}`,
      `Predikat umum: ${result.predicate}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-ipk')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form kalkulator IPK">
        <OptionGroup name="ipk-mode" legend="Cara menghitung" value={mode} options={MODE_OPTIONS} onChange={changeMode} />

        {mode === 'semester' ? (
          <div className="space-y-3">
            {rows.map((row, i) => (
              <RowCard key={row.id} title={`Semester ${i + 1}`} onRemove={() => removeRow(row.id)} canRemove={rows.length > 1}>
                <div className="grid grid-cols-2 gap-3 [&>*]:min-w-0">
                  <CompactInput
                    id={`ipk-sks-${row.id}`}
                    label="SKS"
                    mode="numeric"
                    unit="SKS"
                    value={row.sks}
                    onChange={updateRow(row.id, 'sks')}
                    error={rowErrors[i]?.sks}
                    placeholder="20"
                  />
                  <CompactInput
                    id={`ipk-ips-${row.id}`}
                    label="IPS"
                    mode="decimal"
                    value={row.ips}
                    onChange={updateRow(row.id, 'ips')}
                    error={rowErrors[i]?.ips}
                    placeholder="3,50"
                  />
                </div>
              </RowCard>
            ))}
            <AddRowButton label="Tambah Semester" onAdd={addRow} count={rows.length} max={MAX_SEMESTERS} noun="semester" />
            <p className="text-sm text-slate-500 dark:text-slate-400">
              SKS bilangan bulat 1–40. IPS 0,00–4,00, boleh pakai koma, contoh: 3,75.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <RowCardStatic title="Sampai semester lalu">
              <CompactInput
                id="ipk-prevGpa"
                label="IPK sebelumnya"
                mode="decimal"
                value={combined.prevGpa}
                onChange={updateCombined('prevGpa')}
                error={combinedErrors.prevGpa}
                placeholder="3,40"
              />
              <CompactInput
                id="ipk-prevSks"
                label="Total SKS"
                mode="numeric"
                unit="SKS"
                value={combined.prevSks}
                onChange={updateCombined('prevSks')}
                error={combinedErrors.prevSks}
                placeholder="84"
              />
            </RowCardStatic>
            <RowCardStatic title="Semester baru">
              <CompactInput
                id="ipk-newIps"
                label="IPS baru"
                mode="decimal"
                value={combined.newIps}
                onChange={updateCombined('newIps')}
                error={combinedErrors.newIps}
                placeholder="3,80"
              />
              <CompactInput
                id="ipk-newSks"
                label="SKS baru"
                mode="numeric"
                unit="SKS"
                value={combined.newSks}
                onChange={updateCombined('newSks')}
                error={combinedErrors.newSks}
                placeholder="21"
              />
            </RowCardStatic>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              IPK dan IPS 0,00–4,00. Total SKS sebelumnya 1–300, SKS semester baru 1–40.
            </p>
          </div>
        )}

        <FormActions onReset={onReset} />
      </form>

      {/* Hasil + tabel referensi. ResultPanel dibuat setinggi isinya (bukan h-full) agar tabel tidak keluar dari kartu. */}
      <div className="space-y-4 [&>section:first-child]:h-auto">
        <ResultPanel
          rows={resultRows}
          explanation={explanation}
          shareText={shareText}
          shareTitle="Hasil Kalkulator IPK"
          revealSignal={revealSignal}
        />
        <PredicateTable active={result?.predicate} />
      </div>
    </div>
  )
}

function RowCardStatic({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 rounded-xl border border-slate-200/90 bg-surface p-3 sm:p-4 dark:border-white/[0.07] dark:bg-night-raised/60">
      <legend className="float-left mb-2.5 w-full text-[15px] font-bold text-ink dark:text-white">{title}</legend>
      <div className="clear-both grid grid-cols-2 gap-3 [&>*]:min-w-0">{children}</div>
    </fieldset>
  )
}

/** Tabel referensi predikat kelulusan umum. */
function PredicateTable({ active }: { active?: string }) {
  return (
    <section
      aria-labelledby="predikat-ipk"
      className="rounded-2xl border border-slate-200/90 p-4 sm:p-5 dark:border-white/[0.07]"
    >
      <h2 id="predikat-ipk" className="text-sm font-semibold text-ink dark:text-white">
        Referensi predikat kelulusan umum
      </h2>
      <table className="mt-3 w-full text-sm">
        <thead className="sr-only">
          <tr>
            <th>Rentang IPK</th>
            <th>Predikat</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200/80 dark:divide-white/[0.07]">
          {GPA_PREDICATES.map((p) => {
            const on = p.label === active
            return (
              <tr key={p.label} className={on ? 'font-semibold text-navy dark:text-white' : 'text-slate-600 dark:text-slate-300'}>
                <td className="py-2 pr-3 whitespace-nowrap tabular-nums">{p.range}</td>
                <td className="py-2 text-right">
                  {p.label}
                  {on && <span className="sr-only"> (hasilmu)</span>}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Hanya referensi umum. Syarat predikat, termasuk cum laude dan batas masa studi, bisa berbeda di tiap perguruan tinggi.
      </p>
    </section>
  )
}
