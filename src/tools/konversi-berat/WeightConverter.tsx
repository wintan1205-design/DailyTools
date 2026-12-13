import { UnitConverterTool } from '@/components/tool-page/UnitConverterTool'
import { weightConverter } from './calc'

export function WeightConverter() {
  return (
    <UnitConverterTool
      converter={weightConverter}
      idPrefix="berat"
      path="/konversi-berat"
      toolName="Konversi Berat"
      valueLabel="Nilai berat"
      hint="Tidak boleh negatif, maksimal 1 triliun. Desimal pakai koma, contoh: 2,5."
      placeholder="Contoh: 2,5"
      defaultFrom="kg"
      defaultTo="g"
      popular={['t', 'kg', 'ons', 'g', 'lb', 'oz']}
    />
  )
}
