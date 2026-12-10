import type { Tool } from '@/data/tools'
import { ToolCard } from './ToolCard'

interface Props {
  tools: Tool[]
  showCategory?: boolean
  /** Beri id pada setiap kartu agar bisa dituju lewat link #slug (dipakai di halaman kategori). */
  anchorIds?: boolean
}

export function ToolGrid({ tools, showCategory = true, anchorIds = false }: Props) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {tools.map((tool) => (
        <li
          key={tool.slug}
          id={anchorIds ? tool.slug : undefined}
          className="scroll-mt-24 rounded-2xl transition-shadow data-[highlight]:ring-2 data-[highlight]:ring-primary data-[highlight]:ring-offset-2 data-[highlight]:ring-offset-white dark:data-[highlight]:ring-offset-navy"
        >
          <ToolCard tool={tool} showCategory={showCategory} />
        </li>
      ))}
    </ul>
  )
}
