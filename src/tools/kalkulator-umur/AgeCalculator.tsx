import { useEffect, useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { dayName, formatLongDateId, formatYmd, toIsoDate, todayLocal } from '@/lib/dates'
import { formatNumber } from '@/lib/format'
import { DateInput } from '@/components/tool-page/form/DateInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateAge, validateAgeInput, type AgeErrors, type AgeInput } from './calc'

const FIELD_ORDER = ['birth', 'target'] as const

export function AgeCalculator() {
  // Tanggal acuan diisi "hari ini" setelah halaman tampil di browser (bukan saat prerender),
  // agar tanggalnya mengikuti jam perangkat pengguna.
  const [input, setInput] = useState<AgeInput>({ birth: '', target: '' })
  const [errors, setErrors] = useState<AgeErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  useEffect(() => {
    setInput((prev) => (prev.target ? prev : { ...prev, target: toIsoDate(todayLocal()) }))
  }, [])

  const validation = validateAgeInput(input)
  const result = submitted && validation.ok ? calculateAge(validation.birth, validation.target) : null

  const update = (field: keyof AgeInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateAgeInput(next)
      setErrors(v.ok ? {} : v.errors)
    } else if (errors[field]) {
      setErrors({ ...errors, [field]: undefined })
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setErrors(validation.ok ? {} : validation.errors)
    if (validation.ok) setRevealSignal((n) => n + 1)
    else {
      const first = FIELD_ORDER.find((f) => validation.errors[f])
      if (first) document.getElementById(`umur-${first}`)?.focus()
    }
  }

  const onReset = () => {
    setInput({ birth: '', target: toIsoDate(todayLocal()) })
    setErrors({})
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let explanation: string | undefined
  let shareText: string | undefined
  if (result) {
    const { age } = result
    const ageText = formatYmd(age)
    const born = dayName(result.birth)
    const next =
      result.daysToNextBirthday === 0
        ? `Hari ini (ulang tahun ke-${result.nextAge})`
        : `${formatNumber(result.daysToNextBirthday, 0)} hari lagi`
    rows = [
      { label: 'Usia lengkap', value: ageText, primary: true },
      { label: 'Hari kelahiran', value: born },
      { label: 'Total bulan', value: `${formatNumber(age.totalMonths, 0)} bulan` },
      {
        label: 'Total minggu',
        value: `${formatNumber(result.totalWeeks, 0)} minggu${result.weekRemainderDays ? ` ${result.weekRemainderDays} hari` : ''}`,
      },
      { label: 'Total hari', value: `${formatNumber(age.totalDays, 0)} hari` },
      { label: 'Perkiraan total jam', value: `± ${formatNumber(result.totalHours, 0)} jam` },
      { label: 'Ulang tahun berikutnya', value: next },
      { label: `Ulang tahun ke-${result.nextAge} jatuh pada`, value: formatLongDateId(result.nextBirthday) },
    ]
    explanation =
      `Dari ${formatLongDateId(result.birth)} sampai ${formatLongDateId(result.target)}, usiamu ${ageText}. ` +
      (result.daysToNextBirthday === 0
        ? `Selamat ulang tahun ke-${result.nextAge}!`
        : `Ulang tahun ke-${result.nextAge} tinggal ${formatNumber(result.daysToNextBirthday, 0)} hari lagi, jatuh pada hari ${dayName(result.nextBirthday)}.`) +
      (result.leapDayShifted
        ? ' Karena lahir 29 Februari dan tahun itu bukan tahun kabisat, ulang tahunnya dihitung pada 28 Februari.'
        : '') +
      ' Total jam adalah perkiraan (total hari × 24), tanpa memperhitungkan jam lahir.'
    shareText = [
      'Hasil Kalkulator Umur',
      `Tanggal lahir: ${formatLongDateId(result.birth)}`,
      `Dihitung sampai: ${formatLongDateId(result.target)}`,
      `Usia: ${ageText}`,
      `Total hari: ${formatNumber(age.totalDays, 0)} hari`,
      `Ulang tahun ke-${result.nextAge}: ${formatLongDateId(result.nextBirthday)} (${next.toLowerCase()})`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-umur')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator umur">
        <DateInput
          id="umur-birth"
          label="Tanggal lahir"
          value={input.birth}
          onChange={update('birth')}
          error={errors.birth}
          hint="Ketuk untuk memilih tanggal dari kalender."
        />
        <DateInput
          id="umur-target"
          label="Hitung sampai tanggal"
          value={input.target}
          onChange={update('target')}
          error={errors.target}
          hint="Otomatis hari ini. Ubah jika ingin tahu umur pada tanggal lain."
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Umur"
        revealSignal={revealSignal}
      />
    </div>
  )
}
