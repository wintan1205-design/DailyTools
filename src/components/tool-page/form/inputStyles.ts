import { cn } from '@/lib/cn'

/** Gaya input bersama. Ukuran teks 16px agar iPhone tidak memperbesar layar saat mengetik. */
export const inputClass = (hasError?: boolean, extra?: string) =>
  cn(
    'h-12 w-full rounded-xl border bg-white text-base text-ink tabular-nums shadow-card outline-none transition-colors placeholder:text-slate-400',
    'focus:border-primary focus:ring-4 focus:ring-primary/15 dark:bg-night-raised dark:text-white dark:placeholder:text-slate-500',
    hasError
      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/15 dark:border-red-400'
      : 'border-slate-300 dark:border-white/10',
    extra,
  )

export const adornmentClass =
  'pointer-events-none absolute top-1/2 -translate-y-1/2 text-[15px] font-medium text-slate-500 dark:text-slate-400'
