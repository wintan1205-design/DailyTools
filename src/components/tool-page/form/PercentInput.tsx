import { cn } from '@/lib/cn'
import { Field, fieldA11y } from './Field'
import { adornmentClass, inputClass } from './inputStyles'

interface Props {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  hint?: string
  error?: string
  placeholder?: string
  /** Pilihan cepat, misalnya [10, 20, 50]. */
  presets?: number[]
  /**
   * Jarak dalam tombol pilihan cepat lebih rapat di HP. Untuk 5 pilihan cepat
   * (Kalkulator Diskon & Persentase) agar teks "20%" tidak terpotong di layar 320px.
   */
  compactPresets?: boolean
}

/** Input persentase. Menerima koma atau titik sebagai desimal (12,5 atau 12.5). */
export function PercentInput({ id, label, value, onChange, hint, error, placeholder = '0', presets, compactPresets }: Props) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        <input
          {...fieldA11y(id, error, hint)}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          enterKeyHint="done"
          placeholder={placeholder}
          value={value}
          // Hanya izinkan karakter angka, koma, titik, dan minus (minus ditolak oleh validasi dengan pesan jelas).
          onChange={(e) => onChange(e.target.value.replace(/[^\d.,-]/g, ''))}
          className={inputClass(!!error, 'pr-10 pl-4')}
        />
        <span className={`${adornmentClass} right-4`} aria-hidden>
          %
        </span>
      </div>
      {presets && presets.length > 0 && (
        <div className="mt-2.5 flex gap-2" role="group" aria-label={`Pilihan cepat ${label.toLowerCase()}`}>
          {presets.map((p) => {
            const text = String(p).replace('.', ',')
            const active = value === text
            return (
              <button
                key={p}
                type="button"
                onClick={() => onChange(text)}
                aria-pressed={active}
                className={cn(
                  active
                    ? 'h-10 min-w-0 flex-1 sm:flex-none sm:min-w-14 rounded-lg border border-navy bg-navy text-sm font-semibold text-white dark:border-white dark:bg-white dark:text-navy'
                    : 'h-10 min-w-0 flex-1 sm:flex-none sm:min-w-14 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-ink dark:border-white/10 dark:bg-night-raised dark:text-slate-300 dark:hover:text-white',
                  compactPresets ? 'px-1 sm:px-3' : 'px-3',
                )}
              >
                {text}%
              </button>
            )
          })}
        </div>
      )}
    </Field>
  )
}
