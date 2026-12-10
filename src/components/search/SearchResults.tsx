import { ArrowRight, SearchX } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CATEGORY_MAP } from '@/data/categories'
import { isToolAvailable, toolPath, type Tool } from '@/data/tools'
import { cn } from '@/lib/cn'

/** Tujuan link hasil pencarian: halaman tools, atau kartunya di halaman kategori jika belum tersedia. */
export function resultHref(tool: Tool): string {
  return isToolAvailable(tool) ? toolPath(tool) : `${CATEGORY_MAP[tool.category].slug}#${tool.slug}`
}

interface Props {
  id: string
  query: string
  results: Tool[]
  activeIndex: number
  onHover: (index: number) => void
  onPick: () => void
}

export function SearchResults({ id, query, results, activeIndex, onHover, onPick }: Props) {
  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center px-4 py-8 text-center">
        <SearchX className="size-8 text-slate-300 dark:text-slate-600" aria-hidden />
        <p className="mt-3 text-sm font-medium text-ink dark:text-white">Tidak ada tools untuk “{query}”</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Coba kata lain, misalnya “diskon”, “ipk”, atau “qr”.</p>
      </div>
    )
  }

  return (
    <ul id={id} role="listbox" aria-label="Hasil pencarian tools" className="p-1.5">
      {results.map((tool, i) => {
        const category = CATEGORY_MAP[tool.category]
        const Icon = category.icon
        const active = i === activeIndex
        return (
          <li key={tool.slug} role="option" id={`${id}-${i}`} aria-selected={active}>
            <Link
              to={resultHref(tool)}
              onClick={onPick}
              onMouseMove={() => onHover(i)}
              tabIndex={-1}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors',
                active ? 'bg-primary-soft dark:bg-primary/15' : 'hover:bg-slate-50 dark:hover:bg-slate-800',
              )}
            >
              <span className="icon-tile size-9">
                <Icon className="size-[18px]" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-ink dark:text-white">{tool.name}</span>
                <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                  {category.shortName}
                  {!isToolAvailable(tool) && ' · Segera hadir'}
                </span>
              </span>
              <ArrowRight
                className={cn('size-4 shrink-0 transition-opacity', active ? 'text-primary opacity-100' : 'opacity-0')}
                aria-hidden
              />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
