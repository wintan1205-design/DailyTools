import { ArrowRightLeft } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { MAX_CODEC_CHARACTERS, type CodecResult } from '@/lib/codec'
import { formatNumber } from '@/lib/format'
import { countCharacters } from '@/lib/text'
import { FormActions } from './form/FormActions'
import { OptionGroup, type Option } from './form/OptionGroup'
import { TextAreaField } from './form/TextAreaField'
import { ResultPanel, type ResultRow } from './ResultPanel'

const n = (v: number) => formatNumber(v, 0)

interface ModeConfig {
  /** Label kolom isian untuk mode ini. */
  inputLabel: string
  placeholder: string
  /** Label kotak hasil. */
  outputLabel: string
  /** Penjelasan singkat di bawah hasil. */
  note: string
}

interface Props<M extends string> {
  /** Awalan id unik, misalnya "url" atau "base64". */
  idPrefix: string
  formLabel: string
  modes: Option<M>[]
  config: Record<M, ModeConfig>
  convert: (text: string, mode: M) => CodecResult
  shareTitle: string
}

/**
 * Tampilan bersama untuk tools encode/decode (URL Encoder dan Base64 Converter):
 * pilihan mode, kolom teks, hasil dalam kotak monospace, dan jumlah karakter awal & akhir.
 */
export function CodecTool<M extends string>({ idPrefix, formLabel, modes, config, convert, shareTitle }: Props<M>) {
  const [mode, setMode] = useState<M>(modes[0].value)
  const [text, setText] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const inputId = `${idPrefix}-text`
  // Setelah tombol ditekan sekali, hasil ikut diperbarui saat teks atau mode diubah.
  const result = submitted || text.length > MAX_CODEC_CHARACTERS ? convert(text, mode) : null
  const output = result?.ok ? result.output : null
  const error = result && !result.ok ? result.error : undefined
  const cfg = config[mode]

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (convert(text, mode).ok) setRevealSignal((v) => v + 1)
    else document.getElementById(inputId)?.focus()
  }

  const onReset = () => {
    setText('')
    setMode(modes[0].value)
    setSubmitted(false)
  }

  const rows: ResultRow[] | null =
    output === null
      ? null
      : [
          { label: 'Jumlah karakter awal', value: n(countCharacters(text)) },
          { label: 'Jumlah karakter hasil', value: n(countCharacters(output)) },
        ]

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label={formLabel}>
        <OptionGroup name={`${idPrefix}-mode`} legend="Mode" value={mode} options={modes} onChange={setMode} />
        <TextAreaField
          id={inputId}
          label={cfg.inputLabel}
          value={text}
          onChange={setText}
          error={error}
          rows={7}
          placeholder={cfg.placeholder}
          hint={`${n(countCharacters(text))} / ${n(MAX_CODEC_CHARACTERS)} karakter.`}
        />
        <FormActions submitLabel="Konversi" submitIcon={ArrowRightLeft} onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        output={output === null ? undefined : { label: cfg.outputLabel, text: output, code: true }}
        explanation={output === null ? undefined : `${cfg.note} Tombol Salin hasil menyalin seluruh teks hasil.`}
        emptyText="Pilih mode, isi teks, lalu tekan Konversi. Hasilnya akan muncul di sini."
        shareText={output || undefined}
        shareTitle={shareTitle}
        revealSignal={revealSignal}
      />
    </div>
  )
}
