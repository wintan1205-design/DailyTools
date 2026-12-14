import { ArrowRightLeft, Search } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { cn } from '@/lib/cn'
import { formatLongDateId, toIsoDate, todayLocal } from '@/lib/dates'
import { DateInput } from '@/components/tool-page/form/DateInput'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { SelectField } from '@/components/tool-page/form/SelectField'
import { inputClass } from '@/components/tool-page/form/inputStyles'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  convertTime,
  deviceTimeZone,
  filterZones,
  formatOffsetLabel,
  validateConverterInput,
  zoneTime,
  ZONES,
  type ConverterErrors,
  type ConverterInput,
  type Zone,
} from './calc'

const ZONE_OPTIONS = ZONES.map((z) => ({ value: z.id, label: `${z.city} (${z.region.split(' · ')[0]})` }))
const DEFAULT_INPUT: ConverterInput = { from: 'jakarta', to: 'makkah', date: '', time: '' }
const FIELD_ORDER = ['from', 'to', 'date', 'time'] as const

function ClockCard({ zone, now, localTz }: { zone: Zone; now: number | null; localTz: string | null }) {
  const t = now !== null && localTz ? zoneTime(zone, now, localTz) : null
  const isReference = zone.tz === 'Asia/Jakarta'
  return (
    <li
      className={cn(
        'min-w-0 rounded-2xl border bg-surface p-4 dark:bg-night-raised',
        isReference ? 'border-primary/40 dark:border-primary/50' : 'border-slate-200/90 dark:border-white/[0.07]',
      )}
    >
      {/* Ringkas: kota di kiri, jam di kanan, agar 12 kartu tidak terlalu panjang di HP. */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold break-words text-ink dark:text-white">{zone.city}</h3>
          <p className="text-sm leading-snug break-words text-slate-500 dark:text-slate-400">{zone.region}</p>
        </div>
        {/* role="timer": pembaca layar tidak membacakan perubahan setiap detik. */}
        <p role="timer" aria-live="off" className="shrink-0 text-2xl font-bold tracking-tight text-ink tabular-nums dark:text-white">
          {t ? t.clock : '--:--:--'}
        </p>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
        <span className="text-slate-600 dark:text-slate-300">{t ? t.dateText : 'Memuat waktu…'}</span>
        <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
          {t ? t.relativeDay : '…'}
        </span>
      </div>
      <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{t ? `${t.offsetLabel} · ${t.utcLabel}` : '\u00a0'}</p>
    </li>
  )
}

export function WorldClock() {
  // Jam baru dihitung setelah halaman tampil di browser (bukan saat prerender) dan
  // diperbarui tiap detik. Interval dibersihkan saat halaman ditinggalkan.
  const [now, setNow] = useState<number | null>(null)
  const [localTz, setLocalTz] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  const [input, setInput] = useState<ConverterInput>(DEFAULT_INPUT)
  const [errors, setErrors] = useState<ConverterErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  useEffect(() => {
    setLocalTz(deviceTimeZone())
    setNow(Date.now())
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const d = new Date()
    setInput((prev) => ({
      ...prev,
      date: prev.date || toIsoDate(todayLocal(d)),
      time: prev.time || `${String(d.getHours()).padStart(2, '0')}:00`,
    }))
  }, [])

  const visible = filterZones(ZONES, query)

  const validation = validateConverterInput(input)
  const result = submitted && validation.ok ? convertTime(validation.date, validation.hour, validation.minute, validation.from, validation.to) : null

  const update = (field: keyof ConverterInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateConverterInput(next)
      setErrors(v.ok ? {} : v.errors)
    } else if (errors[field]) setErrors({ ...errors, [field]: undefined })
  }

  const swap = () => {
    const next = { ...input, from: input.to, to: input.from }
    setInput(next)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setErrors(validation.ok ? {} : validation.errors)
    if (validation.ok) setRevealSignal((n) => n + 1)
    else {
      const first = FIELD_ORDER.find((f) => validation.errors[f])
      if (first) document.getElementById(`jam-${first}`)?.focus()
    }
  }

  const onReset = () => {
    const d = new Date()
    setInput({ ...DEFAULT_INPUT, date: toIsoDate(todayLocal(d)), time: `${String(d.getHours()).padStart(2, '0')}:00` })
    setErrors({})
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let explanation: string | undefined
  let shareText: string | undefined
  if (result) {
    const fromText = `${result.fromClock} ${result.from.city}`
    const toText = `${result.toClock} ${result.to.city}`
    const shiftText = result.dayShift === 0 ? 'hari yang sama' : result.dayShift > 0 ? 'hari berikutnya' : 'hari sebelumnya'
    const diff = formatOffsetLabel(result.offsetMinutes, result.from.city).replace(/^Sama dengan .*/, `Sama dengan ${result.from.city}`)
    rows = [
      { label: `Jam di ${result.to.city}`, value: result.toClock, primary: true },
      { label: `Tanggal di ${result.to.city}`, value: formatLongDateId(result.toDate) },
      { label: `Jam asal di ${result.from.city}`, value: `${result.fromClock}, ${formatLongDateId(result.fromDate)}` },
      { label: 'Selisih waktu', value: diff },
    ]
    explanation =
      `Saat pukul ${fromText} (${formatLongDateId(result.fromDate)}), di ${result.to.city} pukul ${result.toClock} pada ${shiftText}. ` +
      'Selisih dihitung untuk tanggal yang kamu pilih, jadi perubahan jam musim panas (DST) di Eropa, Amerika, dan Australia sudah diperhitungkan.'
    shareText = [
      'Konversi Jam Dunia',
      `${fromText}, ${formatLongDateId(result.fromDate)}`,
      `= ${toText}, ${formatLongDateId(result.toDate)}`,
      `Selisih: ${diff}`,
      '',
      `Cek di DailyToolsID: ${absoluteUrl('/world-clock')}`,
    ].join('\n')
  }

  return (
    <div className="space-y-8">
      <section aria-labelledby="jam-sekarang-title">
        <h2 id="jam-sekarang-title" className="text-lg font-semibold text-ink dark:text-white">
          Waktu sekarang
        </h2>
        <div className="relative mt-3">
          <label htmlFor="jam-cari" className="sr-only">
            Cari kota atau zona waktu
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-[18px] -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            id="jam-cari"
            type="search"
            autoComplete="off"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari kota atau negara"
            className={inputClass(false, 'pr-4 pl-10')}
          />
        </div>
        {visible.length > 0 ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
            {visible.map((z) => (
              <ClockCard key={z.id} zone={z} now={now} localTz={localTz} />
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
            Kota "{query.trim()}" belum tersedia. Coba cari Jakarta, Tokyo, London, atau New York.
          </p>
        )}
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Label Hari ini / Kemarin / Besok dibandingkan dengan tanggal di perangkatmu. Waktu dihitung langsung di browser tanpa internet tambahan.
        </p>
      </section>

      <section aria-labelledby="konverter-jam-title">
        <h2 id="konverter-jam-title" className="text-lg font-semibold text-ink dark:text-white">
          Konverter jam cepat
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Pilih jam di zona asal untuk melihat jam yang sama di zona tujuan.</p>
        <div className="mt-4 grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
          <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form konverter jam">
            <SelectField id="jam-from" label="Zona asal" value={input.from} onChange={update('from')} options={ZONE_OPTIONS} error={errors.from} />
            <button
              type="button"
              onClick={swap}
              className="-my-2 inline-flex h-10 items-center gap-1.5 rounded-xl px-2 text-sm font-medium text-primary hover:bg-primary/5 dark:text-blue-300"
            >
              <ArrowRightLeft className="size-4 rotate-90" aria-hidden />
              Tukar zona
            </button>
            <SelectField id="jam-to" label="Zona tujuan" value={input.to} onChange={update('to')} options={ZONE_OPTIONS} error={errors.to} />
            <div className="grid grid-cols-2 gap-3 [&>*]:min-w-0">
              <DateInput id="jam-date" label="Tanggal" value={input.date} onChange={update('date')} error={errors.date} />
              <DateInput id="jam-time" type="time" label="Jam di zona asal" value={input.time} onChange={update('time')} error={errors.time} />
            </div>
            <FormActions submitLabel="Konversi" submitIcon={ArrowRightLeft} onReset={onReset} />
          </form>
          <ResultPanel
            rows={rows}
            explanation={explanation}
            shareText={shareText}
            shareTitle="Konversi Jam Dunia"
            revealSignal={revealSignal}
            emptyText="Pilih zona asal, zona tujuan, tanggal, dan jam, lalu tekan Konversi."
          />
        </div>
      </section>
    </div>
  )
}
