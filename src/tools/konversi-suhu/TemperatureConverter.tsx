import { UnitConverterTool } from '@/components/tool-page/UnitConverterTool'
import { formatUnitNumber, type UnitDef } from '@/lib/units'
import { temperatureConverter, type TemperatureUnitId } from './calc'

/** Rumus yang dipakai, ditulis dengan angka pengguna agar mudah diikuti. */
function explainTemperature(
  value: number,
  from: UnitDef<TemperatureUnitId>,
  to: UnitDef<TemperatureUnitId>,
  result: number,
): string {
  const v = formatUnitNumber(value)
  const r = `${formatUnitNumber(result)} ${to.symbol}`
  const toC: Record<TemperatureUnitId, string> = {
    c: '',
    f: `(${v} − 32) × 5/9`,
    k: `${v} − 273,15`,
    r: `${v} × 5/4`,
  }
  const c = formatUnitNumber(temperatureConverter.convert(value, from.id, 'c'))
  if (to.id === 'c') return `Rumus: °C = ${toC[from.id]} = ${r}.`
  const fromC: Record<Exclude<TemperatureUnitId, 'c'>, string> = {
    f: `(${c} × 9/5) + 32`,
    k: `${c} + 273,15`,
    r: `${c} × 4/5`,
  }
  const step2 = `${to.symbol} = ${fromC[to.id]} = ${r}.`
  if (from.id === 'c') return `Rumus: ${step2}`
  return `Langkah 1, ubah ke Celsius: ${toC[from.id]} = ${c} °C. Langkah 2: ${step2}`
}

export function TemperatureConverter() {
  return (
    <UnitConverterTool
      converter={temperatureConverter}
      idPrefix="suhu"
      path="/konversi-suhu"
      toolName="Konversi Suhu"
      valueLabel="Nilai suhu"
      hint="Boleh negatif (contoh: -10), tetapi tidak di bawah nol mutlak. Desimal pakai koma, contoh: 36,5."
      placeholder="Contoh: 100"
      defaultFrom="c"
      defaultTo="f"
      popular={['c', 'f', 'k', 'r']}
      explain={explainTemperature}
    />
  )
}
