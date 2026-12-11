import { absoluteUrl } from '@/config/site'
import { CATEGORIES, getCategory, type CategoryId } from '@/data/categories'
import { getToolsByCategory, isToolAvailable, toolPath } from '@/data/tools'
import { Seo } from '@/components/seo/Seo'
import { CategoryCard } from '@/components/tools/CategoryCard'
import { ToolGrid } from '@/components/tools/ToolGrid'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function CategoryPage({ id }: { id: CategoryId }) {
  const category = getCategory(id)
  const tools = getToolsByCategory(id)
  const Icon = category.icon
  const others = CATEGORIES.filter((c) => c.id !== id)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: category.seoTitle,
      description: category.seoDescription,
      url: absoluteUrl(category.slug),
      inLanguage: 'id-ID',
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: tools.length,
        itemListElement: tools.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: t.name,
          ...(isToolAvailable(t) ? { url: absoluteUrl(toolPath(t)) } : {}),
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: category.name, item: absoluteUrl(category.slug) },
      ],
    },
  ]

  return (
    <>
      <Seo title={category.seoTitle} description={category.seoDescription} path={category.slug} jsonLd={jsonLd} />
      <div className="border-b border-slate-200/70 bg-surface dark:border-slate-800 dark:bg-slate-950/30">
        <Container className="py-8 sm:py-12">
          <Breadcrumbs items={[{ name: 'Beranda', path: '/' }, { name: category.name }]} />
          <div className="flex items-start gap-4">
            <div className="icon-tile size-12 sm:size-14">
              <Icon className="size-6 sm:size-7" aria-hidden />
            </div>
            <div className="min-w-0">
              <h1 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl dark:text-white">{category.name}</h1>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {category.intro}
              </p>
              <p className="mt-3 text-sm font-medium text-primary dark:text-blue-400">{tools.length} tools</p>
            </div>
          </div>
        </Container>
      </div>

      <Container className="mt-8">
        <h2 className="sr-only">Daftar tools {category.name}</h2>
        <ToolGrid tools={tools} showCategory={false} anchorIds />

        <section aria-labelledby="about-cat" className="mt-14 max-w-3xl">
          <h2 id="about-cat" className="text-lg font-semibold tracking-tight text-ink sm:text-xl dark:text-white">
            Tentang kategori {category.name}
          </h2>
          <div className="prose-dt mt-3">
            {category.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="other-cat" className="mt-12">
          <SectionHeading id="other-cat" title="Kategori lainnya" />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <li key={c.id}>
                <CategoryCard category={c} />
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  )
}
