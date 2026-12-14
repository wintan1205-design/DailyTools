/**
 * Informasi dasar website.
 * Catatan: data kontak dan identitas pemilik sengaja masih placeholder.
 * Ganti nilainya setelah informasi resmi tersedia. Jangan mengarang.
 */
export const SITE = {
  name: 'SakuKira',
  tagline: '50+ Alat Praktis Harian',
  /** Judul homepage di Google dan saat dibagikan: memuat kata kunci bahasa Indonesia. */
  homeTitle: 'SakuKira — 50+ Alat Praktis Harian, Kalkulator Online Gratis',
  description:
    'Kumpulan alat bantu online gratis untuk menghitung, mengonversi, dan menyelesaikan kebutuhan sehari-hari. Tanpa daftar akun, langsung dari browser.',
  url: __SITE_URL__,
  locale: 'id_ID',
  lang: 'id',
  ogImage: '/og-image.png',
  themeColor: '#FAF7F2',
  // Placeholder: isi setelah informasi resmi tersedia.
  contactEmail: '[email kontak belum tersedia]',
  ownerName: '[nama pengelola belum tersedia]',
  lastUpdated: '[tanggal pembaruan]',
} as const

/** Membuat URL absolut dari path, dipakai untuk canonical, OG, dan sitemap. */
export function absoluteUrl(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${SITE.url}${clean === '/' ? '/' : clean}`
}
