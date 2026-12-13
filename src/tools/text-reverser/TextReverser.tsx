import { ArrowLeftRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { formatNumber } from '@/lib/format'
import { countCharacters, countLines, countWords, MAX_TEXT_CHARACTERS } from '@/lib/text'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { OptionGroup, type Option } from '@/components/tool-page/form/OptionGroup'
import { TextAreaField } from '@/components/tool-page/form/TextAreaField'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { reverseText, validateReverseInput, type ReverseMode } from './calc'

const n = (v: number) => formatNumber(v, 0)

const MODE_OPTIONS: Option<ReverseMode>[] = [
  { value: 'characters', label: 'Balik Karakter' },
  { value: 'words', label: 'Balik Urutan Kata' },
  { value: 'lines', label: 'Balik Urutan Baris' },
]

const MODE_NOTE: Record<ReverseMode, string> = {
  characters: 'Seluruh karakter dibalik dari belakang ke depan. Emoji tetap utuh, tidak terbelah.',
  words: 'Urutan kata dibalik, sedangkan huruf di dalam setiap kata tetap. Spasi dan Enter tetap di posisinya.',
  lines: 'Baris terakhir menjadi baris pertama. Isi setiap baris tidak berubah.',
}

export function TextReverser() {
  const [text, setText] = useState('')
  const [mode, setMode] = useState<ReverseMode>('characters')
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateReverseInput(text)
  // Setelah tombol Balik ditekan sekali, hasil ikut diperbarui saat teks atau mode diubah.
  const output = submitted && validation.ok ? reverseText(validation.text, mode) : null
  const error = !validation.ok && (submitted || text.length > MAX_TEXT_CHARACTERS) ? validation.error : undefined

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (validation.ok) setRevealSignal((v) => v + 1)
    else document.getElementById('reverse-text')?.focus()
  }

  const onReset = () => {
    setText('')
    setMode('characters')
    setSubmitted(false)
  }

  const rows: ResultRow[] | null =
    output === null
      ? null
      : [
          { label: 'Jumlah karakter', value: n(countCharacters(output)) },
          { label: 'Jumlah kata', value: n(countWords(output)) },
          { label: 'Jumlah baris', value: n(countLines(output)) },
        ]

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form text reverser">
        <TextAreaField
          id="reverse-text"
          label="Teks"
          value={text}
          onChange={setText}
          error={error}
          rows={8}
          placeholder="Ketik atau tempel teks yang ingin dibalik."
          hint={`${n(countCharacters(text))} / ${n(MAX_TEXT_CHARACTERS)} karakter.`}
        />
        <OptionGroup name="reverse-mode" legend="Mode pembalikan" value={mode} options={MODE_OPTIONS} onChange={setMode} />
        <FormActions submitLabel="Balik teks" submitIcon={ArrowLeftRight} onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        output={output === null ? undefined : { label: `Teks hasil (${MODE_OPTIONS.find((o) => o.value === mode)?.label})`, text: output }}
        explanation={output === null ? undefined : `${MODE_NOTE[mode]} Tombol Salin hasil menyalin seluruh teks hasil.`}
        emptyText="Isi teks dan pilih mode, lalu tekan Balik teks. Hasilnya akan muncul di sini."
        shareText={output || undefined}
        shareTitle="Teks hasil Text Reverser"
        revealSignal={revealSignal}
      />
    </div>
  )
}
