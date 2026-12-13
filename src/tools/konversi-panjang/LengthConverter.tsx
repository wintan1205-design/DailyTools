import { UnitConverterTool } from '@/components/tool-page/UnitConverterTool'
import { lengthConverter } from './calc'

export function LengthConverter() {
  return (
    <UnitConverterTool
      converter={lengthConverter}
      idPrefix="panjang"
      path="/konversi-panjang"
      toolName="Konversi Panjang"
      valueLabel="Nilai panjang"
      hint="Tidak boleh negatif, maksimal 1 triliun. Desimal pakai koma, contoh: 2,5."
      placeholder="Contoh: 5"
      defaultFrom="km"
      defaultTo="m"
      popular={['km', 'm', 'cm', 'mm', 'mi', 'ft', 'in']}
    />
  )
}
