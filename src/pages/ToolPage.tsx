import type { ToolPageDefinition } from '@/tools/types'
import { ToolPageLayout } from '@/components/tool-page/ToolPageLayout'

/** Halaman satu tools: template bersama + kalkulator milik tools tersebut. */
export function ToolPage({ page }: { page: ToolPageDefinition }) {
  const { content, Component } = page
  return (
    <ToolPageLayout content={content}>
      <Component />
    </ToolPageLayout>
  )
}
