import { ChevronDown, Menu, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { CATEGORIES } from '@/data/categories'
import { cn } from '@/lib/cn'
import { Container } from '@/components/ui/Container'
import { SearchDialog } from '@/components/search/SearchDialog'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'

const iconBtn =
  'flex size-10 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 hover:text-ink dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [catOpen, setCatOpen] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const catRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  const openSearch = () => {
    // Fokus langsung di dalam event klik agar keyboard iPhone muncul.
    searchInputRef.current?.focus()
    setSearchOpen(true)
    setMenuOpen(false)
  }
  const closeSearch = () => {
    searchInputRef.current?.blur()
    setSearchOpen(false)
  }

  // Tutup menu saat pindah halaman.
  useEffect(() => {
    setMenuOpen(false)
    setCatOpen(false)
  }, [location.pathname])

  // Pintasan keyboard: "/" atau Ctrl/Cmd + K untuk mencari.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      const typing = target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        openSearch()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  // Dropdown kategori: tutup saat klik di luar atau tekan Escape.
  useEffect(() => {
    if (!catOpen) return
    const onPointer = (e: PointerEvent) => {
      if (!catRef.current?.contains(e.target as Node)) setCatOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setCatOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [catOpen])

  const navLink = ({ isActive }: { isActive: boolean }) =>
    cn(
      'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
      isActive
        ? 'text-navy font-semibold dark:text-white'
        : 'text-slate-600 hover:text-ink dark:text-slate-300 dark:hover:text-white',
    )

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-canvas/85 backdrop-blur-lg supports-[backdrop-filter]:bg-canvas/75 dark:border-white/[0.06] dark:bg-night/85 dark:supports-[backdrop-filter]:bg-night/75">
        <Container className="flex h-16 items-center gap-2">
          <Logo />

          <nav aria-label="Navigasi utama" className="ml-6 hidden items-center gap-1 md:flex">
            <NavLink to="/" end className={navLink}>
              Beranda
            </NavLink>
            <div ref={catRef} className="relative">
              <button
                type="button"
                onClick={() => setCatOpen((v) => !v)}
                aria-expanded={catOpen}
                aria-haspopup="true"
                className={cn(navLink({ isActive: CATEGORIES.some((c) => c.slug === location.pathname) }), 'flex items-center gap-1')}
              >
                Kategori
                <ChevronDown className={cn('size-4 transition-transform', catOpen && 'rotate-180')} aria-hidden />
              </button>
              {catOpen && (
                <div className="card absolute top-full left-0 mt-2 w-72 animate-fade-up p-2 shadow-card-hover">
                  {CATEGORIES.map((c) => {
                    const Icon = c.icon
                    return (
                      <Link
                        key={c.id}
                        to={c.slug}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <span className="icon-tile size-8">
                          <Icon className="size-4" aria-hidden />
                        </span>
                        <span className="font-medium text-ink dark:text-white">{c.name}</span>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
            <Link to="/#semua-tools" className={navLink({ isActive: false })}>
              Semua Tools
            </Link>
            <NavLink to="/about" className={navLink}>
              Tentang
            </NavLink>
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={openSearch}
              className="hidden h-10 w-56 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-500 transition-colors hover:border-slate-300 lg:flex dark:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600"
              aria-label="Cari tools"
            >
              <Search className="size-4" aria-hidden />
              <span className="flex-1 text-left">Cari tools...</span>
              <kbd className="rounded-md border border-slate-200 bg-white px-1.5 text-[11px] font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                /
              </kbd>
            </button>
            <button type="button" onClick={openSearch} className={cn(iconBtn, 'lg:hidden')} aria-label="Cari tools">
              <Search className="size-5" aria-hidden />
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={cn(iconBtn, 'md:hidden')}
              aria-label="Buka menu"
              aria-expanded={menuOpen}
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </Container>
      </header>

      <SearchDialog open={searchOpen} onClose={closeSearch} inputRef={searchInputRef} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
