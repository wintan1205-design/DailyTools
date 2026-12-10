import { Head } from 'vite-react-ssg'
import { absoluteUrl, SITE } from '@/config/site'

interface SeoProps {
  /** Judul halaman tanpa nama brand. Kosongkan untuk homepage. */
  title?: string
  description: string
  /** Path halaman, contoh: '/finance'. */
  path: string
  /** Data terstruktur (JSON-LD) untuk mesin pencari. */
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>
  noindex?: boolean
}

/**
 * Mengatur <title>, meta description, canonical, Open Graph, dan Twitter card.
 * Semua tag ini ikut masuk ke HTML hasil prerender, jadi terbaca mesin pencari.
 */
export function Seo({ title, description, path, jsonLd, noindex }: SeoProps) {
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} — ${SITE.tagline}`
  const url = absoluteUrl(path)
  const image = absoluteUrl(SITE.ogImage)

  return (
    <Head>
      <html lang={SITE.lang} />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex, follow" /> : <link rel="canonical" href={url} />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content={SITE.locale} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${SITE.name} — ${SITE.tagline}`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Head>
  )
}
