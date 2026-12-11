import { ArrowRight, Clock, Flame, LayoutGrid, Lightbulb, ShieldCheck, Smartphone, Star, Zap } from 'lucide-react'
import { useMemo, useState } from 'react'
import { absoluteUrl, SITE } from '@/config/site'
import { CATEGORIES, type CategoryId } from '@/data/categories'
import { POPULAR_TOOLS, RECOMMENDED_TOOLS, TOOL_MAP, TOOLS } from '@/data/tools'
import { useFavorites, useRecentTools } from '@/hooks/useToolLists'
import { cn } from '@/lib/cn'
import { Seo } from '@/components/seo/Seo'
import { HeroSearch } from '@/components/search/HeroSearch'
import { CategoryCard } from '@/components/tools/CategoryCard'
import { ToolGrid } from '@/components/tools/ToolGrid'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgb(37_99_235/0.10),transparent_70%)] dark:bg-[radial-gradient(60%_50%_at_50%_0%,rgb(37_99_235/0.22),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(148_163_184/0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgb(148_163_184/0.12)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(60%_60%_at_50%_0%,black,transparent)]"
      />
      <Container className="relative pt-12 pb-14 text-center sm:pt-20 sm:pb-20">
        <p className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary-soft px-3 py-1 text-xs font-medium text-primary dark:border-blue-400/20 dark:bg-primary/15 dark:text-blue-300">
          <Zap className="size-3.5" aria-hidden />
          {SITE.tagline}
        </p>
        <h1 className="mx-auto mt-5 max-w-3xl text-[2rem] leading-[1.15] font-bold tracking-tight text-navy sm:text-5xl sm:leading-[1.1] dark:text-white">
          All Your Everyday Tools <span className="text-primary sm:block dark:text-blue-400">in One Place.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          Gunakan berbagai alat bantu online untuk menghitung, mengonversi, dan menyelesaikan kebutuhan sehari-hari
          dengan mudah.
        </p>
        <div className="mx-auto mt-8 max-w-xl">
          <HeroSearch />
        </div>
        <div className="mt-6 flex justify-center">
          <a
            href="#kategori"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-[15px] font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover active:scale-[0.98]"
          >
            Explore Tools <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
          <li className="flex items-center gap-1.5">
            <LayoutGrid className="size-4 text-primary dark:text-blue-400" aria-hidden /> {TOOLS.length} tools, 7 kategori
          </li>
          <li className="flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-primary dark:text-blue-400" aria-hidden /> Gratis, tanpa daftar
          </li>
          <li className="flex items-center gap-1.5">
            <Smartphone className="size-4 text-primary dark:text-blue-400" aria-hidden /> Nyaman di HP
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
        <p className="text-sm font-medium text-ink dark:text-white">{title}</p>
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
      <section aria-labelledby="recent-title" className="mt-14">
        <SectionHeading
          id="recent-title"
          icon={Clock}
          title="Recently Used"
          description="Tools yang terakhir kamu buka di perangkat ini."
          action={
            recentTools.length > 0 && (
              <button type="button" onClick={clearRecent} className="text-sm font-medium text-slate-500 hover:text-primary">
                Hapus riwayat
              </button>
            )
          }
        />
        {recentTools.length > 0 ? (
          <ToolGrid tools={recentTools} />
        ) : (
          <EmptyState
            icon={Clock}
            title="Belum ada riwayat"
            text="Tools yang kamu gunakan akan muncul di sini supaya mudah dibuka lagi."
          />
        )}
      </section>

      <section aria-labelledby="favorite-title" className="mt-14">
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

function AllTools() {
  const [filter, setFilter] = useState<CategoryId | 'all'>('all')
  const tools = useMemo(() => (filter === 'all' ? TOOLS : TOOLS.filter((t) => t.category === filter)), [filter])
  const chip = (active: boolean) =>
    cn(
      'shrink-0 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors',
      active
        ? 'border-primary bg-primary text-white'
        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-ink dark:text-slate-300 dark:hover:border-slate-600',
    )

  return (
    <section id="semua-tools" aria-labelledby="all-title" className="mt-14 scroll-mt-20">
      <SectionHeading id="all-title" icon={LayoutGrid} title="All Tools" description={`Semua ${TOOLS.length} tools DailyToolsID.`} />
      <div
        role="group"
        aria-label="Filter kategori"
        className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')} className={chip(filter === 'all')}>
          Semua
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={filter === c.id}
            onClick={() => setFilter(c.id)}
            className={chip(filter === c.id)}
          >
            {c.shortName}
          </button>
        ))}
      </div>
      <ToolGrid tools={tools} />
    </section>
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
        <section id="kategori" aria-labelledby="cat-title" className="mt-12 scroll-mt-20">
          <SectionHeading id="cat-title" title="Kategori Tools" description="Pilih kategori sesuai kebutuhanmu." />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <CategoryCard category={c} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="popular-title" className="mt-14">
          <SectionHeading id="popular-title" icon={Flame} title="Popular Tools" description="Tools yang paling sering dibutuhkan." />
          <ToolGrid tools={POPULAR_TOOLS} />
        </section>

        <PersonalSections />

        <section aria-labelledby="rec-title" className="mt-14">
          <SectionHeading id="rec-title" icon={Lightbulb} title="Recommended Tools" description="Pilihan tools yang praktis untuk dicoba." />
          <ToolGrid tools={RECOMMENDED_TOOLS} />
        </section>

        <AllTools />
      </Container>
    </>
  )
}
