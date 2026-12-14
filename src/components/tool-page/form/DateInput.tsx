import { Field, fieldA11y } from './Field'
import { inputClass } from './inputStyles'

interface Props {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  /** 'date' = pemilih tanggal (YYYY-MM-DD), 'time' = pemilih jam (HH:MM). */
  type?: 'date' | 'time'
  hint?: string
  error?: string
  min?: string
  max?: string
}

/**
 * Pemilih tanggal atau jam bawaan browser (di iPhone muncul roda/kalender iOS).
 * min-w-0 + appearance-none: di Safari iOS input tanggal punya lebar minimum sendiri
 * yang bisa membuat layar 320px bergeser ke samping. Teks rata kiri seperti input lain.
 * max-w-full + box-border: input tanggal/jam tidak boleh melebar keluar panel di Safari iOS (320px & 375px).
 */
export function DateInput({ id, label, value, onChange, type = 'date', hint, error, min, max }: Props) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <input
        {...fieldA11y(id, error, hint)}
        type={type}
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass(
          !!error,
          'box-border block max-w-full min-w-0 appearance-none px-4 text-left [&::-webkit-date-and-time-value]:text-left [color-scheme:light] dark:[color-scheme:dark]',
        )}
      />
    </Field>
  )
}
