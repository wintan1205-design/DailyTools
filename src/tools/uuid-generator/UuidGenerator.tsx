import { Fingerprint } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { formatNumber } from '@/lib/format'
import { CheckboxField } from '@/components/tool-page/form/CheckboxField'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { IntegerInput } from '@/components/tool-page/form/IntegerInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { DEFAULT_FORMAT, formatUuid, generateUuids, MAX_COUNT, MIN_COUNT, validateCount, type UuidFormat } from './calc'

export function UuidGenerator() {
  const [countText, setCountText] = useState('1')
  const [format, setFormat] = useState<UuidFormat>(DEFAULT_FORMAT)
  // UUID disimpan dalam bentuk asli; opsi format hanya mengubah tampilannya (UUID tidak dibuat ulang).
  const [uuids, setUuids] = useState<string[] | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const check = validateCount(countText)
  const error = !check.ok && (submitted || countText.trim() !== '') ? check.error : undefined

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (check.ok) {
      setUuids(generateUuids(check.count))
      setRevealSignal((v) => v + 1)
    } else {
      document.getElementById('uuid-count')?.focus()
    }
  }

  const onReset = () => {
    setCountText('1')
    setFormat(DEFAULT_FORMAT)
    setUuids(null)
    setSubmitted(false)
  }

  const setOption = (key: keyof UuidFormat) => (checked: boolean) => setFormat((f) => ({ ...f, [key]: checked }))

  const text = uuids ? uuids.map((u) => formatUuid(u, format)).join('\n') : null
  const rows: ResultRow[] | null = uuids
    ? [
        { label: 'Jumlah UUID', value: formatNumber(uuids.length, 0) },
        { label: 'Versi', value: '4 (acak)' },
        { label: 'Panjang per UUID', value: `${format.hyphens ? 36 : 32} karakter` },
      ]
    : null

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form UUID generator">
        <IntegerInput
          id="uuid-count"
          label="Jumlah UUID"
          value={countText}
          onChange={setCountText}
          unit="UUID"
          error={error}
          hint={`Antara ${MIN_COUNT} dan ${MAX_COUNT} sekali buat.`}
          placeholder="1"
        />
        <fieldset className="space-y-2">
          <legend className="mb-1.5 block text-sm font-semibold text-ink dark:text-slate-100">Format</legend>
          <CheckboxField
            id="uuid-uppercase"
            label="Huruf kapital (UPPERCASE)"
            description="Contoh: 3F2B8C1E-… Bawaannya huruf kecil."
            checked={format.uppercase}
            onChange={setOption('uppercase')}
          />
          <CheckboxField
            id="uuid-hyphens"
            label="Sertakan tanda hubung (-)"
            description="Matikan untuk format 32 karakter tanpa tanda hubung."
            checked={format.hyphens}
            onChange={setOption('hyphens')}
          />
        </fieldset>
        <FormActions submitLabel="Buat UUID" submitIcon={Fingerprint} onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        output={text === null ? undefined : { label: uuids && uuids.length > 1 ? 'UUID (satu per baris)' : 'UUID', text, code: true }}
        explanation={
          uuids
            ? 'UUID versi 4 dibuat acak di browser dengan crypto.randomUUID (pengacak kriptografis). Mengubah opsi format hanya mengubah tampilan, UUID-nya tetap sama. Tekan Buat UUID lagi untuk UUID baru.'
            : undefined
        }
        emptyText="Isi jumlah UUID, lalu tekan Buat UUID. Hasilnya akan muncul di sini."
        shareText={text ?? undefined}
        shareTitle="UUID dari DailyToolsID"
        revealSignal={revealSignal}
      />
    </div>
  )
}
