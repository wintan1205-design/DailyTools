import { absoluteUrl } from '@/config/site'
import { isToolAvailable, toolPath, TOOLS } from '@/data/tools'
import { Seo } from '@/components/seo/Seo'
import { AllToolsBrowser } from '@/components/tools/AllToolsBrowser'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Container } from '@/components/ui/Container'

export const ALL_TOOLS_PATH = '/semua-tools'

/** Halaman berisi seluruh 50 tools, dipisah dari homepage agar homepage tetap ringkas. */
export function AllToolsPage() {
  const title = 'Semua Tools Online Gratis'
  const description = `Daftar lengkap ${TOOLS.length} alat bantu online gratis DailyToolsID: kalkulator keuangan, bisnis, pendidikan, teks, digital, konversi satuan, dan gaya hidup.`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      description,
      url: absoluteUrl(ALL_TOOLS_PATH),
      inLanguage: 'id-ID',
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: TOOLS.length,
        itemListElement: TOOLS.map((t, i) => ({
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
        { '@type': 'ListItem', position: 2, name: 'Semua Tools', item: absoluteUrl(ALL_TOOLS_PATH) },
      ],
    },
  ]

  return (
    <>
      <Seo title={title} description={description} path={ALL_TOOLS_PATH} jsonLd={jsonLd} />
      <div className="border-b border-slate-200/70 bg-surface dark:border-slate-800 dark:bg-slate-950/30">
        <Container className="py-8 sm:py-12">
          <Breadcrumbs items={[{ name: 'Beranda', path: '/' }, { name: 'Semua Tools' }]} />
          <h1 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl dark:text-white">Semua Tools</h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Semua {TOOLS.length} alat bantu DailyToolsID dalam 7 kategori. Pilih kategori untuk menyaring daftar, atau
            ketuk ikon bintang untuk menyimpan tools favoritmu.
          </p>
        </Container>
      </div>
      <Container className="mt-8">
        <h2 className="sr-only">Daftar tools</h2>
        <AllToolsBrowser />
      </Container>
    </>
  )
}
