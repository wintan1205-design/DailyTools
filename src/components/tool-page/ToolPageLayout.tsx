import { Star } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { absoluteUrl, SITE } from '@/config/site'
import { CATEGORY_MAP, type CategoryId } from '@/data/categories'
import { TOOL_MAP, toolPath } from '@/data/tools'
import { addRecentTool, useFavorites } from '@/hooks/useToolLists'
import { cn } from '@/lib/cn'
import type { ToolPageContent } from '@/tools/types'
import { Seo } from '@/components/seo/Seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Container } from '@/components/ui/Container'
import { AboutSection, ExamplesSection, FaqSection, HowToSection, RelatedToolsSection } from './ToolSections'

/** Jenis aplikasi untuk data terstruktur schema.org, per kategori. */
const APP_CATEGORY: Record<CategoryId, string> = {
  finance: 'FinanceApplication',
  business: 'BusinessApplication',
  education: 'EducationalApplication',
  'text-tools': 'UtilitiesApplication',
  'digital-tools': 'UtilitiesApplication',
  'unit-converter': 'UtilitiesApplication',
  lifestyle: 'LifestyleApplication',
}

function FavoriteToggle({ slug, name }: { slug: string; name: string }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = isFavorite(slug)
  return (
    <button
      type="button"
      onClick={() => toggleFavorite(slug)}
      aria-pressed={active}
      aria-label={active ? `Hapus ${name} dari favorit` : `Simpan ${name} ke favorit`}
      className={cn(
        'inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-sm font-medium transition-colors',
        active
          ? 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300'
          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-ink dark:border-white/10 dark:bg-night-card dark:text-slate-300 dark:hover:text-white',
      )}
    >
      <Star className="size-4" fill={active ? 'currentColor' : 'none'} aria-hidden />
      {active ? 'Favorit' : 'Simpan ke favorit'}
    </button>
  )
}

interface Props {
  content: ToolPageContent
  /** Form dan hasil kalkulator. */
  children: ReactNode
}

/**
 * Template halaman tools, dipakai ulang oleh semua tools:
 * SEO → breadcrumb → judul → kalkulator → cara pakai → contoh → penjelasan → FAQ → tools terkait.
 */
export function ToolPageLayout({ content, children }: Props) {
  const tool = TOOL_MAP[content.slug]
  const category = CATEGORY_MAP[tool.category]
  const Icon = category.icon
  const path = toolPath(tool)

  // Catat ke "Terakhir dipakai" di homepage.
  useEffect(() => addRecentTool(tool.slug), [tool.slug])

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: tool.name,
      description: content.seoDescription,
      url: absoluteUrl(path),
      inLanguage: 'id-ID',
      applicationCategory: APP_CATEGORY[tool.category],
      operatingSystem: 'Semua (berjalan di browser)',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' },
      publisher: { '@type': 'Organization', name: SITE.name, url: absoluteUrl('/') },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: category.name, item: absoluteUrl(category.slug) },
        { '@type': 'ListItem', position: 3, name: tool.name, item: absoluteUrl(path) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ]

  return (
    <>
      <Seo title={content.seoTitle} description={content.seoDescription} path={path} jsonLd={jsonLd} />

      <div className="border-b border-slate-200/70 bg-surface dark:border-slate-800 dark:bg-slate-950/30">
        <Container className="pt-6 pb-8 sm:pt-8 sm:pb-10">
          <Breadcrumbs
            items={[
              { name: 'Beranda', path: '/' },
              { name: category.name, path: category.slug },
              { name: tool.name },
            ]}
          />
          <div className="flex items-start gap-4">
            <div className="icon-tile size-12 sm:size-14">
              <Icon className="size-6 sm:size-7" aria-hidden />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl dark:text-white">{tool.name}</h1>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {content.intro}
              </p>
              <div className="mt-4">
                <FavoriteToggle slug={tool.slug} name={tool.name} />
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-6 sm:py-10">
        <div className="card p-4 sm:p-6">{children}</div>

        <div className="mt-14 max-w-3xl space-y-14">
          <HowToSection steps={content.howTo} />
          <ExamplesSection examples={content.examples} />
          {content.about && <AboutSection about={content.about} />}
          <FaqSection faqs={content.faqs} />
        </div>

        <div className="mt-14">
          <RelatedToolsSection slugs={content.related} />
        </div>
      </Container>
    </>
  )
}
