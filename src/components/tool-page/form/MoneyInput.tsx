import { useLayoutEffect, useRef, useState, type ChangeEvent } from 'react'
import { formatRupiahTyping } from '@/lib/format'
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
}

/**
 * Input nominal Rupiah. Titik ribuan ditambahkan otomatis saat mengetik
 * (1500000 → 1.500.000) dan posisi kursor tetap di tempat yang benar.
 */
export function MoneyInput({ id, label, value, onChange, hint, error, placeholder = '0' }: Props) {
  const ref = useRef<HTMLInputElement>(null)
  // Jumlah digit di kiri kursor, dipakai untuk mengembalikan posisi kursor setelah diformat.
  const [caretDigits, setCaretDigits] = useState<number | null>(null)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value
    const caret = e.target.selectionStart ?? raw.length
    setCaretDigits(raw.slice(0, caret).replace(/\D/g, '').length)
    onChange(formatRupiahTyping(raw))
  }

  useLayoutEffect(() => {
    const el = ref.current
    if (caretDigits === null || !el || document.activeElement !== el) return
    let pos = 0
    let seen = 0
    while (pos < value.length && seen < caretDigits) {
      if (/\d/.test(value[pos])) seen++
      pos++
    }
    el.setSelectionRange(pos, pos)
  }, [value, caretDigits])

  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        <span className={`${adornmentClass} left-4`} aria-hidden>
          Rp
        </span>
        <input
          ref={ref}
          {...fieldA11y(id, error, hint)}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          enterKeyHint="done"
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          className={inputClass(!!error, 'pr-4 pl-12')}
        />
      </div>
    </Field>
  )
}
