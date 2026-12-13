import { UnitConverterTool } from '@/components/tool-page/UnitConverterTool'
import { areaConverter } from './calc'

export function AreaConverter() {
  return (
    <UnitConverterTool
      converter={areaConverter}
      idPrefix="luas"
      path="/konversi-luas"
      toolName="Konversi Luas"
      valueLabel="Nilai luas"
      hint="Tidak boleh negatif, maksimal 1 triliun. Desimal pakai koma, contoh: 0,5."
      placeholder="Contoh: 2"
      defaultFrom="ha"
      defaultTo="m2"
      popular={['ha', 'a', 'm2', 'km2', 'ac', 'ft2']}
    />
  )
}
