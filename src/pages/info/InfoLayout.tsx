import type { ReactNode } from 'react'
import { Seo } from '@/components/seo/Seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Container } from '@/components/ui/Container'

interface Props {
  title: string
  description: string
  path: string
  children: ReactNode
}

export function InfoLayout({ title, description, path, children }: Props) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <Container className="max-w-3xl py-8 sm:py-12">
        <Breadcrumbs items={[{ name: 'Beranda', path: '/' }, { name: title }]} />
        <h1 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl dark:text-white">{title}</h1>
        <div className="prose-dt mt-6">{children}</div>
      </Container>
    </>
  )
}

/** Penanda isi yang masih perlu dilengkapi pemilik website. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md bg-amber-50 px-1.5 py-0.5 font-medium text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
      {children}
    </span>
  )
}
