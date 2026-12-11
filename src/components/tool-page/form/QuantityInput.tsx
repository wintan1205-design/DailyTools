import { useLayoutEffect, useRef, useState, type ChangeEvent } from 'react'
import { formatRupiahTyping } from '@/lib/format'
import { Field, fieldA11y } from './Field'
import { adornmentClass, inputClass } from './inputStyles'

interface Props {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  /** Satuan di sisi kanan, misalnya "unit" atau "pcs". */
  unit?: string
  hint?: string
  error?: string
  placeholder?: string
}

/**
 * Input jumlah berupa bilangan bulat, misalnya jumlah produk.
 * Sama seperti input Rupiah: hanya angka, titik ribuan otomatis (1000 → 1.000),
 * dan posisi kursor tetap di tempat yang benar.
 */
export function QuantityInput({ id, label, value, onChange, unit = 'unit', hint, error, placeholder = '0' }: Props) {
  const ref = useRef<HTMLInputElement>(null)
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
          className={inputClass(!!error, 'pr-16 pl-4')}
        />
        <span className={`${adornmentClass} right-4`} aria-hidden>
          {unit}
        </span>
      </div>
    </Field>
  )
}
