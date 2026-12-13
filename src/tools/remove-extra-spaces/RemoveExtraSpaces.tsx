import { Eraser } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { formatNumber } from '@/lib/format'
import { countCharacters, MAX_TEXT_CHARACTERS } from '@/lib/text'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { OptionGroup, type Option } from '@/components/tool-page/form/OptionGroup'
import { TextAreaField } from '@/components/tool-page/form/TextAreaField'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { cleanSpaces, validateSpaceInput, type SpaceMode } from './calc'

const n = (v: number) => formatNumber(v, 0)

const MODE_OPTIONS: Option<SpaceMode>[] = [
  { value: 'tidy', label: 'Rapikan Spasi & Baris', description: 'Spasi ganda jadi satu' },
  { value: 'remove-all', label: 'Hapus Semua Spasi', description: 'Teks jadi rapat' },
]

const MODE_NOTE: Record<SpaceMode, string> = {
  tidy: 'Spasi dan tab di awal/akhir baris dihapus, spasi berlebih di tengah kalimat menjadi satu spasi, dan baris kosong bertumpuk disisakan paling banyak satu di antara paragraf.',
  'remove-all': 'Semua spasi, tab, dan Enter dihapus sehingga teks menjadi rapat tanpa jeda.',
}

export function RemoveExtraSpaces() {
  const [text, setText] = useState('')
  const [mode, setMode] = useState<SpaceMode>('tidy')
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateSpaceInput(text)
  // Setelah tombol Rapikan ditekan sekali, hasil ikut diperbarui saat teks atau mode diubah.
  const result = submitted && validation.ok ? cleanSpaces(validation.text, mode) : null
  const error = !validation.ok && (submitted || text.length > MAX_TEXT_CHARACTERS) ? validation.error : undefined

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (validation.ok) setRevealSignal((v) => v + 1)
    else document.getElementById('spaces-text')?.focus()
  }

  const onReset = () => {
    setText('')
    setMode('tidy')
    setSubmitted(false)
  }

  const rows: ResultRow[] | null =
    result === null
      ? null
      : [
          { label: 'Karakter awal', value: n(result.originalCharacters) },
          { label: 'Karakter akhir', value: n(result.finalCharacters) },
          { label: 'Karakter dihapus', value: n(result.removedCharacters) },
        ]

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form hapus spasi berlebih">
        <TextAreaField
          id="spaces-text"
          label="Teks"
          value={text}
          onChange={setText}
          error={error}
          rows={8}
          placeholder="Tempel teks yang spasinya berantakan, misalnya hasil salin dari PDF."
          hint={`${n(countCharacters(text))} / ${n(MAX_TEXT_CHARACTERS)} karakter.`}
        />
        <OptionGroup name="spaces-mode" legend="Mode pembersihan" value={mode} options={MODE_OPTIONS} onChange={setMode} />
        <FormActions submitLabel="Rapikan" submitIcon={Eraser} onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        output={result === null ? undefined : { label: 'Teks hasil', text: result.text }}
        explanation={
          result === null
            ? undefined
            : result.removedCharacters === 0
              ? 'Teks sudah rapi, tidak ada spasi berlebih yang perlu dihapus.'
              : `${MODE_NOTE[mode]} Karakter dihapus = ${n(result.originalCharacters)} − ${n(result.finalCharacters)} = ${n(result.removedCharacters)}. Tombol Salin hasil menyalin seluruh teks hasil.`
        }
        emptyText="Isi teks dan pilih mode, lalu tekan Rapikan. Hasilnya akan muncul di sini."
        shareText={result?.text || undefined}
        shareTitle="Teks hasil Remove Extra Spaces"
        revealSignal={revealSignal}
      />
    </div>
  )
}
