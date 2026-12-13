import { cn } from '@/lib/cn'
import { ChevronDown } from 'lucide-react'
import { TOOL_MAP, type Tool } from '@/data/tools'
import type { ToolPageContent, ToolTable } from '@/tools/types'
import { ToolGrid } from '@/components/tools/ToolGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'

const h2Class = 'text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl dark:text-white'

export function HowToSection({ steps }: { steps: string[] }) {
  return (
    <section aria-labelledby="cara-pakai">
      <h2 id="cara-pakai" className={h2Class}>
        Cara menggunakan
      </h2>
      <ol className="mt-5 space-y-3">
        {steps.map((step, i) => (
          <li key={step} className="flex gap-3.5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white dark:bg-white dark:text-navy">
              {i + 1}
            </span>
            <p className="pt-0.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function ExamplesSection({ examples }: { examples: ToolPageContent['examples'] }) {
  return (
    <section aria-labelledby="contoh">
      <h2 id="contoh" className={h2Class}>
        Contoh perhitungan
      </h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {examples.map((ex) => (
          <article key={ex.title} className="card p-5">
            <h3 className="font-semibold text-ink dark:text-white">{ex.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{ex.description}</p>
            <dl className="mt-4 space-y-2 border-t border-slate-200/80 pt-3 dark:border-white/[0.07]">
              {ex.rows.map((r) => (
                <div key={r.label} className="flex items-baseline justify-between gap-3 text-sm">
                  <dt className="text-slate-600 dark:text-slate-300">{r.label}</dt>
                  <dd
                    className={cn(
                      r.strong
                        ? 'text-right font-bold text-navy tabular-nums dark:text-white'
                        : 'text-right font-medium text-ink tabular-nums dark:text-slate-100',
                      r.code && 'min-w-0 font-mono [overflow-wrap:anywhere]',
                    )}
                  >
                    {r.value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  )
}

export function AboutSection({ about }: { about: NonNullable<ToolPageContent['about']> }) {
  return (
    <section aria-labelledby="penjelasan">
      <h2 id="penjelasan" className={h2Class}>
        {about.title}
      </h2>
      {about.formula && (
        <div className="mt-5 space-y-1.5 rounded-2xl border border-slate-200/90 bg-surface p-4 font-medium text-ink sm:p-5 dark:border-white/[0.07] dark:bg-night-raised dark:text-white">
          {about.formula.map((f) => (
            <p key={f} className="text-[15px]">
              {f}
            </p>
          ))}
        </div>
      )}
      <div className="prose-dt mt-5">
        {about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {about.table && <InfoTable table={about.table} />}
    </section>
  )
}

/** Tabel penjelasan (misalnya faktor konversi). Digulir di dalam kotak jika terlalu lebar untuk HP kecil. */
function InfoTable({ table }: { table: ToolTable }) {
  return (
    <div
      role="region"
      aria-label={table.caption}
      tabIndex={0}
      className="mt-5 overflow-x-auto rounded-2xl border border-slate-200/90 outline-none focus-visible:ring-4 focus-visible:ring-primary/15 dark:border-white/[0.07]"
    >
      <table className="w-full text-left text-sm">
        <caption className="bg-surface px-3 pt-3.5 sm:px-4 pb-2 text-left font-semibold text-ink dark:bg-night-raised dark:text-white">
          {table.caption}
        </caption>
        <thead className="bg-surface dark:bg-night-raised">
          <tr>
            {table.headers.map((h) => (
              <th key={h} scope="col" className="px-3 py-2.5 font-semibold text-slate-600 sm:px-4 dark:text-slate-300">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200/80 bg-white dark:divide-white/[0.07] dark:bg-night-card">
          {table.rows.map((row) => (
            <tr key={row.join('|')}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-3 py-2.5 font-medium text-ink sm:px-4 dark:text-white">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="px-3 py-2.5 text-slate-600 tabular-nums sm:px-4 dark:text-slate-300">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function FaqSection({ faqs }: { faqs: ToolPageContent['faqs'] }) {
  return (
    <section aria-labelledby="faq">
      <h2 id="faq" className={h2Class}>
        Pertanyaan yang sering diajukan
      </h2>
      <div className="mt-5 divide-y divide-slate-200/80 rounded-2xl border border-slate-200/90 bg-white dark:divide-white/[0.07] dark:border-white/[0.07] dark:bg-night-card">
        {faqs.map((f) => (
          <details key={f.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-ink marker:hidden dark:text-white [&::-webkit-details-marker]:hidden">
              <h3 className="text-[15px] leading-snug">{f.question}</h3>
              <ChevronDown
                className="size-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <p className="px-5 pb-5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function RelatedToolsSection({ slugs }: { slugs: string[] }) {
  const tools = slugs.map((s) => TOOL_MAP[s]).filter((t): t is Tool => Boolean(t))
  if (tools.length === 0) return null
  return (
    <section aria-labelledby="terkait">
      <SectionHeading id="terkait" title="Tools terkait" />
      <ToolGrid tools={tools} />
    </section>
  )
}
