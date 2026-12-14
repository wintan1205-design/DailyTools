import { ArrowRight, Clock, Flame, LayoutGrid, Lightbulb, ShieldCheck, Smartphone, Star, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { absoluteUrl, SITE } from '@/config/site'
import { CATEGORIES } from '@/data/categories'
import { POPULAR_TOOLS, RECOMMENDED_TOOLS, TOOL_MAP, TOOLS } from '@/data/tools'
import { useFavorites, useRecentTools } from '@/hooks/useToolLists'
import { ALL_TOOLS_PATH } from '@/pages/AllToolsPage'
import { Seo } from '@/components/seo/Seo'
import { HeroSearch } from '@/components/search/HeroSearch'
import { CategoryCard } from '@/components/tools/CategoryCard'
import { ToolGrid } from '@/components/tools/ToolGrid'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

/** Jumlah kartu maksimal untuk Popular dan Recommended di homepage. */
const HOME_LIMIT = 6

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 dark:border-white/[0.06]">
      <Container className="relative pt-14 pb-16 text-center sm:pt-24 sm:pb-24">
        <p className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-night-card dark:text-slate-300">
          <Zap className="size-3.5 text-accent" aria-hidden />
          Kalkulator &amp; alat bantu online gratis
        </p>
        <h1 className="mx-auto mt-6 max-w-3xl text-[2.1rem] leading-[1.12] font-extrabold tracking-[-0.03em] text-navy sm:text-6xl sm:leading-[1.05] dark:text-cream">
          {SITE.name}
          <span className="mt-2 block text-[1.6rem] leading-[1.15] text-slate-500 sm:text-5xl dark:text-slate-400">
            <span aria-hidden className="text-accent">— </span>
            {SITE.tagline}
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          Hitung diskon, cicilan, HPP, IPK, konversi satuan, dan banyak lagi langsung dari HP. Semua gratis, cepat, dan
          tanpa perlu daftar akun.
        </p>
        <div className="mx-auto mt-8 max-w-xl">
          <HeroSearch />
        </div>
        <div className="mt-6 flex justify-center">
          <a
            href="#kategori"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-[15px] font-semibold text-on-primary shadow-sm transition-all hover:bg-primary-hover active:scale-[0.98]"
          >
            Explore Tools <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
          <li className="flex items-center gap-1.5">
            <LayoutGrid className="size-4 text-slate-400 dark:text-slate-500" aria-hidden /> {TOOLS.length} tools, 7 kategori
          </li>
          <li className="flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-slate-400 dark:text-slate-500" aria-hidden /> Gratis, tanpa daftar
          </li>
          <li className="flex items-center gap-1.5">
            <Smartphone className="size-4 text-slate-400 dark:text-slate-500" aria-hidden /> Nyaman di HP
          </li>
        </ul>
      </Container>
    </section>
  )
}

function EmptyState({ icon: Icon, title, text }: { icon: typeof Clock; title: string; text: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-dashed border-slate-300 p-5 dark:border-slate-700">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400 dark:bg-slate-800">
        <Icon className="size-5" aria-hidden />
      </div>
      <div>
        <p className="text-sm font-medium text-ink dark:text-cream">{title}</p>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{text}</p>
      </div>
    </div>
  )
}

function PersonalSections() {
  const { recent, clearRecent } = useRecentTools()
  const { favorites } = useFavorites()
  const recentTools = recent.map((s) => TOOL_MAP[s]).filter(Boolean)
  const favoriteTools = favorites.map((s) => TOOL_MAP[s]).filter(Boolean)

  return (
    <>
      {/* Riwayat hanya tampil jika pengguna sudah pernah membuka tools. */}
      {recentTools.length > 0 && (
        <section aria-labelledby="recent-title" className="mt-16 sm:mt-24">
          <SectionHeading
            id="recent-title"
            icon={Clock}
            title="Recently Used"
            description="Tools yang terakhir kamu buka di perangkat ini."
            action={
              <button type="button" onClick={clearRecent} className="text-sm font-medium text-slate-500 hover:text-accent-text">
                Hapus riwayat
              </button>
            }
          />
          <ToolGrid tools={recentTools} />
        </section>
      )}

      <section aria-labelledby="favorite-title" className="mt-16 sm:mt-24">
        <SectionHeading
          id="favorite-title"
          icon={Star}
          title="Favorit Kamu"
          description="Disimpan di perangkat ini, tanpa perlu akun."
        />
        {favoriteTools.length > 0 ? (
          <ToolGrid tools={favoriteTools} />
        ) : (
          <EmptyState
            icon={Star}
            title="Belum ada favorit"
            text="Ketuk ikon bintang pada kartu tools untuk menyimpannya di sini."
          />
        )}
      </section>
    </>
  )
}

export function HomePage() {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE.name,
      url: absoluteUrl('/'),
      description: SITE.description,
      inLanguage: 'id-ID',
    },
  ]

  return (
    <>
      <Seo description={SITE.description} path="/" jsonLd={jsonLd} />
      <Hero />
      <Container>
        <section id="kategori" aria-labelledby="cat-title" className="mt-14 scroll-mt-20 sm:mt-20">
          <SectionHeading id="cat-title" title="Kategori Tools" description="Pilih kategori sesuai kebutuhanmu." />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <CategoryCard category={c} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="popular-title" className="mt-16 sm:mt-24">
          <SectionHeading id="popular-title" icon={Flame} title="Popular Tools" description="Tools yang paling sering dibutuhkan." />
          <ToolGrid tools={POPULAR_TOOLS.slice(0, HOME_LIMIT)} />
        </section>

        <PersonalSections />

        <section aria-labelledby="rec-title" className="mt-16 sm:mt-24">
          <SectionHeading id="rec-title" icon={Lightbulb} title="Recommended Tools" description="Pilihan tools yang praktis untuk dicoba." />
          <ToolGrid tools={RECOMMENDED_TOOLS.slice(0, HOME_LIMIT)} />
        </section>

        <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl border border-slate-200/90 bg-white p-6 text-center sm:mt-16 sm:p-8 dark:border-white/[0.07] dark:bg-night-card">
          <p className="text-lg font-semibold text-navy dark:text-cream">Butuh tools lain?</p>
          <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
            Lihat daftar lengkap {TOOLS.length} tools dalam 7 kategori, lengkap dengan filter per kategori.
          </p>
          <Link
            to={ALL_TOOLS_PATH}
            className="mt-2 inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-[15px] font-semibold text-on-primary shadow-sm transition-all hover:bg-primary-hover active:scale-[0.98]"
          >
            Lihat semua tools <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Container>
    </>
  )
}
