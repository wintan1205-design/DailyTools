import { UnitConverterTool } from '@/components/tool-page/UnitConverterTool'
import { speedConverter } from './calc'

export function SpeedConverter() {
  return (
    <UnitConverterTool
      converter={speedConverter}
      idPrefix="kecepatan"
      path="/konversi-kecepatan"
      toolName="Konversi Kecepatan"
      valueLabel="Nilai kecepatan"
      hint="Tidak boleh negatif, maksimal 1 triliun. Desimal pakai koma, contoh: 12,5."
      placeholder="Contoh: 72"
      defaultFrom="kmh"
      defaultTo="ms"
      popular={['kmh', 'ms', 'mph', 'kn', 'fts']}
    />
  )
}
