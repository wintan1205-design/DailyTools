import { Calculator, RotateCcw, type LucideIcon } from 'lucide-react'
import { Button } from './Button'

interface Props {
  submitLabel?: string
  /** Ikon tombol utama. Bawaan: kalkulator. Tools teks memakai ikon yang sesuai aksinya. */
  submitIcon?: LucideIcon
  onReset: () => void
}

/** Tombol Hitung (submit form) dan Reset. */
export function FormActions({ submitLabel = 'Hitung', submitIcon: SubmitIcon = Calculator, onReset }: Props) {
  return (
    <div className="flex gap-3 pt-1">
      {/* Lebar tombol tetap mengisi sisa ruang (flex-1). Jarak dalam rapat + nowrap agar label tools teks
          seperti "Balik teks" tetap satu baris di iPhone SE 320px. Tampilan tombol "Hitung" tidak berubah. */}
      <Button type="submit" className="min-w-0 flex-1 gap-1.5 px-3 whitespace-nowrap">
        <SubmitIcon className="size-[18px] shrink-0" aria-hidden />
        {submitLabel}
      </Button>
      <Button variant="secondary" onClick={onReset} aria-label="Reset semua isian">
        <RotateCcw className="size-[18px]" aria-hidden />
        Reset
      </Button>
    </div>
  )
}
