import { QrCode } from 'lucide-react'
import { useCallback, useMemo, useState, type FormEvent } from 'react'
import { formatNumber } from '@/lib/format'
import { countCharacters } from '@/lib/text'
import { CanvasImage } from '@/components/tool-page/CanvasImage'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { OptionGroup, type Option } from '@/components/tool-page/form/OptionGroup'
import { TextAreaField } from '@/components/tool-page/form/TextAreaField'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { QR_LEVELS, QR_MAX_CHARACTERS, QR_SIZES, qrModulePixels, validateQrInput, type QrErrorLevel, type QrSize } from './calc'

type QrModule = typeof import('./qr')

const SIZE_OPTIONS: Option<QrSize>[] = (Object.keys(QR_SIZES) as QrSize[]).map((k) => ({
  value: k,
  label: QR_SIZES[k].label,
  description: `${QR_SIZES[k].px}×${QR_SIZES[k].px}`,
}))

const LEVEL_OPTIONS: Option<QrErrorLevel>[] = (Object.keys(QR_LEVELS) as QrErrorLevel[]).map((k) => ({
  value: k,
  label: QR_LEVELS[k].label,
  description: `${QR_LEVELS[k].percent}%`,
}))

export function QrCodeGenerator() {
  const [text, setText] = useState('')
  const [size, setSize] = useState<QrSize>('medium')
  const [level, setLevel] = useState<QrErrorLevel>('M')
  // Library QR baru dimuat saat tombol ditekan pertama kali, agar halaman lain tetap ringan.
  const [lib, setLib] = useState<QrModule | null>(null)
  const [loadError, setLoadError] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const input = validateQrInput(text)
  const validText = input.ok ? input.text : null
  // Setelah tombol ditekan sekali, QR ikut diperbarui saat teks atau pilihan diubah.
  const built = useMemo(() => (lib && submitted && validText !== null ? lib.buildQr(validText, level) : null), [lib, submitted, validText, level])
  const px = QR_SIZES[size].px

  let error: string | undefined
  if (!input.ok && (submitted || countCharacters(text) > QR_MAX_CHARACTERS)) error = input.error
  else if (built && !built.ok) error = built.error
  else if (loadError) error = 'Gagal memuat pembuat QR Code. Periksa koneksi internet, lalu coba lagi.'

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (!input.ok) {
      document.getElementById('qr-text')?.focus()
      return
    }
    let mod = lib
    if (!mod) {
      try {
        mod = await import('./qr')
        setLib(mod)
        setLoadError(false)
      } catch {
        setLoadError(true)
        return
      }
    }
    if (mod.buildQr(input.text, level).ok) setRevealSignal((v) => v + 1)
  }

  const onReset = () => {
    setText('')
    setSize('medium')
    setLevel('M')
    setSubmitted(false)
  }

  const qr = built?.ok ? built.qr : null
  const draw = useCallback((canvas: HTMLCanvasElement) => {
    if (qr && lib) lib.drawQr(canvas, qr, px)
  }, [qr, lib, px])

  const modulePx = qr ? qrModulePixels(qr.size, px) : 0
  const rows: ResultRow[] | null =
    qr && input.ok
      ? [
          { label: 'Ukuran gambar', value: `${px}×${px} px` },
          { label: 'Tingkat koreksi error', value: `${level} (${QR_LEVELS[level].percent}%)` },
          { label: 'Versi QR', value: `${qr.version} (${qr.size}×${qr.size} kotak)` },
          { label: 'Jumlah karakter', value: formatNumber(countCharacters(input.text), 0) },
        ]
      : null

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form QR code generator">
        <TextAreaField
          id="qr-text"
          label="Teks atau link"
          value={text}
          onChange={setText}
          error={error}
          rows={4}
          placeholder="Contoh: https://dailytoolsid.netlify.app atau https://wa.me/628xxxxxxxxxx"
          hint={`${formatNumber(countCharacters(text), 0)} / ${formatNumber(QR_MAX_CHARACTERS, 0)} karakter.`}
        />
        <OptionGroup name="qr-size" legend="Ukuran gambar" value={size} options={SIZE_OPTIONS} onChange={setSize} />
        <OptionGroup
          name="qr-level"
          legend="Tingkat koreksi error"
          value={level}
          options={LEVEL_OPTIONS}
          onChange={setLevel}
          hint="Semakin tinggi, QR tetap terbaca walau sedikit rusak atau tertutup logo, tetapi polanya lebih padat. M cocok untuk umumnya."
        />
        <FormActions submitLabel="Buat QR Code" submitIcon={QrCode} onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        media={qr ? <CanvasImage draw={draw} displayWidth={px} filename="qr-code.png" label={`QR Code berisi: ${text.slice(0, 100)}`} /> : undefined}
        explanation={
          qr
            ? modulePx <= 2
              ? 'QR Code ini cukup padat. Agar mudah dipindai, pilih ukuran Besar, turunkan tingkat koreksi, atau persingkat teksnya. Tombol Salin hasil menyalin teks isi QR Code.'
              : 'Pindai dengan kamera HP untuk mencoba. QR Code selalu berlatar putih dengan margin putih di sekelilingnya agar mudah dipindai, juga saat mode gelap. Tombol Salin hasil menyalin teks isi QR Code.'
            : undefined
        }
        emptyText="Isi teks atau link, lalu tekan Buat QR Code. QR Code akan muncul di sini."
        shareText={qr && input.ok ? input.text : undefined}
        shareTitle="Isi QR Code"
        revealSignal={revealSignal}
      />
    </div>
  )
}
