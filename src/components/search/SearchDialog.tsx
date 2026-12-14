import { X } from 'lucide-react'
import { useEffect, useId, type RefObject } from 'react'
import { TOOLS } from '@/data/tools'
import { useToolSearch } from '@/hooks/useToolSearch'
import { cn } from '@/lib/cn'
import { SearchInput } from './SearchInput'
import { SearchResults } from './SearchResults'

interface Props {
  open: boolean
  onClose: () => void
  /** Ref input dari Header, supaya fokus bisa dipasang langsung saat tombol ditekan (penting di iPhone). */
  inputRef: RefObject<HTMLInputElement | null>
}

/**
 * Dialog pencarian. Selalu ada di halaman (tersembunyi saat tertutup) agar
 * keyboard iPhone bisa langsung muncul ketika tombol cari ditekan.
 */
export function SearchDialog({ open, onClose, inputRef }: Props) {
  const listId = useId()
  const search = useToolSearch(20, onClose)
  const { setQuery } = search

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 transition-opacity duration-150',
        open ? 'opacity-100' : 'pointer-events-none opacity-0',
      )}
      aria-hidden={!open}
    >
      <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Cari tools"
        className={cn(
          'relative flex h-full flex-col bg-white transition-transform duration-200 sm:mx-auto sm:mt-[10vh] sm:h-auto sm:max-h-[70vh] sm:max-w-xl sm:rounded-2xl sm:shadow-2xl dark:bg-night-card',
          open ? 'translate-y-0' : '-translate-y-2',
        )}
      >
        <div className="flex items-center gap-2 border-b border-slate-200 p-3 pt-[max(0.75rem,env(safe-area-inset-top))] dark:border-slate-700">
          <SearchInput
            ref={inputRef}
            className="flex-1"
            placeholder="Cari dari 50 tools..."
            value={search.query}
            onValueChange={search.setQuery}
            onKeyDown={search.onKeyDown}
            tabIndex={open ? 0 : -1}
            role="combobox"
            aria-expanded={search.query.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-label="Cari tools"
            aria-activedescendant={search.results.length ? `${listId}-${search.activeIndex}` : undefined}
          />
          <button
            type="button"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            className="flex h-12 items-center rounded-xl px-3 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <span className="sm:hidden">Batal</span>
            <X className="hidden size-5 sm:block" aria-label="Tutup" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {search.query.trim() ? (
            <SearchResults
              id={listId}
              query={search.query}
              results={search.results}
              activeIndex={search.activeIndex}
              onHover={search.setActiveIndex}
              onPick={onClose}
            />
          ) : (
            <div className="p-5">
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">Coba cari</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Diskon', 'Cicilan', 'HPP', 'IPK', 'QR Code', 'Password', 'Suhu'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    tabIndex={open ? 0 : -1}
                    onClick={() => {
                      search.setQuery(term)
                      inputRef.current?.focus()
                    }}
                    className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-600 transition-colors hover:border-accent hover:text-accent-text dark:border-slate-700 dark:text-slate-300"
                  >
                    {term}
                  </button>
                ))}
              </div>
              <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
                Tersedia {TOOLS.length} tools dalam 7 kategori.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
