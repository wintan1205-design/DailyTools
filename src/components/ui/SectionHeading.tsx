import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  id?: string
  title: string
  description?: string
  icon?: LucideIcon
  action?: ReactNode
}

export function SectionHeading({ id, title, description, icon: Icon, action }: Props) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div className="min-w-0">
        <h2 id={id} className="flex items-center gap-2 text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl dark:text-white">
          {Icon && <Icon className="size-5 text-slate-400 dark:text-slate-500" aria-hidden />}
          {title}
        </h2>
        {description && <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
