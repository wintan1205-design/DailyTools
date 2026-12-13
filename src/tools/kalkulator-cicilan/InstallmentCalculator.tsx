import { useState, type FormEvent } from 'react'
import { absoluteUrl } from '@/config/site'
import { formatNumber, formatPercent, formatRupiah } from '@/lib/format'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { IntegerInput } from '@/components/tool-page/form/IntegerInput'
import { MoneyInput } from '@/components/tool-page/form/MoneyInput'
import { OptionGroup } from '@/components/tool-page/form/OptionGroup'
import { PercentInput } from '@/components/tool-page/form/PercentInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  calculateInstallment,
  METHOD_LABEL,
  validateInstallmentInput,
  type InstallmentErrors,
  type InstallmentInput,
  type InstallmentMethod,
} from './calc'

const EMPTY: InstallmentInput = { principal: '', rate: '', tenor: '' }
const FIELD_ORDER = ['principal', 'rate', 'tenor'] as const
const METHOD_OPTIONS = [
  { value: 'flat' as const, label: 'Flat', description: 'Bunga dari pokok awal' },
  { value: 'anuitas' as const, label: 'Efektif (Anuitas)', description: 'Bunga dari sisa pokok' },
]

/** Penjelasan singkat metode yang sedang dipilih, tampil di bawah pilihan. */
const METHOD_HINT: Record<InstallmentMethod, string> = {
  flat: 'Flat: bunga dihitung tetap dari pokok awal, jadi besar bunga sama setiap bulan walaupun utang berkurang. Umum untuk kredit kendaraan dan barang.',
  anuitas:
    'Efektif (Anuitas): cicilan tetap setiap bulan, tetapi bunga dihitung dari sisa pokok, jadi porsi bunga makin kecil dan porsi pokok makin besar. Umum untuk KPR dan kredit bank.',
}

export function InstallmentCalculator() {
  const [input, setInput] = useState<InstallmentInput>(EMPTY)
  const [method, setMethod] = useState<InstallmentMethod>('flat')
  const [errors, setErrors] = useState<InstallmentErrors>({})
  // Setelah tombol Hitung ditekan sekali, hasil ikut diperbarui saat isian diubah.
  const [submitted, setSubmitted] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const validation = validateInstallmentInput(input)
  const result =
    submitted && validation.ok ? calculateInstallment(method, validation.principal, validation.rate, validation.tenor) : null

  const update = (field: keyof InstallmentInput) => (value: string) => {
    const next = { ...input, [field]: value }
    setInput(next)
    if (submitted) {
      const v = validateInstallmentInput(next)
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
      if (firstInvalid) document.getElementById(`cicilan-${firstInvalid}`)?.focus()
    }
  }

  const onReset = () => {
    setInput(EMPTY)
    setMethod('flat')
    setErrors({})
    setSubmitted(false)
  }

  let rows: ResultRow[] | null = null
  let shareText: string | undefined
  let explanation: string | undefined
  if (result) {
    const monthly = formatRupiah(result.monthly)
    const total = formatRupiah(result.totalPayment)
    const interest = formatRupiah(result.totalInterest)
    const principal = formatRupiah(result.principal)
    const rate = formatPercent(result.annualRate)
    const tenor = `${formatNumber(result.tenor, 0)} bulan`
    const methodLabel = METHOD_LABEL[result.method]
    rows = [
      { label: 'Estimasi cicilan per bulan', value: monthly, primary: true },
      { label: 'Total pembayaran', value: total },
      { label: 'Total bunga', value: interest },
      { label: 'Pokok pinjaman', value: principal },
      { label: 'Metode bunga', value: methodLabel },
    ]
    if (result.annualRate === 0) {
      explanation = `Tanpa bunga, cicilan hanya membagi pokok ${principal} rata selama ${tenor}, jadi total pembayaran sama dengan pokok.`
    } else if (result.method === 'flat') {
      explanation =
        `Metode Flat: setiap bulan kamu membayar pokok ${formatRupiah(result.flatPrincipalPart ?? 0)} ` +
        `ditambah bunga tetap ${formatRupiah(result.flatInterestPart ?? 0)} (dihitung dari pokok awal), selama ${tenor}. ` +
        'Hasil ini estimasi; angka resmi bisa berbeda karena biaya admin, asuransi, atau pembulatan dari pemberi pinjaman.'
    } else {
      explanation =
        `Metode Efektif (Anuitas): cicilan tetap ${monthly} selama ${tenor}. Di bulan pertama, ` +
        `${formatRupiah(result.firstInterestPart ?? 0)} untuk bunga dan ${formatRupiah(result.firstPrincipalPart ?? 0)} untuk pokok. ` +
        'Porsi bunga makin kecil setiap bulan karena sisa pokok berkurang. Hasil ini estimasi.'
    }
    shareText = [
      'Hasil Kalkulator Cicilan',
      `Pokok pinjaman: ${principal}`,
      `Suku bunga: ${rate} per tahun`,
      `Tenor: ${tenor}`,
      `Metode: ${methodLabel}`,
      `Cicilan per bulan: ${monthly}`,
      `Total bunga: ${interest}`,
      `Total pembayaran: ${total}`,
      '',
      `Hitung di DailyToolsID: ${absoluteUrl('/kalkulator-cicilan')}`,
    ].join('\n')
  }

  // [&>*]:min-w-0: kolom form dan hasil boleh menyempit di HP 320px, jadi tidak ada geser horizontal.
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Form kalkulator cicilan">
        <MoneyInput
          id="cicilan-principal"
          label="Pokok pinjaman"
          value={input.principal}
          onChange={update('principal')}
          error={errors.principal}
          hint="Jumlah uang yang dipinjam (setelah dikurangi uang muka, jika ada)."
          placeholder="Contoh: 12.000.000"
        />
        <PercentInput
          id="cicilan-rate"
          label="Suku bunga per tahun (% p.a.)"
          value={input.rate}
          onChange={update('rate')}
          error={errors.rate}
          hint="0% sampai 100%. Isi 0 jika pinjaman tanpa bunga."
          placeholder="Contoh: 10"
        />
        <IntegerInput
          id="cicilan-tenor"
          label="Tenor"
          unit="bulan"
          value={input.tenor}
          onChange={update('tenor')}
          error={errors.tenor}
          hint="Lama pinjaman dalam bulan, bilangan bulat 1–600. Contoh: 2 tahun = 24."
          placeholder="Contoh: 12"
        />
        <OptionGroup
          name="cicilan-metode"
          legend="Metode perhitungan bunga"
          value={method}
          options={METHOD_OPTIONS}
          onChange={setMethod}
          hint={METHOD_HINT[method]}
        />
        <FormActions onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        explanation={explanation}
        shareText={shareText}
        shareTitle="Hasil Kalkulator Cicilan"
        revealSignal={revealSignal}
      />
    </div>
  )
}
