import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'

interface Props {
  id: string
  label: string
  /** Keterangan kecil di bawah label (opsional). */
  description?: string
  checked: boolean
  onChange: (checked: boolean) => void
}

/**
 * Kotak centang besar yang mudah disentuh di HP (seluruh kartu bisa ditekan, tinggi minimal 48px).
 * Gaya mengikuti OptionGroup: kartu putih bergaris, kotak centang navy saat aktif.
 */
export function CheckboxField({ id, label, description, checked, onChange }: Props) {
  return (
    <label
      htmlFor={id}
      className={cn(
        'flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/15',
        checked
          ? 'border-navy bg-white dark:border-white/60 dark:bg-night-raised'
          : 'border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-night-raised',
      )}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
        aria-describedby={description ? `${id}-desc` : undefined}
      />
      <span
        aria-hidden
        className={cn(
          'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors',
          checked
            ? 'border-navy bg-navy text-white dark:border-white dark:bg-white dark:text-navy'
            : 'border-slate-300 bg-white dark:border-white/30 dark:bg-transparent',
        )}
      >
        {checked && <Check className="size-3.5" strokeWidth={3} />}
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold text-ink dark:text-slate-100">{label}</span>
        {description && (
          <span id={`${id}-desc`} className="mt-0.5 block text-sm leading-snug text-slate-500 dark:text-slate-400">
            {description}
          </span>
        )}
      </span>
    </label>
  )
}
