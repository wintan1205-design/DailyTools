import { useMemo, useState } from 'react'
import { CATEGORIES, type CategoryId } from '@/data/categories'
import { TOOLS } from '@/data/tools'
import { cn } from '@/lib/cn'
import { ToolGrid } from './ToolGrid'

/** Daftar seluruh tools dengan filter kategori (dipakai di halaman Semua Tools). */
export function AllToolsBrowser() {
  const [filter, setFilter] = useState<CategoryId | 'all'>('all')
  const tools = useMemo(() => (filter === 'all' ? TOOLS : TOOLS.filter((t) => t.category === filter)), [filter])
  const chip = (active: boolean) =>
    cn(
      'shrink-0 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors',
      active
        ? 'border-navy bg-navy text-white dark:border-white dark:bg-white dark:text-navy'
        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-night-card dark:text-slate-300 dark:hover:border-slate-600',
    )

  return (
    <>
      <div
        role="group"
        aria-label="Filter kategori"
        className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')} className={chip(filter === 'all')}>
          Semua
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={filter === c.id}
            onClick={() => setFilter(c.id)}
            className={chip(filter === c.id)}
          >
            {c.shortName}
          </button>
        ))}
      </div>
      <ToolGrid tools={tools} />
    </>
  )
}
