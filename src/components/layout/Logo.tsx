import { Link } from 'react-router-dom'
import { SITE } from '@/config/site'

export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" fill="#2563EB" />
      <rect x="8" y="8" width="7" height="7" rx="2" fill="#fff" />
      <rect x="17" y="8" width="7" height="7" rx="2" fill="#fff" fillOpacity=".55" />
      <rect x="8" y="17" width="7" height="7" rx="2" fill="#fff" fillOpacity=".55" />
      <rect x="17" y="17" width="7" height="7" rx="3.5" fill="#fff" />
    </svg>
  )
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2 rounded-lg" aria-label={`${SITE.name}, ke beranda`}>
      <LogoMark />
      <span className="text-[17px] font-bold tracking-tight text-navy dark:text-white">
        Daily<span className="text-primary dark:text-blue-400">Tools</span>ID
      </span>
    </Link>
  )
}
