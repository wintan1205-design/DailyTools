import type { RouteRecord } from 'vite-react-ssg'
import { Layout } from '@/components/layout/Layout'
import { CATEGORIES } from '@/data/categories'
import { AllToolsPage } from '@/pages/AllToolsPage'
import { CategoryPage } from '@/pages/CategoryPage'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { AboutPage } from '@/pages/info/AboutPage'
import { ContactPage } from '@/pages/info/ContactPage'
import { DisclaimerPage } from '@/pages/info/DisclaimerPage'
import { PrivacyPage } from '@/pages/info/PrivacyPage'
import { TermsPage } from '@/pages/info/TermsPage'
import { ToolPage } from '@/pages/ToolPage'
import { TOOL_PAGES } from '@/tools/registry'

/**
 * Semua halaman website. Setiap route di sini otomatis dibuat menjadi file HTML
 * saat build (prerender), lengkap dengan judul dan meta tag masing-masing.
 * Halaman tools diambil otomatis dari src/tools/registry.ts.
 */
export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    entry: 'src/components/layout/Layout.tsx',
    children: [
      { index: true, element: <HomePage /> },
      ...CATEGORIES.map((c) => ({ path: c.slug.slice(1), element: <CategoryPage id={c.id} /> })),
      { path: 'semua-tools', element: <AllToolsPage /> },
      ...TOOL_PAGES.map((page) => ({ path: page.content.slug, element: <ToolPage page={page} /> })),
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'privacy-policy', element: <PrivacyPage /> },
      { path: 'terms-of-service', element: <TermsPage /> },
      { path: 'disclaimer', element: <DisclaimerPage /> },
      // Dibuat sebagai 404.html untuk alamat yang tidak dikenal.
      { path: '*', element: <NotFoundPage />, getStaticPaths: () => ['404'] },
    ],
  },
]
