import { House, SearchX } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'
import { Container } from '@/components/ui/Container'

export function NotFoundPage() {
  return (
    <>
      <Seo title="Halaman tidak ditemukan" description="Halaman yang kamu cari tidak ditemukan di SakuKira." path="/404" noindex />
      <Container className="flex flex-col items-center py-20 text-center sm:py-28">
        <div className="icon-tile size-14">
          <SearchX className="size-7" aria-hidden />
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-navy sm:text-3xl dark:text-cream">Halaman tidak ditemukan</h1>
        <p className="mt-2 max-w-md text-slate-600 dark:text-slate-300">
          Halaman ini belum tersedia atau alamatnya salah. Coba cari tools dari halaman utama.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 font-semibold text-on-primary transition-colors hover:bg-primary-hover"
        >
          <House className="size-4" aria-hidden /> Kembali ke beranda
        </Link>
      </Container>
    </>
  )
}
