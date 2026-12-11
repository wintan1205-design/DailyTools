import { Link } from 'react-router-dom'
import { INFO_PAGES } from '@/config/navigation'
import { SITE } from '@/config/site'
import { CATEGORIES } from '@/data/categories'
import { Container } from '@/components/ui/Container'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-surface dark:border-slate-800 dark:bg-slate-950/40">
      <Container className="py-12 pb-[max(3rem,env(safe-area-inset-bottom))]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {SITE.tagline} Alat bantu online gratis untuk kebutuhan sehari-hari, tanpa perlu daftar akun.
            </p>
          </div>
          <nav aria-label="Kategori">
            <h2 className="text-sm font-semibold text-ink dark:text-white">Kategori</h2>
            <ul className="mt-3 space-y-2">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link to={c.slug} className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-blue-400">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Informasi">
            <h2 className="text-sm font-semibold text-ink dark:text-white">Informasi</h2>
            <ul className="mt-3 space-y-2">
              {INFO_PAGES.map((p) => (
                <li key={p.path}>
                  <Link to={p.path} className="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-blue-400">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © {new Date().getFullYear()} {SITE.name}. Semua hasil perhitungan bersifat estimasi.
        </div>
      </Container>
    </footer>
  )
}
