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
    <div className="mb-5 flex items-end justify-between gap-4">
      <div className="min-w-0">
        <h2 id={id} className="flex items-center gap-2 text-lg font-semibold tracking-tight text-ink sm:text-xl dark:text-white">
          {Icon && <Icon className="size-5 text-primary dark:text-blue-400" aria-hidden />}
          {title}
        </h2>
        {description && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
