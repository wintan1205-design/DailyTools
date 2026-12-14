import { Timer } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { cn } from '@/lib/cn'
import { CompactInput } from '@/components/tool-page/form/CompactInput'
import { DateInput } from '@/components/tool-page/form/DateInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  countdownState,
  formatDuration,
  formatTarget,
  MAX_NAME_LENGTH,
  targetTimeMs,
  validateCountdownInput,
  type CountdownErrors,
  type CountdownInput,
  type CountdownTarget,
  type DurationParts,
} from './calc'

const EMPTY: CountdownInput = { name: '', date: '', time: '00:00' }
const FIELD_ORDER = ['name', 'date', 'time'] as const

/** Empat kotak angka besar. role="timer" tidak dibacakan setiap detik oleh pembaca layar. */
function TimerBoxes({ parts, passed }: { parts: DurationParts; passed: boolean }) {
  const boxes: [number, string][] = [
    [parts.days, 'Hari'],
    [parts.hours, 'Jam'],
    [parts.minutes, 'Menit'],
    [parts.seconds, 'Detik'],
  ]
  return (
    <div>
      <p className="text-sm text-slate-600 dark:text-slate-300">{passed ? 'Sudah berlalu sejak waktu acara' : 'Sisa waktu'}</p>
      <div role="timer" aria-live="off" aria-atomic="true" className="mt-1.5 grid grid-cols-4 gap-2">
        {boxes.map(([value, label]) => (
          <div
            key={label}
            className={cn(
              'min-w-0 rounded-xl border px-1 py-2.5 text-center',
              passed
                ? 'border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.03]'
                : 'border-primary/20 bg-primary/5 dark:border-primary/30 dark:bg-primary/10',
            )}
          >
            <span className="block truncate text-xl font-bold text-ink tabular-nums sm:text-3xl dark:text-white">
              {label === 'Hari' ? value.toLocaleString('id-ID') : String(value).padStart(2, '0')}
            </span>
            <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Countdown() {
  const [input, setInput] = useState<CountdownInput>(EMPTY)
  const [errors, setErrors] = useState<CountdownErrors>({})
  const [target, setTarget] = useState<CountdownTarget | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [revealSignal, setRevealSignal] = useState(0)

  // Timer hanya berjalan saat ada target. Dibersihkan saat target dihapus (Reset)
  // atau saat halaman ditinggalkan, jadi tidak ada interval yang tertinggal.
  useEffect(() => {
    if (!target) return
    setNow(Date.now())
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [target])

  const update = (field: keyof CountdownInput) => (value: string) => {
    setInput({ ...input, [field]: value })
    if (errors[field]) setErrors({ ...errors, [field]: undefined })
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const v = validateCountdownInput(input)
    if (!v.ok) {
      setErrors(v.errors)
      const first = FIELD_ORDER.find((f) => v.errors[f])
      if (first) document.getElementById(`countdown-${first}`)?.focus()
      return
    }
    setErrors({})
    setTarget(v.target)
    setRevealSignal((n) => n + 1)
  }

  const onReset = () => {
    setInput(EMPTY)
    setErrors({})
    setTarget(null)
  }

  let rows: ResultRow[] | null = null
  let media = null
  let explanation: string | undefined
  let shareText: string | undefined
  if (target) {
    const state = countdownState(targetTimeMs(target), now)
    const when = formatTarget(target)
    const status = state.status === 'upcoming' ? 'Belum tiba' : state.status === 'now' ? 'Waktunya tiba!' : 'Sudah lewat'
    rows = [
      { label: 'Acara', value: target.name, primary: true },
      { label: 'Waktu acara', value: when },
      { label: 'Status', value: status },
    ]
    media = <TimerBoxes parts={state.parts} passed={state.status !== 'upcoming'} />
    explanation =
      state.status === 'upcoming'
        ? 'Hitung mundur berjalan otomatis setiap detik selama halaman ini terbuka. Waktu mengikuti jam dan zona waktu perangkatmu.'
        : state.status === 'now'
          ? `Waktu ${target.name} sudah tiba sekarang.`
          : `Waktu ${target.name} sudah lewat. Kotak di atas menunjukkan berapa lama waktu yang sudah berlalu sejak acara dimulai.`
    // Teks salin dibulatkan ke menit agar tidak berubah setiap detik.
    const minuteParts = { ...state.parts, seconds: 0 }
    const remaining = formatDuration(minuteParts).replace(/ 0 detik$/, '').replace(/^0 detik$/, 'kurang dari 1 menit')
    shareText = [
      `Countdown: ${target.name}`,
      `Waktu acara: ${when}`,
      state.status === 'upcoming'
        ? `Sisa waktu: ${remaining} lagi`
        : state.status === 'now'
          ? 'Status: waktunya tiba!'
          : `Status: sudah lewat ${remaining}`,
      '',
      `Buat countdown di DailyToolsID: ${absoluteUrl('/countdown')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form countdown">
        <CompactInput
          id="countdown-name"
          label="Nama acara (opsional)"
          mode="text"
          value={input.name}
          onChange={update('name')}
          error={errors.name}
          maxLength={MAX_NAME_LENGTH}
          placeholder="Contoh: Ulang tahun Ibu"
          hint={`Jika dikosongkan, dipakai nama "Acara Target". Maksimal ${MAX_NAME_LENGTH} karakter.`}
        />
        <DateInput id="countdown-date" label="Tanggal acara" value={input.date} onChange={update('date')} error={errors.date} />
        <DateInput
          id="countdown-time"
          type="time"
          label="Jam acara"
          value={input.time}
          onChange={update('time')}
          error={errors.time}
          hint="Bawaan 00:00 (awal hari). Mengikuti zona waktu perangkatmu."
        />
        <FormActions submitLabel="Mulai" submitIcon={Timer} onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        media={media}
        explanation={explanation}
        shareText={shareText}
        shareTitle={target ? `Countdown: ${target.name}` : undefined}
        revealSignal={revealSignal}
        emptyText="Isi tanggal dan jam acara, lalu tekan Mulai. Hitung mundur akan berjalan di sini."
      />
    </div>
  )
}
