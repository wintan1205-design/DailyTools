import { Field, fieldA11y } from './Field'
import { adornmentClass, inputClass } from './inputStyles'

interface Props {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  /** Satuan pendek di kanan, misalnya "SKS" atau "%". Kosongkan untuk teks biasa. */
  unit?: string
  /** 'decimal' = angka boleh koma, 'numeric' = bilangan bulat, 'text' = teks bebas. */
  mode: 'decimal' | 'numeric' | 'text'
  hint?: string
  error?: string
  placeholder?: string
  maxLength?: number
}

/**
 * Input ringkas untuk baris dinamis (semester, mata kuliah, komponen nilai).
 * Jarak dalam lebih kecil dari MoneyInput/IntegerInput agar dua kolom
 * tetap muat berdampingan di iPhone SE 320px.
 */
export function CompactInput({ id, label, value, onChange, unit, mode, hint, error, placeholder, maxLength }: Props) {
  const numeric = mode !== 'text'
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        <input
          {...fieldA11y(id, error, hint)}
          type="text"
          inputMode={mode === 'text' ? 'text' : mode}
          autoComplete="off"
          enterKeyHint={numeric ? 'done' : 'next'}
          placeholder={placeholder}
          value={value}
          maxLength={maxLength}
          // Angka: hanya angka, koma, titik, dan minus (minus ditolak validasi dengan pesan jelas).
          onChange={(e) => onChange(numeric ? e.target.value.replace(/[^\d.,-]/g, '') : e.target.value)}
          className={inputClass(!!error, unit ? 'pr-12 pl-3' : 'px-3')}
        />
        {unit && (
          <span className={`${adornmentClass} right-3 text-sm`} aria-hidden>
            {unit}
          </span>
        )}
      </div>
    </Field>
  )
}
