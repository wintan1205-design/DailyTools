import { Check, Download } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { downloadCanvasPng } from '@/lib/download'
import { Button } from './form/Button'

interface Props {
  /** Menggambar ke canvas. Dipanggil ulang setiap kali fungsi ini berubah. */
  draw: (canvas: HTMLCanvasElement) => void
  /** Lebar tampilan maksimum dalam piksel CSS (akan mengecil di layar sempit). */
  displayWidth: number
  /** Nama file unduhan, misalnya "qr-code.png". */
  filename: string
  /** Teks alternatif untuk pembaca layar. */
  label: string
}

/**
 * Gambar hasil (QR Code / barcode) dari canvas + tombol Unduh PNG.
 * Latar kotak selalu putih bersih, juga saat mode gelap, agar kamera dan pemindai bisa membacanya.
 */
export function CanvasImage({ draw, displayWidth, filename, label }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<'ok' | 'fail' | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (canvasRef.current) draw(canvasRef.current)
    setStatus(null)
  }, [draw])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onDownload = async () => {
    if (!canvasRef.current) return
    const ok = await downloadCanvasPng(canvasRef.current, filename)
    setStatus(ok ? 'ok' : 'fail')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus(null), 2500)
  }

  return (
    <div>
      <div className="flex justify-center rounded-xl border border-slate-200 bg-white p-3 dark:border-white/10" style={{ backgroundColor: '#FFFFFF' }}>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={label}
          className="block h-auto max-w-full"
          style={{ width: displayWidth, imageRendering: 'pixelated' }}
        />
      </div>
      <Button variant="secondary" onClick={onDownload} className="mt-3 w-full gap-1.5 px-3 whitespace-nowrap">
        {status === 'ok' ? (
          <Check className="size-[18px] shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
        ) : (
          <Download className="size-[18px] shrink-0" aria-hidden />
        )}
        {status === 'ok' ? 'Gambar diunduh' : status === 'fail' ? 'Gagal mengunduh' : 'Unduh PNG'}
      </Button>
      <p className="sr-only" aria-live="polite">
        {status === 'ok' ? `File ${filename} diunduh` : status === 'fail' ? 'Gambar gagal diunduh' : ''}
      </p>
    </div>
  )
}
