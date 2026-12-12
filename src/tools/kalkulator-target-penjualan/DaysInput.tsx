import { Field, fieldA11y } from '@/components/tool-page/form/Field'
import { adornmentClass, inputClass } from '@/components/tool-page/form/inputStyles'

interface Props {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  hint?: string
  error?: string
  placeholder?: string
}

/**
 * Input jumlah hari. Koma dan titik tidak dibuang diam-diam agar angka desimal
 * seperti "2,5" bisa ditolak dengan pesan yang jelas (bukan berubah menjadi 25).
 */
export function DaysInput({ id, label, value, onChange, hint, error, placeholder = '0' }: Props) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        <input
          {...fieldA11y(id, error, hint)}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          enterKeyHint="done"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^\d.,-]/g, ''))}
          className={inputClass(!!error, 'pr-16 pl-4')}
        />
        <span className={`${adornmentClass} right-4`} aria-hidden>
          hari
        </span>
      </div>
    </Field>
  )
}
