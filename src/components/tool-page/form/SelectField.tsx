import { ChevronDown } from 'lucide-react'
import { Field, fieldA11y } from './Field'
import { inputClass } from './inputStyles'

interface Props {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  /** Teks pilihan kosong di paling atas, misalnya "Pilih nilai". */
  placeholder?: string
  hint?: string
  error?: string
}

/** Pilihan dari daftar (select bawaan browser, nyaman di iPhone). */
export function SelectField({ id, label, value, onChange, options, placeholder, hint, error }: Props) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        <select
          {...fieldA11y(id, error, hint)}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass(!!error, 'appearance-none pr-9 pl-3')}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-500 dark:text-slate-400"
          aria-hidden
        />
      </div>
    </Field>
  )
}
