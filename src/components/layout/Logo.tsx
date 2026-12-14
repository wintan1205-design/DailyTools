import { Link } from 'react-router-dom'
import { SITE } from '@/config/site'
import { LOGO_PATHS } from '@/components/brand/logoGeometry'
import { cn } from '@/lib/cn'

/**
 * Ikon SakuKira: monogram "SK" + busur skala ukur + jarum tembaga.
 * Warna garis mengikuti `currentColor` (arang di mode terang, cream di mode gelap),
 * aksen memakai token `accent` yang otomatis lebih terang di mode gelap.
 * `detail` menampilkan garis skala kecil (matikan untuk ukuran sangat kecil).
 */
export function LogoMark({ className = 'size-9', detail = true }: { className?: string; detail?: boolean }) {
  const p = LOGO_PATHS
  return (
    <svg viewBox="0 0 48 48" className={cn('shrink-0 text-navy dark:text-cream', className)} aria-hidden>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d={p.arc} strokeWidth="1.8" />
        {detail && <path d={p.ticks} className="stroke-accent" strokeWidth="0.9" />}
        <path d={p.s} strokeWidth="3.4" />
        <path d={p.k} strokeWidth="3.4" />
      </g>
      <path d={p.needle} className="fill-accent" />
      <circle cx={p.pivot.cx} cy={p.pivot.cy} r={p.pivot.r} fill="currentColor" />
    </svg>
  )
}

/**
 * Logo lengkap: ikon + "SakuKira". Tagline muncul jika `tagline` aktif:
 * - header: tagline hanya dari layar ≥ 400px (di 320px cukup ikon + nama agar tidak turun baris);
 * - footer: tagline selalu tampil.
 */
export function Logo({ onClick, tagline = 'wide' }: { onClick?: () => void; tagline?: 'wide' | 'always' | 'never' }) {
  return (
    <Link to="/" onClick={onClick} className="flex min-w-0 items-center gap-2 rounded-lg" aria-label={`${SITE.name}, ke beranda`}>
      <LogoMark />
      <span className="flex min-w-0 flex-col leading-none">
        <span className="text-[18px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-navy dark:text-cream">
          {SITE.name}
        </span>
        {tagline !== 'never' && (
          <span
            className={cn(
              'mt-1 text-[11px] font-medium whitespace-nowrap text-slate-500 dark:text-slate-400',
              tagline === 'wide' && 'hidden min-[400px]:block',
            )}
          >
            {SITE.tagline}
          </span>
        )}
      </span>
    </Link>
  )
}
