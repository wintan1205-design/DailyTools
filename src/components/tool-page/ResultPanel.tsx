import { Check, Copy, Share2, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { copyText } from '@/lib/clipboard'
import { cn } from '@/lib/cn'
import { Button } from './form/Button'

export interface ResultRow {
  label: string
  value: string
  /** Baris utama ditampilkan besar. */
  primary?: boolean
}

/** Teks hasil (untuk tools teks), ditampilkan utuh di kotak yang bisa digulir. */
export interface ResultOutput {
  label: string
  text: string
  /** Pesan jika teks hasil kosong. */
  emptyText?: string
  /**
   * true untuk kode/string tanpa spasi (password, Base64, URL, UUID): huruf monospace dan
   * boleh dipotong di karakter mana pun agar tidak meluber keluar kotak di layar 320px.
   */
  code?: boolean
}

interface Props {
  /** Null = belum ada hasil (tampilkan petunjuk). */
  rows: ResultRow[] | null
  /** Kalimat penjelasan hasil. */
  explanation?: ReactNode
  /** Teks yang disalin / dibagikan. */
  shareText?: string
  /** Judul saat dibagikan. */
  shareTitle?: string
  emptyText?: string
  /**
   * Naikkan angka ini setiap kali tombol Hitung berhasil ditekan.
   * Di HP, area hasil akan digulir ke layar jika belum terlihat.
   */
  revealSignal?: number
  /** Teks hasil, tampil di atas angka-angka ringkasan (opsional). */
  output?: ResultOutput
  /** Isi tambahan di atas angka ringkasan, misalnya gambar QR Code atau barcode. */
  media?: ReactNode
  /** false menyembunyikan tombol Bagikan (misalnya untuk password). Bawaan: true. */
  allowShare?: boolean
}

/**
 * Area hasil: menampilkan angka hasil, penjelasan, tombol salin, dan tombol bagikan.
 * Tombol bagikan hanya muncul jika browser mendukung (misalnya Safari iPhone).
 */
export function ResultPanel({ rows, explanation, shareText, shareTitle, emptyText, revealSignal, output, media, allowShare = true }: Props) {
  const [copied, setCopied] = useState<'ok' | 'fail' | null>(null)
  const [canShare, setCanShare] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!revealSignal || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    // Hanya gulir jika bagian atas hasil tidak terlihat di layar.
    if (rect.top > window.innerHeight - 120 || rect.top < 0) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      sectionRef.current.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }
  }, [revealSignal])

  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function')
    return () => window.clearTimeout(timer.current)
  }, [])

  useEffect(() => setCopied(null), [shareText])

  const onCopy = async () => {
    if (!shareText) return
    const ok = await copyText(shareText)
    setCopied(ok ? 'ok' : 'fail')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(null), 2500)
  }

  const onShare = async () => {
    if (!shareText) return
    try {
      await navigator.share({ title: shareTitle, text: shareText })
    } catch {
      // Dibatalkan pengguna: tidak perlu pesan apa pun.
    }
  }

  const primary = rows?.find((r) => r.primary)
  const others = rows?.filter((r) => !r.primary) ?? []

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hasil-title"
      className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-surface p-5 sm:p-6 dark:border-white/[0.07] dark:bg-night-raised"
    >
      <h2 id="hasil-title" className="text-sm font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
        Hasil
      </h2>

      <div aria-live="polite" className="flex flex-1 flex-col">
        {!rows ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 py-8 text-center">
            <Sparkles className="size-6 text-slate-300 dark:text-slate-600" aria-hidden />
            <p className="max-w-xs text-sm text-slate-500 dark:text-slate-400">
              {emptyText ?? 'Isi data di atas, lalu tekan Hitung. Hasilnya akan muncul di sini.'}
            </p>
          </div>
        ) : (
          <div className="animate-fade-up">
            {media && <div className="mt-3">{media}</div>}
            {output && (
              <div className="mt-3">
                <p id="hasil-teks-label" className="text-sm text-slate-600 dark:text-slate-300">
                  {output.label}
                </p>
                {/* Teks panjang digulir di dalam kotak, bukan memanjangkan halaman. tabIndex agar bisa digulir dengan keyboard. */}
                <div
                  role="region"
                  aria-labelledby="hasil-teks-label"
                  tabIndex={0}
                  className={cn(
                    'mt-1.5 max-h-80 overflow-auto rounded-xl border border-slate-200 bg-white p-3.5 text-[15px] leading-relaxed whitespace-pre-wrap text-ink outline-none focus-visible:ring-4 focus-visible:ring-primary/15 dark:border-white/10 dark:bg-night-card dark:text-white',
                    output.code ? 'font-mono [overflow-wrap:anywhere] break-all' : 'break-words',
                  )}
                >
                  {output.text === '' ? (
                    <span className="text-slate-500 italic dark:text-slate-400">{output.emptyText ?? 'Teks hasil kosong.'}</span>
                  ) : (
                    output.text
                  )}
                </div>
              </div>
            )}
            {primary && (
              <div className="mt-3">
                <p className="text-sm text-slate-600 dark:text-slate-300">{primary.label}</p>
                <p
                  className={cn(
                    'mt-1 font-extrabold tracking-tight break-words text-navy tabular-nums dark:text-white',
                    // Angka sangat panjang (ratusan miliar ke atas) diperkecil sedikit agar tetap satu baris di HP.
                    primary.value.length > 20
                      ? 'text-xl sm:text-2xl'
                      : primary.value.length > 15
                        ? 'text-2xl sm:text-3xl'
                        : 'text-3xl sm:text-4xl',
                  )}
                >
                  {primary.value}
                </p>
              </div>
            )}
            {others.length > 0 && (
              <dl className="mt-5 divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-white/[0.07] dark:border-white/[0.07]">
                {others.map((r) => (
                  // Jika label + angka tidak muat satu baris (HP kecil, angka miliaran),
                  // angka turun utuh ke baris berikutnya (rata kanan), bukan terpotong di tengah.
                  <div key={r.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-3">
                    <dt className="text-sm text-slate-600 dark:text-slate-300">{r.label}</dt>
                    <dd className="ml-auto max-w-full min-w-0 text-right text-[15px] font-semibold break-words text-ink tabular-nums dark:text-white">
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {explanation && (
              <p className="mt-4 rounded-xl bg-white p-3.5 text-sm leading-relaxed text-slate-600 dark:bg-night-card dark:text-slate-300">
                {explanation}
              </p>
            )}
          </div>
        )}
      </div>

      {rows && shareText && (
        <div className="mt-5 flex gap-3">
          {/* Jarak dalam tombol lebih rapat + nowrap: "Salin hasil" tetap satu baris di HP kecil saat tombol Bagikan muncul. */}
          <Button variant="secondary" onClick={onCopy} className="min-w-0 flex-1 gap-1.5 px-3 whitespace-nowrap">
            {copied === 'ok' ? (
              <Check className="size-[18px] shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
            ) : (
              <Copy className="size-[18px] shrink-0" aria-hidden />
            )}
            {copied === 'ok' ? 'Tersalin' : copied === 'fail' ? 'Gagal menyalin' : 'Salin hasil'}
          </Button>
          {canShare && allowShare && (
            <Button variant="secondary" onClick={onShare} className="min-w-0 flex-1 gap-1.5 px-3 whitespace-nowrap">
              <Share2 className="size-[18px] shrink-0" aria-hidden />
              Bagikan
            </Button>
          )}
        </div>
      )}
      <p className="sr-only" aria-live="assertive">
        {copied === 'ok' ? 'Hasil berhasil disalin' : copied === 'fail' ? 'Hasil gagal disalin' : ''}
      </p>
    </section>
  )
}
