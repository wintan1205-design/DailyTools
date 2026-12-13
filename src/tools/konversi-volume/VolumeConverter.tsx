import { UnitConverterTool } from '@/components/tool-page/UnitConverterTool'
import { volumeConverter } from './calc'

export function VolumeConverter() {
  return (
    <UnitConverterTool
      converter={volumeConverter}
      idPrefix="volume"
      path="/konversi-volume"
      toolName="Konversi Volume"
      valueLabel="Nilai volume"
      hint="Tidak boleh negatif, maksimal 1 triliun. Desimal pakai koma, contoh: 2,5."
      placeholder="Contoh: 2,5"
      defaultFrom="l"
      defaultTo="ml"
      popular={['m3', 'l', 'ml', 'galus', 'cup', 'sdm']}
    />
  )
}
