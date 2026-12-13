import { cn } from '@/lib/cn'
import { Field, fieldA11y } from './Field'
import { inputClass } from './inputStyles'

interface Props {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  hint?: string
  error?: string
  placeholder?: string
  rows?: number
  /** true untuk daftar angka (huruf rata lebar), false untuk teks biasa. */
  numeric?: boolean
}

/** Kolom teks panjang (banyak baris). Ukuran huruf 16px agar iPhone tidak memperbesar layar. */
export function TextAreaField({ id, label, value, onChange, hint, error, placeholder, rows = 6, numeric }: Props) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <textarea
        {...fieldA11y(id, error, hint)}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        autoComplete="off"
        spellCheck={!numeric}
        inputMode={numeric ? 'decimal' : 'text'}
        className={cn(inputClass(!!error, 'block h-auto min-h-36 resize-y px-4 py-3 leading-relaxed'))}
      />
    </Field>
  )
}
