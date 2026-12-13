import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber } from '@/lib/format'
import { countCharacters, MAX_TEXT_CHARACTERS } from '@/lib/text'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { TextAreaField } from '@/components/tool-page/form/TextAreaField'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { analyzeCharacters, validateCharacterText } from './calc'

const n = (v: number) => formatNumber(v, 0)

export function CharacterCounter() {
  const [text, setText] = useState('')
  const [revealSignal, setRevealSignal] = useState(0)

  // Dihitung otomatis setiap kali teks berubah (real-time).
  const validation = validateCharacterText(text)
  const stats = validation.ok ? analyzeCharacters(validation.text) : null

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (stats) setRevealSignal((v) => v + 1)
    else document.getElementById('char-text')?.focus()
  }

  let rows: ResultRow[] | null = null
  let shareText: string | undefined
  if (stats) {
    rows = [
      { label: 'Total karakter (dengan spasi)', value: n(stats.characters), primary: true },
      { label: 'Karakter tanpa spasi', value: n(stats.charactersNoSpaces) },
      { label: 'Jumlah huruf', value: n(stats.letters) },
      { label: 'Jumlah angka', value: n(stats.digits) },
      { label: 'Spasi & whitespace', value: n(stats.whitespace) },
      { label: 'Jumlah kata', value: n(stats.words) },
      { label: 'Jumlah baris', value: n(stats.lines) },
    ]
    if (stats.characters > 0) {
      shareText = [
        'Hasil Character Counter',
        `Total karakter (dengan spasi): ${n(stats.characters)}`,
        `Karakter tanpa spasi: ${n(stats.charactersNoSpaces)}`,
        `Huruf: ${n(stats.letters)}`,
        `Angka: ${n(stats.digits)}`,
        `Spasi & whitespace: ${n(stats.whitespace)}`,
        `Kata: ${n(stats.words)}`,
        `Baris: ${n(stats.lines)}`,
        '',
        `Hitung di DailyToolsID: ${absoluteUrl('/character-counter')}`,
      ].join('\n')
    }
  }

  const others = stats ? stats.characters - stats.letters - stats.digits - stats.whitespace : 0

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form character counter">
        <TextAreaField
          id="char-text"
          label="Teks"
          value={text}
          onChange={setText}
          error={validation.ok ? undefined : validation.error}
          rows={10}
          placeholder="Ketik atau tempel teks di sini, misalnya caption, bio, atau judul artikel."
          hint={`Dihitung otomatis saat mengetik. ${n(countCharacters(text))} / ${n(MAX_TEXT_CHARACTERS)} karakter.`}
        />
        <FormActions onReset={() => setText('')} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={
          stats && stats.characters > 0
            ? `Total karakter = huruf + angka + spasi/whitespace + karakter lain (tanda baca, simbol, emoji)${others > 0 ? `, di teks ini ada ${n(others)} karakter lain` : ''}. Emoji dihitung 1 karakter, sama seperti yang terlihat di layar.`
            : undefined
        }
        emptyText="Teks terlalu panjang. Kurangi sampai maksimal 200.000 karakter untuk melihat hasil."
        shareText={shareText}
        shareTitle="Hasil Character Counter"
        revealSignal={revealSignal}
      />
    </div>
  )
}
