import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CATEGORY_MAP } from '@/data/categories'
import { isToolAvailable, toolPath, type Tool } from '@/data/tools'
import { cn } from '@/lib/cn'
import { Badge } from '@/components/ui/Badge'
import { FavoriteButton } from './FavoriteButton'

interface Props {
  tool: Tool
  showCategory?: boolean
}

/**
 * Kartu tools. Jika halaman tools belum tersedia, kartu tidak bisa diklik
 * dan diberi label "Segera hadir" (tidak ada tombol palsu).
 */
export function ToolCard({ tool, showCategory = true }: Props) {
  const category = CATEGORY_MAP[tool.category]
  const Icon = category.icon
  const available = isToolAvailable(tool)

  return (
    <article
      className={cn(
        'card group relative flex h-full flex-col p-5 transition-all duration-200',
        available && 'hover:-translate-y-0.5 hover:border-slate-300 dark:hover:border-white/15 hover:shadow-card-hover',
      )}
    >
      <div className="flex items-start gap-3">
        <div className="icon-tile size-10">
          <Icon className="size-5" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] leading-snug font-semibold text-ink dark:text-white">
            {available ? (
              <Link to={toolPath(tool)} className="after:absolute after:inset-0 after:rounded-2xl">
                {tool.name}
              </Link>
            ) : (
              tool.name
            )}
          </h3>
          {(showCategory || !available) && (
            <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              {showCategory && <span>{category.shortName}</span>}
              {!available && <Badge>Segera hadir</Badge>}
            </p>
          )}
        </div>
        <FavoriteButton slug={tool.slug} name={tool.name} />
      </div>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{tool.description}</p>
      {available && (
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary dark:text-blue-400">
          Buka tools <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      )}
    </article>
  )
}
