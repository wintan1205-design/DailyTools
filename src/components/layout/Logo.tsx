import { Link } from 'react-router-dom'
import { SITE } from '@/config/site'

// Logo "Rakit (I + D)": batang biru (I) + lengkung navy (D) yang dirakit menjadi huruf D.
export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect x="9" y="9" width="7.5" height="30" rx="3.75" className="fill-primary dark:fill-blue-400" />
      <path
        fillRule="evenodd"
        d="M21 9h4a15 15 0 0 1 0 30h-4Z M21 16.5h4a7.5 7.5 0 0 1 0 15h-4Z"
        className="fill-navy dark:fill-white"
      />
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
