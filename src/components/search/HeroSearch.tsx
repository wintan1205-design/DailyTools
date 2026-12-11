import { useEffect, useId, useRef, useState } from 'react'
import { useToolSearch } from '@/hooks/useToolSearch'
import { SearchInput } from './SearchInput'
import { SearchResults } from './SearchResults'

/** Kotak pencarian besar di hero homepage, dengan hasil berupa dropdown. */
export function HeroSearch() {
  const listId = useId()
  const wrapRef = useRef<HTMLDivElement>(null)
  const [focused, setFocused] = useState(false)
  const search = useToolSearch(8, () => setFocused(false))
  const showPanel = focused && search.query.trim().length > 0

  useEffect(() => {
    if (!focused) return
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setFocused(false)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [focused])

  return (
    <div ref={wrapRef} className="relative" role="search">
      <label htmlFor={`${listId}-input`} className="sr-only">
        Cari tools
      </label>
      <SearchInput
        id={`${listId}-input`}
        size="lg"
        placeholder="Cari tools, mis. diskon, IPK"
        value={search.query}
        onValueChange={(v) => {
          search.setQuery(v)
          setFocused(true)
        }}
        onFocus={() => setFocused(true)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setFocused(false)
          else search.onKeyDown(e)
        }}
        role="combobox"
        aria-expanded={showPanel}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showPanel && search.results.length ? `${listId}-${search.activeIndex}` : undefined}
        className="shadow-card-hover rounded-2xl"
      />
      {showPanel && (
        <div className="card absolute inset-x-0 top-full z-30 mt-2 max-h-[60vh] animate-fade-up overflow-y-auto text-left shadow-card-hover">
          <SearchResults
            id={listId}
            query={search.query}
            results={search.results}
            activeIndex={search.activeIndex}
            onHover={search.setActiveIndex}
            onPick={() => setFocused(false)}
          />
        </div>
      )}
    </div>
  )
}
