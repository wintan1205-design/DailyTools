import { ListX } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { formatNumber } from '@/lib/format'
import { countCharacters, MAX_TEXT_CHARACTERS } from '@/lib/text'
import { CheckboxField } from '@/components/tool-page/form/CheckboxField'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { TextAreaField } from '@/components/tool-page/form/TextAreaField'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { DEFAULT_DEDUPE_OPTIONS, removeDuplicateLines, validateDedupeInput, type DedupeOptions } from './calc'

const n = (v: number) => formatNumber(v, 0)

export function RemoveDuplicateLines() {
  const [text, setText] = useState('')
  const [options, setOptions] = useState<DedupeOptions>(DEFAULT_DEDUPE_OPTIONS)
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateDedupeInput(text)
  // Setelah tombol ditekan sekali, hasil ikut diperbarui saat teks atau opsi diubah.
  const result = submitted && validation.ok ? removeDuplicateLines(validation.text, options) : null
  const error = !validation.ok && (submitted || text.length > MAX_TEXT_CHARACTERS) ? validation.error : undefined

  const setOption = (key: keyof DedupeOptions) => (checked: boolean) => setOptions((o) => ({ ...o, [key]: checked }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (validation.ok) setRevealSignal((v) => v + 1)
    else document.getElementById('dedupe-text')?.focus()
  }

  const onReset = () => {
    setText('')
    setOptions(DEFAULT_DEDUPE_OPTIONS)
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let explanation: string | undefined
  if (result) {
    rows = [
      { label: 'Jumlah baris awal', value: n(result.originalLines) },
      { label: 'Jumlah baris akhir (unik)', value: n(result.finalLines) },
      { label: 'Baris duplikat dihapus', value: n(result.duplicatesRemoved) },
      ...(options.removeEmpty ? [{ label: 'Baris kosong dihapus', value: n(result.emptyRemoved) }] : []),
    ]
    explanation =
      result.duplicatesRemoved === 0
        ? `Tidak ada baris duplikat. Semua baris sudah unik.${result.emptyRemoved > 0 ? ` ${n(result.emptyRemoved)} baris kosong dihapus.` : ''}`
        : `Dari setiap baris yang sama, hanya kemunculan pertama yang dipertahankan dan urutannya tidak berubah.${
            options.ignoreCase ? ' Huruf besar/kecil diabaikan, jadi "Apel" dan "apel" dianggap sama.' : ' Huruf besar/kecil dibedakan, jadi "Apel" dan "apel" dianggap berbeda.'
          } Tombol Salin hasil menyalin seluruh teks hasil.`
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form hapus baris duplikat">
        <TextAreaField
          id="dedupe-text"
          label="Daftar atau teks (satu data per baris)"
          value={text}
          onChange={setText}
          error={error}
          rows={8}
          placeholder={'Contoh:\nApel\nJeruk\nApel\nMangga'}
          hint={`${n(countCharacters(text))} / ${n(MAX_TEXT_CHARACTERS)} karakter.`}
        />
        <fieldset className="space-y-2">
          <legend className="mb-1.5 block text-sm font-semibold text-ink dark:text-slate-100">Opsi pembersihan</legend>
          <CheckboxField
            id="dedupe-ignore-case"
            label="Abaikan huruf besar/kecil"
            description='"Apel" dan "apel" dianggap sama.'
            checked={options.ignoreCase}
            onChange={setOption('ignoreCase')}
          />
          <CheckboxField
            id="dedupe-trim"
            label="Pangkas spasi di awal & akhir baris"
            description='" Apel " dianggap sama dengan "Apel".'
            checked={options.trimLines}
            onChange={setOption('trimLines')}
          />
          <CheckboxField
            id="dedupe-remove-empty"
            label="Hapus baris kosong"
            description="Baris kosong atau hanya berisi spasi ikut dibuang."
            checked={options.removeEmpty}
            onChange={setOption('removeEmpty')}
          />
        </fieldset>
        <FormActions submitLabel="Bersihkan" submitIcon={ListX} onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        output={result === null ? undefined : { label: 'Teks hasil', text: result.text, emptyText: 'Semua baris kosong sehingga tidak ada teks yang tersisa.' }}
        explanation={explanation}
        emptyText="Tempel daftar, pilih opsi jika perlu, lalu tekan Bersihkan. Hasilnya akan muncul di sini."
        shareText={result?.text || undefined}
        shareTitle="Teks hasil Remove Duplicate Lines"
        revealSignal={revealSignal}
      />
    </div>
  )
}
