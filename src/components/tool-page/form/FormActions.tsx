import { Calculator, RotateCcw } from 'lucide-react'
import { Button } from './Button'

interface Props {
  submitLabel?: string
  onReset: () => void
}

/** Tombol Hitung (submit form) dan Reset. */
export function FormActions({ submitLabel = 'Hitung', onReset }: Props) {
  return (
    <div className="flex gap-3 pt-1">
      <Button type="submit" className="flex-1">
        <Calculator className="size-[18px]" aria-hidden />
        {submitLabel}
      </Button>
      <Button variant="secondary" onClick={onReset} aria-label="Reset semua isian">
        <RotateCcw className="size-[18px]" aria-hidden />
        Reset
      </Button>
    </div>
  )
}
