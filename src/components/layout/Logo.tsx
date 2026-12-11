import { Link } from 'react-router-dom'
import { SITE } from '@/config/site'

export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" className="fill-navy dark:fill-white" />
      <rect x="8" y="8" width="7" height="7" rx="2" className="fill-white dark:fill-navy" />
      <rect x="17" y="8" width="7" height="7" rx="2" className="fill-white dark:fill-navy" fillOpacity=".45" />
      <rect x="8" y="17" width="7" height="7" rx="2" className="fill-white dark:fill-navy" fillOpacity=".45" />
      <rect x="17" y="17" width="7" height="7" rx="3.5" fill="#3B82F6" />
    </svg>
  )
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2 rounded-lg" aria-label={`${SITE.name}, ke beranda`}>
      <LogoMark />
      <span className="text-[17px] font-extrabold tracking-[-0.02em] text-navy dark:text-white">
        DailyTools<span className="text-primary dark:text-blue-400">ID</span>
      </span>
    </Link>
  )
}
