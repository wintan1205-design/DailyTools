import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'

/** Pindah ke atas halaman (atau ke #anchor) setiap kali URL berubah. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ block: 'start' })
        // Sorot sebentar kartu yang dituju dari hasil pencarian.
        el.setAttribute('data-highlight', '')
        const t = window.setTimeout(() => el.removeAttribute('data-highlight'), 2500)
        return () => window.clearTimeout(t)
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        Langsung ke konten
      </a>
      <ScrollManager />
      <Header />
      <main id="konten" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
