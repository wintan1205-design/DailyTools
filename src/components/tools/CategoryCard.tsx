import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Category } from '@/data/categories'
import { getToolsByCategory } from '@/data/tools'

export function CategoryCard({ category }: { category: Category }) {
  const Icon = category.icon
  const count = getToolsByCategory(category.id).length
  return (
    <Link
      to={category.slug}
      className="card group flex h-full items-center gap-3 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 dark:hover:border-white/15 hover:shadow-card-hover sm:flex-col sm:items-start sm:gap-4 sm:p-5"
    >
      <div className="icon-tile size-11 transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-white dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-navy">
        <Icon className="size-5" aria-hidden />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-navy dark:text-white">{category.name}</h3>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          <span className="sm:hidden">{count} tools</span>
          <span className="hidden sm:inline">{category.summary}</span>
        </p>
        <p className="mt-2 hidden text-xs font-medium text-slate-500 sm:block dark:text-slate-400">{count} tools</p>
      </div>
      <ChevronRight className="size-5 text-slate-300 sm:hidden dark:text-slate-600" aria-hidden />
    </Link>
  )
}
