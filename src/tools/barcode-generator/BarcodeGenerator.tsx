import { Barcode as BarcodeIcon } from 'lucide-react'
import { useCallback, useMemo, useState, type FormEvent } from 'react'
import { formatNumber } from '@/lib/format'
import { CanvasImage } from '@/components/tool-page/CanvasImage'
import { Field, fieldA11y } from '@/components/tool-page/form/Field'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { inputClass } from '@/components/tool-page/form/inputStyles'
import { OptionGroup, type Option } from '@/components/tool-page/form/OptionGroup'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { CODE128_MAX, CODE39_MAX, generateBarcode, type BarcodeFormat } from './calc'
import { drawBarcode, MODULE_PX } from './render'

const FORMAT_OPTIONS: Option<BarcodeFormat>[] = [
  { value: 'CODE128', label: 'CODE128', description: 'Huruf & angka' },
  { value: 'EAN13', label: 'EAN-13', description: '12–13 digit' },
  { value: 'CODE39', label: 'CODE39', description: 'Huruf kapital' },
]

const FORMAT_INFO: Record<BarcodeFormat, { hint: string; placeholder: string; inputMode: 'text' | 'numeric'; name: string }> = {
  CODE128: {
    hint: `Huruf, angka, spasi, dan simbol keyboard standar. Maksimal ${CODE128_MAX} karakter.`,
    placeholder: 'Contoh: INV-2026-001',
    inputMode: 'text',
    name: 'CODE128',
  },
  EAN13: {
    hint: 'Isi 12 digit (digit cek ke-13 dihitung otomatis) atau 13 digit lengkap.',
    placeholder: 'Contoh: 899999909999',
    inputMode: 'numeric',
    name: 'EAN-13',
  },
  CODE39: {
    hint: `Huruf kapital A–Z, angka 0–9, spasi, dan - . $ / + %. Maksimal ${CODE39_MAX} karakter.`,
    placeholder: 'Contoh: RAK-A12',
    inputMode: 'text',
    name: 'CODE39',
  },
}

export function BarcodeGenerator() {
  const [data, setData] = useState('')
  const [format, setFormat] = useState<BarcodeFormat>('CODE128')
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const result = useMemo(() => generateBarcode(data, format), [data, format])
  // Setelah tombol ditekan sekali, barcode ikut diperbarui saat data atau format diubah.
  const barcode = submitted && result.ok ? result.barcode : null
  const error = !result.ok && submitted ? result.error : undefined
  const info = FORMAT_INFO[format]

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (result.ok) setRevealSignal((v) => v + 1)
    else document.getElementById('barcode-data')?.focus()
  }

  const onReset = () => {
    setData('')
    setFormat('CODE128')
    setSubmitted(false)
  }

  // Gambar ulang hanya jika isi barcode berubah.
  const draw = useCallback(
    (canvas: HTMLCanvasElement) => {
      if (barcode) drawBarcode(canvas, barcode)
    },
    [barcode],
  )

  const totalModules = barcode ? barcode.modules.length + barcode.quietZone.left + barcode.quietZone.right : 0
  const rows: ResultRow[] | null = barcode
    ? [
        { label: 'Format', value: info.name },
        { label: 'Data di barcode', value: barcode.text },
        ...(barcode.format === 'EAN13'
          ? [{ label: 'Digit cek', value: `${barcode.text[12]}${barcode.checkDigitAdded ? ' (dihitung otomatis)' : ' (sesuai)'}` }]
          : [{ label: 'Jumlah karakter', value: formatNumber(barcode.text.length, 0) }]),
        { label: 'Ukuran gambar PNG', value: `${formatNumber(totalModules * MODULE_PX, 0)} px lebar` },
      ]
    : null

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form barcode generator">
        <OptionGroup name="barcode-format" legend="Format barcode" value={format} options={FORMAT_OPTIONS} onChange={setFormat} compact />
        <Field id="barcode-data" label="Data / kode barcode" hint={info.hint} error={error}>
          <input
            {...fieldA11y('barcode-data', error, info.hint)}
            type="text"
            inputMode={info.inputMode}
            autoComplete="off"
            autoCapitalize={format === 'CODE39' ? 'characters' : 'off'}
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="done"
            value={data}
            onChange={(e) => setData(e.target.value)}
            placeholder={info.placeholder}
            className={inputClass(!!error, 'px-4')}
          />
        </Field>
        <FormActions submitLabel="Buat Barcode" submitIcon={BarcodeIcon} onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        media={
          barcode ? (
            <CanvasImage
              draw={draw}
              displayWidth={(totalModules * MODULE_PX) / 2}
              filename="barcode.png"
              label={`Barcode ${info.name}: ${barcode.text}`}
            />
          ) : undefined
        }
        explanation={
          barcode
            ? `Barcode selalu berlatar putih dengan ruang kosong di kiri dan kanan agar mudah dipindai, juga saat mode gelap. ${
                barcode.format === 'EAN13' && barcode.checkDigitAdded
                  ? `Digit cek ${barcode.text[12]} ditambahkan otomatis di akhir kode. `
                  : ''
              }Tombol Salin hasil menyalin data barcode.`
            : undefined
        }
        emptyText="Pilih format, isi data, lalu tekan Buat Barcode. Barcode akan muncul di sini."
        shareText={barcode ? barcode.text : undefined}
        shareTitle={`Kode barcode ${info.name}`}
        revealSignal={revealSignal}
      />
    </div>
  )
}
