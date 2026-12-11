import { House, LayoutGrid, X } from 'lucide-react'
import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { INFO_PAGES } from '@/config/navigation'
import { CATEGORIES } from '@/data/categories'
import { cn } from '@/lib/cn'
import { Logo } from './Logo'

interface Props {
  open: boolean
  onClose: () => void
}

/** Menu samping untuk layar HP. */
export function MobileMenu({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const item = ({ isActive }: { isActive: boolean }) =>
    cn(
      'flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium transition-colors',
      isActive
        ? 'bg-surface text-navy font-semibold dark:bg-night-raised dark:text-white'
        : 'text-ink hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800',
    )

  return (
    <div className={cn('fixed inset-0 z-50 md:hidden', !open && 'pointer-events-none')} aria-hidden={!open}>
      <div
        className={cn('absolute inset-0 bg-navy/40 backdrop-blur-sm transition-opacity', open ? 'opacity-100' : 'opacity-0')}
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={cn(
          'absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-white transition-transform duration-300 ease-out dark:bg-night-card',
          // Bayangan hanya saat terbuka, supaya tidak terlihat di tepi kanan layar saat menu tertutup.
          open ? 'translate-x-0 shadow-2xl' : 'translate-x-full shadow-none',
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 pt-[env(safe-area-inset-top)] dark:border-slate-700">
          <Logo onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            className="flex size-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Tutup menu"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <nav aria-label="Menu HP" className="flex-1 overflow-y-auto overscroll-contain p-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <NavLink to="/" end className={item}>
            <House className="size-5 text-slate-400" aria-hidden /> Beranda
          </NavLink>
          <Link to="/#semua-tools" onClick={onClose} className={item({ isActive: false })}>
            <LayoutGrid className="size-5 text-slate-400" aria-hidden /> Semua Tools
          </Link>

          <p className="mt-5 mb-1 px-3 text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">Kategori</p>
          {CATEGORIES.map((c) => {
            const Icon = c.icon
            return (
              <NavLink key={c.id} to={c.slug} className={item}>
                <span className="icon-tile size-8">
                  <Icon className="size-4" aria-hidden />
                </span>
                {c.name}
              </NavLink>
            )
          })}

          <p className="mt-5 mb-1 px-3 text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">Informasi</p>
          {INFO_PAGES.map((p) => (
            <NavLink key={p.path} to={p.path} className={item}>
              {p.name}
            </NavLink>
          ))}
        </nav>
      </aside>
    </div>
  )
}
