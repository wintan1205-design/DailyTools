import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { QuantityInput } from '@/components/tool-page/form/QuantityInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateHpp, validateHppInput, type HppErrors, type HppInput } from './calc'

const EMPTY: HppInput = { materials: '', labor: '', overhead: '', units: '' }
const FIELD_ORDER = ['materials', 'labor', 'overhead', 'units'] as const

export function HppCalculator() {
  const [input, setInput] = useState<HppInput>(EMPTY)
  const [errors, setErrors] = useState<HppErrors>({})
  // Setelah tombol Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateHppInput(input)
  const result =
    submitted && validation.ok
      ? calculateHpp(validation.materials, validation.labor, validation.overhead, validation.units)
      : null

  const update = (field: keyof HppInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateHppInput(next)
      setErrors(v.ok ? {} : v.errors)
    } else if (errors[field]) {
      setErrors({ ...errors, [field]: undefined })
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setErrors(validation.ok ? {} : validation.errors)
    if (validation.ok) {
      setRevealSignal((n) => n + 1)
    } else {
      const firstInvalid = FIELD_ORDER.find((f) => validation.errors[f])
      if (firstInvalid) document.getElementById(`hpp-${firstInvalid}`)?.focus()
    }
  }

  const onReset = () => {
    setInput(EMPTY)
    setErrors({})
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (result) {
    const hpp = formatRupiah(result.hppPerUnit)
    const total = formatRupiah(result.totalCost)
    const units = `${formatNumber(result.units, 0)} unit`
    const component = (perUnit: number, share: number) => `${formatRupiah(perUnit)} (${formatPercent(share, 1)})`
    rows = [
      { label: 'HPP per unit', value: hpp, primary: true },
      { label: 'Total biaya produksi', value: total },
      { label: 'Jumlah produk', value: units },
      { label: 'Bahan baku per unit', value: component(result.perUnit.materials, result.share.materials) },
      { label: 'Tenaga kerja per unit', value: component(result.perUnit.labor, result.share.labor) },
      { label: 'Operasional per unit', value: component(result.perUnit.overhead, result.share.overhead) },
    ]
    const rounded = !Number.isInteger(result.hppPerUnit) || result.hppPerUnit * result.units !== result.totalCost
    explanation =
      `Total biaya ${total} dibagi ${units} menghasilkan HPP ${hpp} per unit. ` +
      'Agar untung, jual produk di atas angka ini.' +
      (rounded ? ' Hasil dibulatkan ke 2 angka di belakang koma.' : '')
    shareText = [
      'Hasil Kalkulator HPP',
      `Bahan baku: ${formatRupiah(result.materials)}`,
      `Tenaga kerja: ${formatRupiah(result.labor)}`,
      `Biaya operasional: ${formatRupiah(result.overhead)}`,
      `Total biaya produksi: ${total}`,
      `Jumlah produk: ${units}`,
      `HPP per unit: ${hpp}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-hpp')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator HPP">
        <MoneyInput
          id="hpp-materials"
          label="Biaya bahan baku"
          value={input.materials}
          onChange={update('materials')}
          error={errors.materials}
          hint="Total belanja bahan untuk satu kali produksi."
          placeholder="Contoh: 500.000"
        />
        <MoneyInput
          id="hpp-labor"
          label="Biaya tenaga kerja"
          value={input.labor}
          onChange={update('labor')}
          error={errors.labor}
          hint="Upah pekerja untuk produksi ini. Isi 0 jika dikerjakan sendiri tanpa upah."
          placeholder="Contoh: 200.000"
        />
        <MoneyInput
          id="hpp-overhead"
          label="Biaya operasional"
          value={input.overhead}
          onChange={update('overhead')}
          error={errors.overhead}
          hint="Gas, listrik, kemasan, sewa, dan biaya lain. Isi 0 jika tidak ada."
          placeholder="Contoh: 100.000"
        />
        <QuantityInput
          id="hpp-units"
          label="Jumlah produk yang dihasilkan"
          value={input.units}
          onChange={update('units')}
          error={errors.units}
          hint="Jumlah produk jadi dari biaya di atas, minimal 1."
          placeholder="Contoh: 100"
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator HPP"
        revealSignal={revealSignal}
      />
    </div>
  )
}
