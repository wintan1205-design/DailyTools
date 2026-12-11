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
      className="card group flex h-full items-center gap-3 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-card-hover sm:flex-col sm:items-start sm:gap-4 sm:p-5"
    >
      <div className="icon-tile size-11 transition-colors group-hover:bg-primary group-hover:text-white dark:group-hover:bg-primary dark:group-hover:text-white">
        <Icon className="size-5" aria-hidden />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-ink dark:text-white">{category.name}</h3>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          <span className="sm:hidden">{count} tools</span>
          <span className="hidden sm:inline">{category.summary}</span>
        </p>
        <p className="mt-2 hidden text-xs font-medium text-primary sm:block dark:text-blue-400">{count} tools</p>
      </div>
      <ChevronRight className="size-5 text-slate-300 sm:hidden dark:text-slate-600" aria-hidden />
    </Link>
  )
}
