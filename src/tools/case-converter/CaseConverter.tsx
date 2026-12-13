import { CaseSensitive } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { formatNumber } from '@/lib/format'
import { countCharacters, countWords, MAX_TEXT_CHARACTERS } from '@/lib/text'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { OptionGroup, type Option } from '@/components/tool-page/form/OptionGroup'
import { TextAreaField } from '@/components/tool-page/form/TextAreaField'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { convertCase, validateCaseInput, type CaseMode } from './calc'

const n = (v: number) => formatNumber(v, 0)

const MODE_OPTIONS: Option<CaseMode>[] = [
  { value: 'upper', label: 'UPPERCASE', description: 'HALO DUNIA' },
  { value: 'lower', label: 'lowercase', description: 'halo dunia' },
  { value: 'title', label: 'Title Case', description: 'Halo Dunia' },
  { value: 'sentence', label: 'Sentence case', description: 'Halo dunia. Apa kabar?' },
]

const MODE_NOTE: Record<CaseMode, string> = {
  upper: 'Semua huruf diubah menjadi huruf kapital.',
  lower: 'Semua huruf diubah menjadi huruf kecil.',
  title: 'Huruf pertama setiap kata dijadikan kapital, sisanya huruf kecil. Singkatan seperti "DKI" ikut menjadi "Dki", jadi periksa kembali jika perlu.',
  sentence:
    'Huruf pertama di awal teks dan setelah tanda titik, tanda seru, atau tanda tanya dijadikan kapital, sisanya huruf kecil. Nama orang, kota, dan singkatan perlu dikapitalkan ulang secara manual.',
}

export function CaseConverter() {
  const [text, setText] = useState('')
  const [mode, setMode] = useState<CaseMode>('upper')
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateCaseInput(text)
  // Setelah tombol Ubah ditekan sekali, hasil ikut diperbarui saat teks atau mode diubah.
  const output = submitted && validation.ok ? convertCase(validation.text, mode) : null
  const error = !validation.ok && (submitted || text.length > MAX_TEXT_CHARACTERS) ? validation.error : undefined

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (validation.ok) setRevealSignal((v) => v + 1)
    else document.getElementById('case-text')?.focus()
  }

  const onReset = () => {
    setText('')
    setMode('upper')
    setSubmitted(false)
  }

  const rows: ResultRow[] | null =
    output === null
      ? null
      : [
          { label: 'Jumlah karakter', value: n(countCharacters(output)) },
          { label: 'Jumlah kata', value: n(countWords(output)) },
        ]

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form case converter">
        <TextAreaField
          id="case-text"
          label="Teks"
          value={text}
          onChange={setText}
          error={error}
          rows={8}
          placeholder="Ketik atau tempel teks yang ingin diubah huruf besar/kecilnya."
          hint={`${n(countCharacters(text))} / ${n(MAX_TEXT_CHARACTERS)} karakter.`}
        />
        <OptionGroup name="case-mode" legend="Ubah menjadi" value={mode} options={MODE_OPTIONS} onChange={setMode} />
        <FormActions submitLabel="Ubah teks" submitIcon={CaseSensitive} onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        output={output === null ? undefined : { label: `Teks hasil (${MODE_OPTIONS.find((o) => o.value === mode)?.label})`, text: output }}
        explanation={output === null ? undefined : `${MODE_NOTE[mode]} Tombol Salin hasil menyalin seluruh teks hasil.`}
        emptyText="Isi teks dan pilih format huruf, lalu tekan Ubah teks. Hasilnya akan muncul di sini."
        shareText={output || undefined}
        shareTitle="Teks hasil Case Converter"
        revealSignal={revealSignal}
      />
    </div>
  )
}
