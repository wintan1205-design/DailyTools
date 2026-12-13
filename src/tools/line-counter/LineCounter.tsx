import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber } from '@/lib/format'
import { countCharacters, MAX_TEXT_CHARACTERS } from '@/lib/text'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { TextAreaField } from '@/components/tool-page/form/TextAreaField'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { analyzeLines, validateLineText } from './calc'

const n = (v: number) => formatNumber(v, 0)

export function LineCounter() {
  const [text, setText] = useState('')
  const [revealSignal, setRevealSignal] = useState(0)

  // Dihitung otomatis setiap kali teks berubah (real-time).
  const validation = validateLineText(text)
  const stats = validation.ok ? analyzeLines(validation.text) : null

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (stats) setRevealSignal((v) => v + 1)
    else document.getElementById('line-text')?.focus()
  }

  let rows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (stats) {
    const avg = formatNumber(stats.averageLength, 1)
    rows = [
      { label: 'Total baris', value: n(stats.totalLines), primary: true },
      { label: 'Baris berisi teks', value: n(stats.nonEmptyLines) },
      { label: 'Baris kosong', value: n(stats.emptyLines) },
      {
        label: stats.totalLines > 0 ? `Baris terpanjang (baris ke-${n(stats.longestLineNumber)})` : 'Baris terpanjang',
        value: `${n(stats.longestLine)} karakter`,
      },
      { label: 'Rata-rata karakter per baris', value: avg },
    ]
    if (stats.totalLines > 0) {
      explanation = `Rata-rata = ${n(stats.totalLength)} karakter ÷ ${n(stats.totalLines)} baris = ${avg} (karakter Enter tidak dihitung). Baris yang hanya berisi spasi atau tab dihitung sebagai baris kosong.`
      shareText = [
        'Hasil Line Counter',
        `Total baris: ${n(stats.totalLines)}`,
        `Baris berisi teks: ${n(stats.nonEmptyLines)}`,
        `Baris kosong: ${n(stats.emptyLines)}`,
        `Baris terpanjang: ${n(stats.longestLine)} karakter`,
        `Rata-rata karakter per baris: ${avg}`,
        '',
        `Hitung di DailyToolsID: ${absoluteUrl('/line-counter')}`,
      ].join('\n')
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form line counter">
        <TextAreaField
          id="line-text"
          label="Teks atau daftar"
          value={text}
          onChange={setText}
          error={validation.ok ? undefined : validation.error}
          rows={10}
          placeholder={'Tempel teks atau daftar di sini, satu data per baris.\nContoh:\nBaris satu\n\nBaris ketiga'}
          hint={`Dihitung otomatis saat mengetik. ${n(countCharacters(text))} / ${n(MAX_TEXT_CHARACTERS)} karakter.`}
        />
        <FormActions onReset={() => setText('')} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        emptyText="Teks terlalu panjang. Kurangi sampai maksimal 200.000 karakter untuk melihat hasil."
        shareText={shareText}
        shareTitle="Hasil Line Counter"
        revealSignal={revealSignal}
      />
    </div>
  )
}
