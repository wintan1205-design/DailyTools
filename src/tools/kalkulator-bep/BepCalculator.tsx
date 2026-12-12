import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import { calculateBep, validateBepInput, type BepErrors, type BepInput } from './calc'

const EMPTY: BepInput = { fixedCost: '', price: '', variableCost: '' }
const FIELD_ORDER = ['fixedCost', 'price', 'variableCost'] as const

export function BepCalculator() {
  const [input, setInput] = useState<BepInput>(EMPTY)
  const [errors, setErrors] = useState<BepErrors>({})
  // Setelah tombol Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateBepInput(input)
  const result =
    submitted && validation.ok ? calculateBep(validation.fixedCost, validation.price, validation.variableCost) : null

  const update = (field: keyof BepInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateBepInput(next)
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
      if (firstInvalid) document.getElementById(`bep-${firstInvalid}`)?.focus()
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
    const units = `${formatNumber(result.bepUnits, 0)} unit`
    const revenue = formatRupiah(result.bepRevenue)
    const contribution = formatRupiah(result.contribution)
    const fixed = formatRupiah(result.fixedCost)
    const price = formatRupiah(result.price)
    const variable = formatRupiah(result.variableCost)
    const exactUnits = `${formatNumber(result.bepUnitsExact)} unit`
    const exactRevenue = formatRupiah(result.bepRevenueExact)
    const rounded = result.bepUnits !== result.bepUnitsExact
    rows = [
      { label: 'Produk minimum agar impas', value: units, primary: true },
      { label: `Omzet minimum (${units})`, value: revenue },
      { label: 'BEP teoritis (unit)', value: exactUnits },
      { label: 'BEP teoritis (omzet)', value: exactRevenue },
      { label: 'Margin kontribusi', value: contribution },
      { label: 'Biaya tetap', value: fixed },
    ]
    explanation =
      `Setiap produk yang terjual menyumbang ${contribution} (${price} − ${variable}) untuk menutup biaya tetap ${fixed}. ` +
      (rounded
        ? `Secara teori, titik impas tepat ada di ${exactUnits} dengan omzet ${exactRevenue}. Karena produk tidak bisa dijual pecahan, ` +
          `dibulatkan ke atas menjadi ${units}, sehingga omzet minimumnya ${revenue} dan sudah ada sisa untung kecil ${formatRupiah(result.surplusAtBep)}.`
        : `Titik impas tepat di ${units} dengan omzet ${revenue}, jadi BEP teoritis dan omzet minimum sama (tidak perlu pembulatan).`) +
      ' Penjualan setelah itu mulai menghasilkan untung.'
    shareText = [
      'Hasil Kalkulator BEP',
      `Biaya tetap: ${fixed}`,
      `Harga jual per produk: ${price}`,
      `Biaya variabel per produk: ${variable}`,
      `Margin kontribusi: ${contribution}`,
      `BEP teoritis: ${exactUnits} (omzet ${exactRevenue})`,
      `Produk minimum agar impas (dibulatkan ke atas): ${units}`,
      `Omzet minimum: ${revenue}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-bep')}`,
    ].join('\n')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator BEP">
        <MoneyInput
          id="bep-fixedCost"
          label="Total biaya tetap"
          value={input.fixedCost}
          onChange={update('fixedCost')}
          error={errors.fixedCost}
          hint="Biaya yang tetap dibayar berapa pun penjualannya, misalnya sewa dan gaji."
          placeholder="Contoh: 1.000.000"
        />
        <MoneyInput
          id="bep-price"
          label="Harga jual per produk"
          value={input.price}
          onChange={update('price')}
          error={errors.price}
          placeholder="Contoh: 50.000"
        />
        <MoneyInput
          id="bep-variableCost"
          label="Biaya variabel per produk"
          value={input.variableCost}
          onChange={update('variableCost')}
          error={errors.variableCost}
          hint="Biaya yang ikut naik per produk, misalnya bahan baku dan kemasan."
          placeholder="Contoh: 30.000"
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator BEP"
        revealSignal={revealSignal}
      />
    </div>
  )
}
