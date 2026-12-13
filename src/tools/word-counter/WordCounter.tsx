import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { TextAreaField } from '@/components/tool-page/form/TextAreaField'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { analyzeText, formatDuration, MAX_CHARACTERS, READING_WPM, SPEAKING_WPM, validateText } from './calc'

const n = (v: number) => formatNumber(v, 0)

export function WordCounter() {
  const [text, setText] = useState('')
  const [revealSignal, setRevealSignal] = useState(0)

  // Dihitung otomatis setiap kali teks berubah (real-time).
  const validation = validateText(text)
  const stats = validation.ok ? analyzeText(validation.text) : null

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (stats) setRevealSignal((v) => v + 1)
    else document.getElementById('word-text')?.focus()
  }

  const onReset = () => setText('')

  let rows: ResultRow[] | null = null
  let shareText: string | undefined
  if (stats) {
    rows = [
      { label: 'Jumlah kata', value: n(stats.words), primary: true },
      { label: 'Karakter (dengan spasi)', value: n(stats.characters) },
      { label: 'Karakter (tanpa spasi)', value: n(stats.charactersNoSpaces) },
      { label: 'Jumlah kalimat', value: n(stats.sentences) },
      { label: 'Jumlah paragraf', value: n(stats.paragraphs) },
      { label: `Waktu baca (${READING_WPM} kata/menit)`, value: formatDuration(stats.readingSeconds) },
      { label: `Waktu bicara (${SPEAKING_WPM} kata/menit)`, value: formatDuration(stats.speakingSeconds) },
    ]
    if (stats.words > 0) {
      shareText = [
        'Hasil Word Counter',
        `Kata: ${n(stats.words)}`,
        `Karakter (dengan spasi): ${n(stats.characters)}`,
        `Karakter (tanpa spasi): ${n(stats.charactersNoSpaces)}`,
        `Kalimat: ${n(stats.sentences)}`,
        `Paragraf: ${n(stats.paragraphs)}`,
        `Waktu baca: ${formatDuration(stats.readingSeconds)}`,
        `Waktu bicara: ${formatDuration(stats.speakingSeconds)}`,
        '',
        `Hitung di DailyToolsID: ${absoluteUrl('/word-counter')}`,
      ].join('\n')
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form word counter">
        <TextAreaField
          id="word-text"
          label="Teks"
          value={text}
          onChange={setText}
          error={validation.ok ? undefined : validation.error}
          rows={10}
          placeholder="Ketik atau tempel teks di sini. Hasil langsung dihitung saat kamu mengetik."
          hint={`Dihitung otomatis saat mengetik. ${n(text.length)} / ${n(MAX_CHARACTERS)} karakter.`}
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={
          stats && stats.words > 0
            ? 'Waktu baca dan bicara adalah perkiraan berdasarkan kecepatan rata-rata. Jumlah kalimat dihitung dari tanda titik, tanda seru, dan tanda tanya, jadi singkatan seperti "dll." bisa ikut terhitung.'
            : undefined
        }
        emptyText="Teks terlalu panjang. Kurangi sampai maksimal 200.000 karakter untuk melihat hasil."
        shareText={shareText}
        shareTitle="Hasil Word Counter"
        revealSignal={revealSignal}
      />
    </div>
  )
}
