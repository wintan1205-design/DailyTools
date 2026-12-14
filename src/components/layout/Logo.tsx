import { Link } from 'react-router-dom'
import { SITE } from '@/config/site'
import logoUrl from '@/assets/logo-sakukira.png'
import { cn } from '@/lib/cn'

/**
 * Ikon SakuKira: gambar logo asli pemilik (monogram "SK" + busur skala + jarum tembaga),
 * dipotong dan dijadikan PNG transparan (lihat scripts/brand/cut-logo.py).
 * Garis logonya biru tua, jadi di mode gelap ikon diberi latar kotak membulat cream #FAF7F2
 * agar tetap jelas tanpa mengubah warna aslinya.
 */
export function LogoMark({ className = 'size-10' }: { className?: string }) {
  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center rounded-xl dark:bg-canvas dark:p-[3px]',
        className,
      )}
    >
      <img src={logoUrl} alt="" width={192} height={192} decoding="async" className="size-full object-contain" />
    </span>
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
