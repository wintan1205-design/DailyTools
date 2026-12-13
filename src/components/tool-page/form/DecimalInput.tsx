import { Field, fieldA11y } from './Field'
import { adornmentClass, inputClass } from './inputStyles'

interface Props {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  /** Satuan di sisi kanan, misalnya "gram" atau "ml". */
  unit: string
  hint?: string
  error?: string
  placeholder?: string
}

/**
 * Input angka yang boleh desimal (koma) dan boleh memakai titik ribuan,
 * misalnya isi kemasan 0,5 liter atau 1.000 gram.
 * Hanya angka, koma, titik, dan minus yang diterima (minus ditolak validasi dengan pesan jelas).
 */
export function DecimalInput({ id, label, value, onChange, unit, hint, error, placeholder = '0' }: Props) {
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
