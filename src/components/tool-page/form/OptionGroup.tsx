import { cn } from '@/lib/cn'

export interface Option<T extends string> {
  value: T
  label: string
  /** Keterangan kecil di bawah label (opsional). */
  description?: string
}

interface Props<T extends string> {
  /** Nama unik grup radio. */
  name: string
  legend: string
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
  hint?: string
  /** Jarak dalam lebih rapat dan label tidak terpotong, untuk 3 pilihan berlabel panjang di layar 320px. */
  compact?: boolean
}

/**
 * Pilihan satu dari beberapa opsi (radio) dalam bentuk tombol berdampingan,
 * misalnya metode Flat / Efektif atau satuan Bulan / Tahun.
 * Gaya mengikuti pemilih mode di Kalkulator Persentase.
 */
export function OptionGroup<T extends string>({ name, legend, value, options, onChange, hint, compact }: Props<T>) {
  return (
    <fieldset>
      <legend className="mb-1.5 block text-sm font-semibold text-ink dark:text-slate-100">{legend}</legend>
      <div className={cn('grid gap-2', options.length === 3 ? 'grid-cols-3' : 'grid-cols-2')}>
        {options.map((o) => {
          const active = o.value === value
          return (
            <label
              key={o.value}
              className={cn(
                'flex min-h-12 cursor-pointer flex-col justify-center rounded-xl border py-2 text-center transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/15',
                compact ? 'px-1.5' : 'px-3',
                active
                  ? 'border-navy bg-navy text-white dark:border-white dark:bg-white dark:text-navy'
                  : 'border-slate-200 bg-white text-ink hover:border-slate-300 dark:border-white/10 dark:bg-night-raised dark:text-slate-100',
              )}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={active}
                onChange={() => onChange(o.value)}
                className="sr-only"
              />
              <span className={cn('font-semibold', compact ? 'text-sm whitespace-nowrap' : 'text-[15px]')}>{o.label}</span>
              {o.description && (
                <span
                  className={cn(
                    'mt-0.5 text-xs leading-snug',
                    active ? 'text-white/80 dark:text-navy/70' : 'text-slate-500 dark:text-slate-400',
                  )}
                >
                  {o.description}
                </span>
              )}
            </label>
          )
        })}
      </div>
      {hint && <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{hint}</p>}
    </fieldset>
  )
}
