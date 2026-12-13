import { Field, fieldA11y } from './Field'
import { adornmentClass, inputClass } from './inputStyles'

interface Props {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  /** Satuan di sisi kanan, misalnya "bulan" atau "orang". */
  unit: string
  hint?: string
  error?: string
  placeholder?: string
}

/**
 * Input bilangan bulat kecil, misalnya tenor, jangka waktu, atau jumlah orang.
 * Koma dan titik TIDAK dibuang diam-diam, agar angka desimal seperti "2,5"
 * bisa ditolak dengan pesan yang jelas (bukan berubah menjadi 25).
 */
export function IntegerInput({ id, label, value, onChange, unit, hint, error, placeholder = '0' }: Props) {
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
          className={inputClass(!!error, 'pr-20 pl-4')}
        />
        <span className={`${adornmentClass} right-4`} aria-hidden>
          {unit}
        </span>
      </div>
    </Field>
  )
}
